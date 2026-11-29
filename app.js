/* 預覽版共用渲染引擎：與 Next.js 版共用同一份 site.js 資料 */
const NAV = [
  { href: 'index.html', label: '首頁' },
  { href: 'hkbn.html', label: 'HKBN 香港寬頻' },
  { href: 'hgc.html', label: 'HGC 環電' },
  { href: 'business.html', label: '商業寬頻' },
  { href: 'mobile.html', label: '手機上台' },
];

const ROUTER = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5a9 9 0 0 1 14 0"/><path d="M8.5 15.6a4.5 4.5 0 0 1 7 0"/><circle cx="12" cy="18.6" r="1.4" fill="#12A150" stroke="none"/></svg>`;
const WA = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.4-1.8-.7-3.1-1.3-5.1-4.3-5.3-4.5-.2-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.8.6l.7 1.7c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.2.6.1.2.5.9 1.1 1.5.7.6 1.3.9 1.5 1 .2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.6-.1l1.7.8c.3.1.5.2.5.4.1.2.1.8-.1 1.5Z"/></svg>`;

const waLink = (text, cls = 'btn-wa') =>
  `<a class="${cls}" href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">${WA} ${text}</a>`;

function header(current) {
  return `<header><div class="container hdr">
    <a class="logo" href="index.html" aria-label="${site.name} 首頁">
      <span class="logo-desktop">${LOGO_FULL}</span>
      <span class="logo-mobile">${LOGO_ICON}<span class="logo-name-sm"><b>Broadband</b><span class="g">PriceRite</span></span></span>
    </a>
    <nav class="main" id="nav">
      ${NAV.map((n) => `<a href="${n.href}" class="${n.href === current ? 'on' : ''}">${n.label}</a>`).join('')}
      ${waLink('免費報價')}
    </nav>
    <button class="burger" aria-label="選單" onclick="document.getElementById('nav').classList.toggle('open')">☰</button>
  </div></header>`;
}

const footer = () => `<footer><div class="container"><div class="ft">
  <div class="ft-col" style="min-width:230px">
    <img src="logo-full.png" alt="${site.name}｜香港寬頻報價比較平台" class="logo-img" style="margin-bottom:12px">
    <p style="margin:0 0 10px">香港寬頻報價比較平台。整合全港主要供應商計劃，一次過睇清月費、合約期同埋安裝費。</p>
    <a href="https://wa.me/${site.whatsapp}" target="_blank">WhatsApp：${site.phone}</a>
    <a href="mailto:${site.email}">${site.email}</a>
  </div>
  <div class="ft-col"><h4>報價頁面</h4>${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</div>
  <div class="ft-col"><h4>供應商</h4><span>HKBN 香港寬頻</span><span>HGC 環電</span><span>中國移動 CMHK</span><span>SmarTone</span><span>有線 i-CABLE</span><span>網上行 Netvigator</span></div>
  <div class="ft-col"><h4>免責聲明</h4><span>頁內所有月費均為參考價</span><span>實際報價按地址及覆蓋核實</span><span>優惠以供應商最終條款為準</span></div>
</div>
<div class="copy">© ${new Date().getFullYear()} ${site.name}（${site.domain}）．版權所有。<br>本網站為獨立格價平台，與頁內任何電訊供應商均無隸屬關係。所有商標屬其各自持有人所有。資料更新至 ${site.updatedAt}。</div>
</div></footer>`;

const section = ({ id, alt, eyebrow, title, desc, children }) =>
  `<section id="${id || ''}" class="${alt ? 'alt' : ''}"><div class="container">
    ${eyebrow || title ? `<div class="sec-head">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}${title ? `<h2>${title}</h2>` : ''}${desc ? `<p>${desc}</p>` : ''}</div>` : ''}
    ${children}</div></section>`;

const cta = (o = {}) => `<div class="cta"><div class="container">
  <h2>${o.title || '想知你屋苑有冇更平嘅報價？'}</h2>
  <p>${o.desc || '提供地址，幫你核實覆蓋同最新優惠。查詢免費，無任何合約束縛。'}</p>
  ${waLink('WhatsApp 即時報價')}</div></div>`;

const faq = (items) => `<div>${items.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>`;

