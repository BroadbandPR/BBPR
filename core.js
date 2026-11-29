/* ============================================================
   共用核心：地址聯想、計劃篩選／排序、表格渲染、WhatsApp 連結
   ⚠️ 呢個檔案只可以載入一次； HTML 入面唔好再自己寫同名函數／變數。
   ============================================================ */
(function () {
  'use strict';

  var S = window.site || {};
  var PLANS = (window.PLANS || []).slice();
  var PROVIDERS = window.PROVIDERS || [];

  /* ---------- 工具 ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function provider(id) {
    for (var i = 0; i < PROVIDERS.length; i++) if (PROVIDERS[i].id === id) return PROVIDERS[i];
    return { id: id, name: id, zh: '', blurb: '' };
  }
  function fmtSpeed(s) { return s >= 1000 ? (s / 1000) + 'G' : s + 'M'; }

  /* ---------- 地址（URL 參數） ---------- */
  function getAddr() {
    try { return (new URLSearchParams(location.search)).get('addr') || ''; } catch (e) { return ''; }
  }
  function setAddr(v) {
    var u = new URL(location.href);
    if (v) u.searchParams.set('addr', v); else u.searchParams.delete('addr');
    history.replaceState(null, '', u.toString());
  }

  /* ---------- WhatsApp ---------- */
  function waLink(text) {
    var n = String(S.wa || '').replace(/[^\d]/g, '');
    return 'https://wa.me/' + encodeURIComponent(n) + '?text=' + encodeURIComponent(text);
  }
  function enquiryText(addr, plan) {
    var L = ['你好，我想查詢家居寬頻報價。'];
    if (addr) L.push('地址：' + addr);
    if (plan) {
      L.push('計劃：' + provider(plan.p).name + ' ' + plan.n);
      L.push('速度：' + fmtSpeed(plan.s) + '　合約：' + plan.c + '個月');
      L.push('參考月費：$' + plan.m + '（以核實報價為準）');
    }
    L.push('請問呢個地址有冇覆蓋？有咩優惠？');
    return L.join('\n');
  }
  function addrOnlyText(addr) {
    return '你好，我想搵最抵嘅家居寬頻。\n地址：' + (addr || '（未填寫）') + '\n請問有冇覆蓋？有咩優惠？';
  }

  /* ---------- 地址聯想 ---------- */
  function initAddr(input, list, onPick) {
    if (!input || !list) return;
    var idx = -1, items = [];

    function close() { list.classList.remove('open'); list.innerHTML = ''; items = []; idx = -1; }

    function render(rows, q) {
      items = rows; idx = -1;
      if (!rows.length) { close(); return; }
      var h = '';
      rows.forEach(function (r, i) {
        var zh = r.zh || '', en = r.en || '';
        var main = zh || en, sub = zh && en ? en : '';
        var meta = r.area ? r.area : (r.type || '');
        h += '<li data-i="' + i + '">' + esc(main) +
             (sub ? ' <small>' + esc(sub) + '</small>' : '') +
             '<small>' + esc(meta) + '</small></li>';
      });
      list.innerHTML = h;
      list.classList.add('open');
    }

    function lookup(q) {
      if (!q || q.length < 1) { close(); return; }
      var local = ( typeof suggestLocal === 'function' ) ? suggestLocal(q, 6) : [];
      var seen = {}, rows = [];
      local.forEach(function (r) {
        var k = (r.zh || '') + '|' + (r.en || '');
        if (seen[k]) return; seen[k] = 1; rows.push({ zh: r.zh, en: r.en, area: r.area, type: r.type });
      });
      render(rows, q);
      /* 政府地址搜尋服務：補完整地址（唔可用時唔影響） */
      try {
        var url = 'https://www.als.ogcio.gov.hk/lookup?q=' + encodeURIComponent(q) + '&n=3';
        fetch(url, { headers: { Accept: 'application/json' } })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            var sugs = (d && d.Suggestion && d.Suggestion.AddressSuggestion) || [];
            var cur = input.value;
            if (cur !== q) return;               // 用家已經繼續打，放棄呢次結果
            sugs.forEach(function (s) {
              var a = (s.Address && s.Address.PremisesAddress) || {};
              var full = [a.BuildingName, a.StreetName, a.District].filter(Boolean).join(' ');
              if (!full) return;
              var k = 'gov|' + full;
              if (seen[k]) return; seen[k] = 1;
              rows.push({ zh: full, en: '', type: '✓ 政府核實', gov: true });
            });
            if (rows.length) render(rows, q);
          })
          .catch(function () {});
      } catch (e) {}
    }

    input.addEventListener('input', function () { lookup(input.value.trim()); });
    input.addEventListener('focus', function () { if (input.value.trim().length > 1 && !list.classList.contains('open')) lookup(input.value.trim()); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (!items.length) return;
        idx = ev.key === 'ArrowDown' ? Math.min(idx + 1, items.length - 1) : Math.max(idx - 1, 0);
        $all('li', list).forEach(function (li, i) { li.classList.toggle('active', i === idx); });
      } else if (ev.key === 'Enter') {
        if (idx >= 0 && items[idx]) { ev.preventDefault(); pick(items[idx]); }
      } else if (ev.key === 'Escape') { close(); }
    });
    list.addEventListener('mousedown', function (ev) {
      var li = ev.target.closest('li'); if (!li) return;
      ev.preventDefault(); pick(items[Number(li.getAttribute('data-i'))]);
    });
    function pick(r) {
      if (!r) return;
      var area = r.area ? r.area + ' ' : '';
      var val = (r.zh && r.type !== '✓ 政府核實') ? area + r.zh : (r.zh || r.en);
      input.value = val;
      close();
      if (onPick) onPick(val);
    }
    document.addEventListener('click', function (ev) {
      if (!ev.target.closest('.addrwrap')) close();
    });
  }

  /* ---------- 計劃表格 ---------- */
  function tableName(id) { return (provider(id).name || id) + ' 計劃'; }

  function initTable(cfg) {
    /* cfg: { tbody, countEl, emptyEl, filters, sortEl, providerId, addr, rowExtra } */
    var state = { speed: 'all', contract: 'all', q: '', sort: 'rec' };
    var box = cfg.filters || document;

    function rows() {
      var out = [];
      PLANS.forEach(function (p) {
        if (cfg.providerId && p.p !== cfg.providerId) return;
        if (cfg.onlyIds && cfg.onlyIds.indexOf(p.id) < 0) return;
        var sg = window.SPEED_GROUPS.filter(function (g) { return g.k === state.speed; })[0];
        var cg = window.CONTRACT_GROUPS.filter(function (g) { return g.k === state.contract; })[0];
        if (sg && !sg.test(p.s)) return;
        if (cg && !cg.test(p.c)) return;
        if (state.q) {
          var hay = (p.n + ' ' + provider(p.p).name + ' ' + provider(p.p).zh + ' ' + p.s + 'M').toLowerCase();
          if (hay.indexOf(state.q.toLowerCase()) < 0) return;
        }
        out.push(p);
      });
      var s = state.sort;
      if (s === 'price') out.sort(function (a, b) { return a.m - b.m; });
      else if (s === 'priceDesc') out.sort(function (a, b) { return b.m - a.m; });
      else if (s === 'speed') out.sort(function (a, b) { return b.s - a.s; });
      else out.sort(function (a, b) { return a.m - b.m; });   // 推薦＝月費低至高
      return out;
    }

    function row(p) {
      var pr = provider(p.p);
      var tags = '<span class="tag sp">' + esc(pr.name) + '</span>' +
                 '<span class="tag">' + fmtSpeed(p.s) + '</span>' +
                 '<span class="tag">' + p.c + '個月</span>' +
                 (p.router ? '<span class="tag">' + esc(p.router) + '</span>' : '') +
                 (p.install ? '<span class="tag">' + esc(p.install) + '</span>' : '');
      (p.gifts || []).forEach(function (g) { tags += '<span class="tag gift">' + esc(g) + '</span>'; });
      var extra = cfg.rowExtra ? cfg.rowExtra(p) : '';
      return '<tr>' +
        '<td><b>' + esc(p.n) + '</b>' + (cfg.showProvider ? '<br><span class="mini">' + esc(pr.zh || '') + '</span>' : '') +
          (p.note ? '<br><span class="mini">' + esc(p.note) + '</span>' : '') + '</td>' +
        '<td><b>' + fmtSpeed(p.s) + '</b></td>' +
        '<td class="price">$' + p.m + '<small>第 4–' + p.c + '期 $' + p.m2 + '</small></td>' +
        '<td>' + p.c + ' 個月</td>' +
        '<td>' + tags + '</td>' +
        '<td>' + extra + '<a class="btn wa" href="' + esc(waLink(enquiryText(cfg.addr(), p))) + '" target="_blank" rel="noopener">WhatsApp 問有冇覆蓋</a></td>' +
        '</tr>';
    }

    function draw() {
      var rs = rows();
      if (cfg.countEl) cfg.countEl.textContent = '符合條件 ' + rs.length + ' 個計劃' + (S.updated ? '　｜　資料更新：' + S.updated : '');
      if (!cfg.tbody) return;
      if (!rs.length) {
        cfg.tbody.innerHTML = '';
        if (cfg.emptyEl) cfg.emptyEl.style.display = 'block';
        return;
      }
      if (cfg.emptyEl) cfg.emptyEl.style.display = 'none';
      cfg.tbody.innerHTML = rs.map(row).join('');
    }

    /* 速度／合約篩選 */
    $all('[data-speed]', box).forEach(function (el) {
      el.addEventListener('change', function () { state.speed = el.value; draw(); });
    });
    $all('[data-contract]', box).forEach(function (el) {
      el.addEventListener('change', function () { state.contract = el.value; draw(); });
    });
    var qEl = $('[data-q]', box);
    if (qEl) qEl.addEventListener('input', function () { state.q = qEl.value.trim(); draw(); });
    if (cfg.sortEl) cfg.sortEl.addEventListener('change', function () { state.sort = cfg.sortEl.value; draw(); });
    if (cfg.resetBtn) cfg.resetBtn.addEventListener('click', function () {
      state = { speed: 'all', contract: 'all', q: '', sort: state.sort };
      $all('[data-speed]', box).forEach(function (e) { e.value = 'all'; });
      $all('[data-contract]', box).forEach(function (e) { e.value = 'all'; });
      if (qEl) qEl.value = '';
      draw();
    });
    draw();
    return { redraw: draw, state: state };
  }

  /* ---------- 頁尾（每頁呼叫一次） ---------- */
  function footer(mount) {
    var el = mount || $('#footer');
    if (!el) return;
    el.innerHTML =
      '<div class="wrap">' +
        '<h4>' + esc(S.name || '') + '　' + esc(S.nameZh || '') + '</h4>' +
        '<div>獨立寬頻計劃比較平台，<b>並非電訊供應商，亦不代表任何供應商</b>；唔收供應商佣金，唔代辦申請，查詢由本平台人手跟進。</div>' +
        '<div class="disc">' +
          '<b>重要聲明：</b>頁內月費、合約期、禮品及行政費均為公開資料整理嘅<b>參考資料，未經供應商確認</b>，' +
          '會因應地址、大廈光纖設施、推廣期及供應商內部報價而改變，<b>不構成報價或要約</b>。' +
          '實際可用計劃同最終價格，必須以供應商就你嘅地址核實為準。<br>' +
          '供應商名稱及商標屬其各自持有人，本站只作識別用途。' +
          '樓宇及街道名稱資料來源：' + esc(S.src || '') + '，只供輸入提示，<b>並非覆盖資料</b>。' +
        '</div>' +
        '<div class="mini" style="margin-top:12px">© ' + new Date().getFullYear() + ' ' + esc(S.name || '') + '.　資料更新：' + esc(S.updated || '') + '</div>' +
      '</div>';
  }

  /* ---------- 對外介面 ---------- */
  window.BPR = {
    $: $, $all: $all, esc: esc, fmtSpeed: fmtSpeed, provider: provider,
    getAddr: getAddr, setAddr: setAddr,
    waLink: waLink, enquiryText: enquiryText, addrOnlyText: addrOnlyText,
    initAddr: initAddr, initTable: initTable, footer: footer,
    allPlans: function () { return PLANS.slice(); },
    cheapest: function () {
      var rs = PLANS.slice().sort(function (a, b) { return a.m - b.m; });
      return rs[0] || null;
    },
    plansByProvider: function (id) {
      return PLANS.filter(function (p) { return p.p === id; })
                  .sort(function (a, b) { return a.m - b.m; });
    }
  };
})();