/* ---------- 可篩選計劃表 ---------- */
function planTable(sel, opts) {
  const rows = opts.rows;
  const wa = (plan) => `<a class="wa-sm" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`我想查詢報價：${plan.speed || ''} ${plan.provider || site.name}`)}" target="_blank" rel="noopener">即時查詢</a>`;

  return `<div data-table="${sel}">
    ${opts.filters.length ? `<div class="filters">${opts.filters.map((f) => `<select data-fk="${f.k}" aria-label="${f.label}"><option value="">${f.label}：全部</option>${f.options.map((o) => `<option value="${o}">${o}</option>`).join('')}</select>`).join('')}</div>` : ''}
    <div class="tb-wrap"><table><thead><tr>
      ${opts.cols.map((c) => `<th>${c.label}</th>`).join('')}<th>報價</th>
    </tr></thead><tbody data-body>
      ${rows.map((r, i) => `<tr data-i="${i}">${opts.cols.map((c) => `<td class="${c.k === 'price' ? 'p' : ''}">${c.render ? c.render(r) : (r[c.k] ?? '—')}${c.tag && r.tag ? `<span class="badge">${r.tag}</span>` : ''}</td>`).join('')}<td>${wa(r)}</td></tr>`).join('')}
    </tbody></table></div>
    ${opts.note ? `<div class="note">${opts.note}</div>` : ''}
  </div>`;
}

function initTables() {
  document.querySelectorAll('[data-table]').forEach((box) => {
    const sel = box.dataset.table;
    const all = window.__DATA__[sel];
    const body = box.querySelector('[data-body]');
    const read = () => {
      const f = {};
      box.querySelectorAll('select[data-fk]').forEach((s) => { if (s.value) f[s.dataset.fk] = s.value; });
      const out = all.rows.filter((r) => Object.entries(f).every(([k, v]) => String(r[k]) === v));
      body.innerHTML = out.length
        ? out.map((r) => `<tr>${all.cols.map((c) => `<td class="${c.k === 'price' ? 'p' : ''}">${c.render ? c.render(r) : (r[c.k] ?? '—')}${c.tag && r.tag ? `<span class="badge">${r.tag}</span>` : ''}</td>`).join('')}<td><a class="wa-sm" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`我想查詢報價：${r.speed || ''} ${r.provider || site.name}`)}" target="_blank" rel="noopener">即時查詢</a></td></tr>`).join('')
        : `<tr><td colspan="${all.cols.length + 1}" style="text-align:center;color:#5C6672;padding:26px">冇符合條件嘅計劃，試下放寬篩選條件。</td></tr>`;
    };
    box.querySelectorAll('select[data-fk]').forEach((s) => s.addEventListener('change', read));
  });
}

/* ---------- 屋苑搜尋 ---------- */
const searchBox = () => `<div class="search-box">
  <div class="search-row">
    <input id="estateInput" placeholder="輸入屋苑或街道地址，例如：沙田第一城／美孚新邨" aria-label="屋苑或地址" autocomplete="off">
        <button onclick="runSearch()">免費查報價</button>
  </div>
  <div class="chips"><small>常見寫法：</small>
    ${['沙田第一城', '黃埔花園', '日出康城', '美孚新邨 8 座', '太古城 海景花園'].map((n) => `<button class="chip" onclick="document.getElementById('estateInput').value='${n}';runSearch()">${n}</button>`).join('')}
  </div>
  <div class="result" id="searchResult"></div>
</div>`;

function runSearch() {
  const raw = (document.getElementById('estateInput').value || '').trim();
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const q = esc(raw);
  const safeRaw = raw.replace(/[&<>"']/g, '');
  const box = document.getElementById('searchResult');
  box.className = 'result show';
  if (!q) {
    box.innerHTML = '請先輸入屋苑名稱或完整地址，我哋會人手核實覆蓋後經 WhatsApp 覆你報價。';
    return;
  }
  const wa = 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent('你好，我想查詢寬頻報價。\n地址：' + safeRaw + '\n請問有邊啲計劃同優惠？');
  box.innerHTML = `<b>收到「${q}」</b><br>
    覆蓋同報價會因應座數、有冇做過公眾型號、同當期優惠而唔同，所以我哋唔會用一個統一價錢嚟報。<br>
    <span style="color:#5C6672;font-size:13px">撳下面個制，會帶住呢個地址開 WhatsApp，直接將報價覆你——唔使留電話，唔會收推銷冷 calls。</span>
    <a class="btn-wa" href="${wa}" target="_blank" rel="noopener" style="margin-top:12px;display:inline-block">WhatsApp 查詢呢個地址報價 →</a>`;
}

/* ---------- 組裝 ---------- */
function renderPage(cfg) {
  document.title = cfg.title;
  const setMeta = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  setMeta('meta[name="description"]', 'content', cfg.desc);
  setMeta('meta[property="og:title"]', 'content', cfg.title);
  setMeta('meta[property="og:description"]', 'content', cfg.desc);
  setMeta('link[rel="canonical"]', 'href', cfg.canonical);

  document.getElementById('app').innerHTML = header(cfg.current)
    + cfg.body()
    + cta(cfg.cta)
    + footer();
  initTables();
}
