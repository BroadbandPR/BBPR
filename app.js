/* 全站共用渲染引擎 */
const NAV = [
  { href: 'index.html', label: '首頁' },
  { href: 'plans.html', label: '家居寬頻' },
  { href: '5g-village.html', label: '村屋/5G' },
  { href: 'business.html', label: '商業寬頻' },
  { href: 'guides.html', label: '攻略文章' },
  { href: 'mobile.html', label: '手機PLAN' },
];

const WA_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.4-1.8-.7-3.1-1.3-5.1-4.3-5.3-4.5-.2-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.8.6l.7 1.7c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.2.6.1.2.5.9 1.1 1.5.7.6 1.3.9 1.5 1 .2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.6-.1l1.7.8c.3.1.5.2.5.4.1.2.1.8-.1 1.5Z"/></svg>`;

const TYPE_ICONS = {
  home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`,
  wifi5g: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>`,
  office: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/></svg>`,
};

const waLink = (text, cls = 'btn-wa', msg = '') => {
  const qs = msg ? `?text=${encodeURIComponent(msg)}` : '';
  return `<a class="${cls}" href="https://wa.me/${site.whatsapp}${qs}" target="_blank" rel="noopener">${WA_SVG} ${text}</a>`;
};

const escHtml = (t) => String(t || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function header(current) {
  return `<header><div class="container hdr">
    <a class="logo" href="index.html" aria-label="${site.name} 首頁">
      <span class="logo-desktop">${LOGO_FULL}</span>
      <span class="logo-mobile">${LOGO_ICON}<span class="logo-txt"><span class="logo-name-sm"><b>Broadband</b><span class="g">PriceRite</span></span><span class="logo-sub-sm">香港至抵寬頻報價網</span></span></span>
    </a>
    <nav class="main" id="nav">
      ${NAV.map((n) => `<a href="${n.href}" class="${n.href === current ? 'on' : ''}">${n.label}</a>`).join('')}
      ${waLink('WhatsApp 聯絡')}
    </nav>
    <button class="burger" aria-label="選單" onclick="document.getElementById('nav').classList.toggle('open')">☰</button>
  </div></header>`;
}

const footer = () => `<footer><div class="container"><div class="ft">
  <div class="ft-col" style="max-width:290px">
    <div class="footer-logo" style="margin-bottom:14px">${LOGO_FULL}</div>
    <p style="margin:0 0 12px;line-height:1.65">香港寬頻及手機月費報價比較平台。整合全港家居光纖、村屋 5G、商業寬頻及手機上台計劃。</p>
    <a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">WhatsApp：${site.phone}</a>
    <a href="mailto:${site.email}">${site.email}</a>
  </div>
  <div class="ft-col"><h4>服務分類</h4>${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}<a href="new-estates.html">新建屋苑入伙優惠</a></div>
  <div class="ft-col"><h4>電訊公司專頁</h4><a href="hgc.html">HGC 環電寬頻</a><a href="hkbn.html">香港寬頻 HKBN</a><a href="netvigator.html">網上行 Netvigator</a><a href="icable.html">有線寬頻 i-CABLE</a><a href="5g-village.html">3HK 5G 寬頻</a><a href="plans.html">全部家居計劃篩選</a></div>
  <div class="ft-col"><h4>覆蓋及條款</h4><a href="/estates/">全港地址及屋苑寬頻查詢</a><span>頁內所有月費均為參考價</span><span>實際報價按地址及覆蓋核實</span><span>優惠以供應商最終條款為準</span></div>
</div>
<div class="footer-verified-bar">${SHIELD_CHECK_SVG}<span><b>服務保證：</b>本網站所有銷售代表均為直屬員工及已認證，專責為客戶核實覆蓋、比較報價及安排官方安裝。</span></div>
<div class="copy">© ${new Date().getFullYear()} ${site.name}（${site.domain}）．版權所有。<br>本網站為獨立格價平台，與頁內任何電訊供應商均無隸屬關係。所有商標屬其各自持有人所有。資料更新至 ${site.updatedAt}。</div>
</div></footer>`;


const MARQUEE_LOGOS = [
  { src: 'logo-hkbn.png', alt: '香港寬頻 HKBN', href: 'hkbn.html' },
  { src: 'logo-netvigator.png', alt: '網上行 Netvigator', href: 'netvigator.html' },
  { src: 'logo-hgc.png', alt: 'HGC 環電寬頻', href: 'hgc.html' },
  { src: 'logo-icable.png', alt: '有線寬頻 i-CABLE', href: 'plans.html' },
  { src: 'logo-3hk.png', alt: '3HK 5G 家居寬頻', href: '5g-village.html' },
  { src: 'logo-smartone.png', alt: 'SmarTone', href: 'mobile.html' },
  { src: 'logo-csl.png', alt: 'csl.', href: 'mobile.html' },
  { src: 'logo-cmhk.png', alt: '中國移動香港 CMHK', href: 'mobile.html' },
];

function logoMarquee() {
  const items = MARQUEE_LOGOS.map((l) =>
    `<a class="marquee-item" href="${l.href}" title="${escHtml(l.alt)}"><img src="${l.src}" alt="${escHtml(l.alt)}" loading="lazy"></a>`
  ).join('');
  return `<div class="logo-marquee" aria-label="涵蓋香港主要電訊供應商"><div class="marquee-track">${items.repeat(6)}</div></div>`;
}



/* ---------- 美化設計：官方認證直屬銷售代表信任徽章 ---------- */
const SHIELD_CHECK_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.8 8 11.3 4.6-1.5 8-6.2 8-11.3V5.5L12 2z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M8.5 12.2l2.4 2.4 4.8-5.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function verifiedStaffBadge(variant = 'light', companyName = '') {
  const scopeText = companyName
    ? `本網站負責「${escHtml(companyName)}」查詢之銷售代表均為直屬員工並已通過官方認證，絕非外判中介。`
    : '本網站所有銷售代表均為直屬員工並已通過官方認證，一對一免費核實覆蓋及安排安裝。';

  if (variant === 'hero') {
    return `<div class="verified-seal verified-seal-hero" role="note" aria-label="直屬認證銷售代表保證">
      <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
      <span class="vs-tag">已認證直屬員工</span>
      <span class="vs-text">${scopeText}</span>
    </div>`;
  }

  if (variant === 'side') {
    return `<div class="verified-seal verified-seal-side" role="note">
      <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
      <span class="vs-text"><b>直屬認證團隊：</b>${scopeText}</span>
    </div>`;
  }

  return `<div class="verified-seal verified-seal-light" role="note" aria-label="直屬認證銷售代表保證">
    <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
    <span class="vs-tag">官方認證・直屬員工</span>
    <span class="vs-text">${scopeText}</span>
  </div>`;
}

/* ---------- 優惠倒數／本月更新日期信任標籤 ---------- */
function promoTrustBanner(customLabel = '電訊商街站／專線參考優惠（實際以按地址核實為準）') {
  const now = new Date();
  const ym = `${now.getFullYear()}年${now.getMonth() + 1}月`;
  return `<div class="trust-bar" role="region" aria-label="最新優惠更新與倒數">
    <div class="trust-left">
      <span class="trust-dot" aria-hidden="true"></span>
      <span><b>${ym}最新</b>${escHtml(customLabel)}</span>
    </div>
    <div class="trust-right">
      <span>本月限時優惠倒數：</span>
      <b class="js-promo-countdown" aria-live="off">計算中…</b>
    </div>
  </div>`;
}

function initPromoCountdown() {
  const els = document.querySelectorAll('.js-promo-countdown');
  if (!els.length) return;
  const tick = () => {
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    let diff = Math.max(0, endOfMonth.getTime() - now.getTime());
    const days = Math.floor(diff / 86400000);
    diff %= 86400000;
    const hrs = String(Math.floor(diff / 3600000)).padStart(2, '0');
    diff %= 3600000;
    const mins = String(Math.floor(diff / 60000)).padStart(2, '0');
    diff %= 60000;
    const secs = String(Math.floor(diff / 1000)).padStart(2, '0');
    const text = `${days} 日 ${hrs} 時 ${mins} 分 ${secs} 秒`;
    els.forEach((el) => { el.textContent = text; });
  };
  tick();
  if (!window.__promoTimerStarted) {
    window.__promoTimerStarted = true;
    setInterval(tick, 1000);
  }
}

/* ---------- 30 秒留電話免費覆蓋查詢小表單（WhatsApp ＋ 表單雙軌收客） ---------- */
function quickCallbackForm(defaultProvider = '家居寬頻（跨台比較）', prefillAddr = '') {
  const params = new URLSearchParams(window.location.search);
  const addrVal = prefillAddr || (params.get('addr') || '').trim();
  const uid = 'cb_' + Math.random().toString(36).slice(2, 7);
  return `<div class="cb-card" id="callbackBox">
    <div class="cb-head">
      <div>
        <span class="cb-badge">免費核實・不硬銷</span>
        <h3>30 秒留電話免費覆蓋查詢</h3>
        <p>唔想即時開 WhatsApp？留低屋苑／地區同聯絡電話，專員辦公時間內覆實各台最新優惠。</p>
      </div>
    </div>
    <form class="cb-form" id="${uid}" onsubmit="return handleCallbackSubmit(event, '${uid}')">
      <div class="cb-grid">
        <div class="cb-field">
          <label for="${uid}_svc">查詢類別／公司</label>
          <select id="${uid}_svc" name="service">
            ${[
              '家居寬頻（跨台比較）',
              'HGC 環電寬頻',
              '香港寬頻 HKBN',
              '網上行 Netvigator',
              '村屋光纖 / 5G 寬頻',
              '商業寬頻',
              '5G 手機 PLAN'
            ].map((opt) => `<option value="${escHtml(opt)}" ${opt === defaultProvider ? 'selected' : ''}>${escHtml(opt)}</option>`).join('')}
          </select>
        </div>
        <div class="cb-field">
          <label for="${uid}_addr">屋苑名稱／地址（可選）</label>
          <input id="${uid}_addr" name="address" type="text" value="${escHtml(addrVal)}" placeholder="例如：太古城／元朗村屋">
        </div>
        <div class="cb-field">
          <label for="${uid}_phone">聯絡電話／WhatsApp *</label>
          <input id="${uid}_phone" name="phone" type="tel" inputmode="numeric" maxlength="12" required placeholder="輸入 8 位香港電話號碼">
        </div>
        <div class="cb-field">
          <label for="${uid}_name">稱呼（可選）</label>
          <input id="${uid}_name" name="contactName" type="text" placeholder="例如：陳生／李小姐">
        </div>
      </div>
      <div class="cb-actions">
        <button type="submit" class="cb-submit">免費幫我查覆蓋及報價 →</button>
        <span class="cb-privacy">🔒 資料僅供覆蓋及報價查詢，絕不作第三方推銷</span>
      </div>
      <div class="cb-msg" id="${uid}_msg" role="status" aria-live="polite"></div>
    </form>
  </div>`;
}

async function handleCallbackSubmit(ev, uid) {
  ev.preventDefault();
  const form = document.getElementById(uid);
  const msgEl = document.getElementById(`${uid}_msg`);
  if (!form || !msgEl) return false;

  const svc = (form.service.value || '').trim();
  const addr = (form.address.value || '').trim();
  const rawPhone = (form.phone.value || '').replace(/\s+/g, '');
  const contactName = (form.contactName.value || '').trim();

  if (!/^[456789]\d{7}$/.test(rawPhone)) {
    msgEl.className = 'cb-msg show err';
    msgEl.innerHTML = '⚠️ 請輸入正確嘅 8 位香港手機或固網電話號碼。';
    form.phone.focus();
    return false;
  }

  const lines = [
    '【網站 30 秒留電話覆蓋查詢】',
    `查詢項目：${svc}`,
    addr ? `屋苑／地址：${addr}` : '屋苑／地址：未填寫',
    `聯絡電話：${rawPhone}`,
    contactName ? `稱呼：${contactName}` : '',
  ].filter(Boolean);
  const waText = lines.join('\n');

  // Save lead locally in browser so user can review if needed
  try {
    const saved = JSON.parse(localStorage.getItem('bpr_leads') || '[]');
    saved.unshift({ svc, addr, phone: rawPhone, contactName, at: new Date().toISOString() });
    localStorage.setItem('bpr_leads', JSON.stringify(saved.slice(0, 30)));
  } catch (e) {}

  // Optional webhook endpoint if configured in data.js
  if (site.formEndpoint) {
    try {
      await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ service: svc, address: addr, phone: rawPhone, name: contactName })
      });
    } catch (e) {}
  }

  msgEl.className = 'cb-msg show ok';
  msgEl.innerHTML = `
    <div><b>✅ 已收到你嘅覆蓋查詢（${escHtml(rawPhone)}）！</b>專員將於辦公時間內盡快聯絡你。</div>
    <a class="wa-sm" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">${WA_SVG} 想即刻收報價？按此同步發送至 WhatsApp →</a>
  `;
  form.reset();
  return false;
}

/* ---------- 手機版底部固定導航欄（4 格快捷欄） ---------- */
function mobileBottomNav(current) {
  const tabs = [
    {
      href: 'plans.html',
      label: '家居寬頻',
      match: ['plans.html', 'hgc.html', 'hkbn.html', 'netvigator.html'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1.2" fill="currentColor"/></svg>`
    },
    {
      href: '5g-village.html',
      label: '村屋/5G',
      match: ['5g-village.html'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`
    },
    {
      href: 'business.html',
      label: '商業寬頻',
      match: ['business.html'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg>`
    },
  ];

  return `<nav class="mob-bnav" aria-label="手機版快捷導航">
    ${tabs.map((t) => {
      const isOn = t.match.includes(current) ? 'on' : '';
      return `<a class="mob-bnav-item ${isOn}" href="${t.href}">${t.icon}<span>${t.label}</span></a>`;
    }).join('')}
    <a class="mob-bnav-item wa" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent('你好，我想查詢最新寬頻優惠及屋苑覆蓋。')}" target="_blank" rel="noopener">${WA_SVG}<span>WhatsApp報價</span></a>
  </nav>`;
}

const section = ({ id, alt, eyebrow, title, desc, children }) =>
  `<section id="${id || ''}" class="${alt ? 'alt' : ''}"><div class="container">
    ${eyebrow || title ? `<div class="sec-head">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}${title ? `<h2>${title}</h2>` : ''}${desc ? `<p>${desc}</p>` : ''}</div>` : ''}
    ${children}</div></section>`;


const seoIntroSection = (info) => {
  if (!info) return '';
  return `<section class="alt"><div class="container"><div class="seo-intro-box">
    <h2>${escHtml(info.title)}</h2>
    <p>${escHtml(info.text)}</p>
    ${info.keywords && info.keywords.length ? `<div class="seo-kw-list">${info.keywords.map((k) => `<span class="seo-kw"># ${escHtml(k)}</span>`).join('')}</div>` : ''}
  </div></div></section>`;
};

const cta = (o = {}) => `<div class="cta"><div class="container">
  <h2>${o.title || '想知你屋苑或公司有冇更平嘅報價？'}</h2>
  <p>${o.desc || '提供地址或使用需求，本網站已認證直屬銷售代表免費幫你核實覆蓋同最新優惠，不硬銷、啱先決定。'}</p>
  ${waLink('WhatsApp 聯絡已認證銷售代表')}
  <div class="cta-verified-note">${SHIELD_CHECK_SVG}<span>本網站所有銷售代表均為直屬員工及已認證，安心查詢及安排安裝</span></div>
</div></div>`;

const faq = (items) => `<div>${items.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>`;

/* ---------- 空狀態卡片 ---------- */
function emptyPlanBox(label) {
  return `<div class="empty-plan">
    <h3>${escHtml(label)}最新報價整理中</h3>
    <p>我哋正更新最新月費及回贈詳情。你可以直接 WhatsApp 聯絡專員，即時免費核實你嘅地址覆蓋同最新報價。</p>
    ${waLink(`WhatsApp 查詢${label}最新報價`, 'btn-wa', `你好，我想查詢「${label}」最新計劃同報價。`)}
  </div>`;
}

/* ---------- 響應式計劃卡片（支援平均月費放大＋原價縮細） ---------- */
function renderPlanCard(r, opts = {}) {
  const brand = getBrand(r.provider);
  const spec4Label = opts.spec4Label || '路由器／禮遇';
  const spec4Val = r.router || r.ip || r.roam || '—';
  const titleText = r.title || `${r.speed || r.data || ''} ${r.type || ''}`.trim();

  let priceBoxHtml = '';
  if (r.avgPrice !== null && r.avgPrice !== undefined) {
    priceBoxHtml = `
      <div class="pc-price pc-price-avg"><em class="avg-tag">平均</em>HK$${r.avgPrice}<span>／月</span></div>
      <div class="pc-orig">${escHtml(r.origLabel || `原價 HK$${r.price}／月`)}</div>
    `;
  } else if (r.price !== null && r.price !== undefined) {
    priceBoxHtml = `
      <div class="pc-price">HK$${r.price}<span>／月</span></div>
      <small>參考月費・按地址核實</small>
    `;
  } else {
    priceBoxHtml = `
      <div class="pc-price tbd">WhatsApp 查詢報價</div>
      <small>按實際地址提供最新優惠</small>
    `;
  }

  const priceTextForWa = r.avgPrice
    ? `平均 $${r.avgPrice}/月（原價 $${r.price}/月）`
    : (r.price ? `$${r.price}/月` : '查詢最新報價');
  const waMsg = `你好，我想查詢此計劃報價：\n公司：${r.provider || ''}\n計劃：${titleText}\n速度：${r.speed || r.data || ''}\n月費：${priceTextForWa}（${r.contract || ''}）`;

  return `<article class="plan-card">
    <div class="pc-head" style="background:${brand.color}">
      <div class="pc-co">${brand.logo}<span>${escHtml(r.provider || '')}</span></div>
      ${r.tag ? `<span class="pc-tag">${escHtml(r.tag)}</span>` : ''}
    </div>
    <div class="pc-body">
      ${r.type ? `<span class="pc-type">${escHtml(r.type)}</span>` : ''}
      <h3 class="pc-title">${escHtml(titleText)}</h3>
      <div class="pc-price-box">
        ${priceBoxHtml}
      </div>
      <div class="pc-specs">
        <div class="pc-spec"><span>速度／數據</span><b>${escHtml(r.speed || r.data || '—')}</b></div>
        <div class="pc-spec"><span>合約期</span><b>${escHtml(r.contract || '—')}</b></div>
        <div class="pc-spec"><span>安裝／預繳</span><b>${escHtml(r.install || r.admin || '—')}</b></div>
        <div class="pc-spec"><span>${escHtml(spec4Label)}</span><b>${escHtml(spec4Val)}</b></div>
      </div>
      ${r.note ? `<div class="pc-note"><b>優惠／備註</b><p>${escHtml(r.note)}</p></div>` : ''}
      <a class="pc-wa" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">${WA_SVG} WhatsApp 查詢此計劃</a>
    </div>
  </article>`;
}

function planCards(sel, opts) {
  const rows = opts.rows || [];
  if (!rows.length) {
    return emptyPlanBox(opts.emptyLabel || '相關');
  }
  return `<div data-cards="${sel}">
    ${opts.filters && opts.filters.length ? `<div class="filters">${opts.filters.map((f) => `<select data-fk="${f.k}" aria-label="${f.label}"><option value="">${f.label}：全部</option>${f.options.map((o) => `<option value="${escHtml(o)}">${escHtml(o)}</option>`).join('')}</select>`).join('')}</div>` : ''}
    <div class="plan-grid" data-body>
      ${rows.map((r) => renderPlanCard(r, opts)).join('')}
    </div>
    ${opts.note ? `<div class="note">${opts.note}</div>` : ''}
  </div>`;
}

function initPlanCards() {
  document.querySelectorAll('[data-cards]').forEach((box) => {
    const sel = box.dataset.cards;
    const all = window.__DATA__ && window.__DATA__[sel];
    if (!all) return;
    const body = box.querySelector('[data-body]');
    const read = () => {
      const f = {};
      box.querySelectorAll('select[data-fk]').forEach((s) => { if (s.value) f[s.dataset.fk] = s.value; });
      const out = all.rows.filter((r) =>
        Object.entries(f).every(([k, v]) => {
          const val = k === 'contractGroup' ? (r.contractGroup || r.contract) : r[k];
          if (Array.isArray(val)) return val.includes(v);
          return String(val) === v;
        })
      );
      body.innerHTML = out.length
        ? out.map((r) => renderPlanCard(r, all.opts || {})).join('')
        : `<div class="empty-plan" style="grid-column:1/-1"><h3>冇符合條件嘅計劃</h3><p>試下放寬上面嘅篩選條件，或者直接 WhatsApp 專員查詢。</p></div>`;
    };
    box.querySelectorAll('select[data-fk]').forEach((s) => s.addEventListener('change', read));
  });
}

/* ---------- 按公司分類切換 Tabs ---------- */
function switchCompanyTab(compId, scrollToPlans = false) {
  document.querySelectorAll('.comp-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.comp === compId);
  });
  document.querySelectorAll('.comp-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.comp === compId);
  });
  if (scrollToPlans) {
    const el = document.getElementById('plans');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ---------- 首頁兩步搜尋框 ---------- */
let activeServiceId = 'home';

const searchBox = () => {
  const first = serviceTypes[0];
  return `<div class="search-box">
    <div class="svc-grid" role="tablist" aria-label="選擇服務類型">
      ${serviceTypes.map((s, idx) => `
        <button type="button" class="svc-btn ${idx === 0 ? 'active' : ''}" data-svc="${s.id}" onclick="selectService('${s.id}')">
          <span class="svc-ic">${TYPE_ICONS[s.icon] || ''}</span>
          <span>${s.label}</span>
        </button>
      `).join('')}
    </div>
    <div class="svc-desc" id="svcDesc">${first.desc}</div>

    <label class="addr-label" for="estateInput">屋苑或地址（可選）</label>
    <div class="search-input-wrap">
      <span class="pin-ic" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/></svg>
      </span>
      <input id="estateInput" placeholder="輸入屋苑名稱、大廈或街道，例如：太古城／沙田第一城" aria-label="屋苑或地址" autocomplete="off">
      <div class="suggest-list" id="suggestList" role="listbox"></div>
    </div>

    <div class="chips"><small>熱門屋苑：</small>
      ${['沙田第一城', '黃埔花園', '日出康城', '美孚新邨', '太古城'].map((n) => `<button type="button" class="chip" onclick="pickAddress('${n}')">${n}</button>`).join('')}
    </div>

    <div class="search-actions">
      <button type="button" class="btn-plan" onclick="goToPlans()">睇計劃 →</button>
      <button type="button" class="btn-wa-action" onclick="contactWhatsApp()">${WA_SVG} WhatsApp 聯絡</button>
    </div>
  </div>`;
};

function selectService(id) {
  const svc = serviceTypes.find((s) => s.id === id) || serviceTypes[0];
  activeServiceId = svc.id;
  document.querySelectorAll('.svc-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.svc === svc.id);
  });
  const desc = document.getElementById('svcDesc');
  if (desc) desc.textContent = svc.desc;
}

function pickAddress(addr) {
  const input = document.getElementById('estateInput');
  const list = document.getElementById('suggestList');
  if (input) input.value = addr;
  if (list) list.classList.remove('show');
}

const NEW_INTAKE_KEYWORDS = [
  '裕興苑', '雋東邨', '啟盈苑', '啟德世運道', '簡約公屋', '錦柏苑',
  '宏緻苑', '盛緻苑', '滿田邨', '鴻鵠台', '古雋邨', '鳳凰嶺邨',
  '恆光街', '駱啟都會', '樂啟樓', '樂真樓', '樂啟軒', '麗玥苑', '長沙灣麗玥苑'
];

function isNewIntakeAddress(addr) {
  if (!addr) return false;
  if (Array.isArray(window.HK_ESTATES)) {
    const exact = window.HK_ESTATES.find((e) => e.type === '新建屋苑' && (addr.includes(e.name) || (e.en && addr.toLowerCase().includes(e.en.toLowerCase()))));
    if (exact) return true;
  }
  return NEW_INTAKE_KEYWORDS.some((kw) => addr.includes(kw));
}

function goToPlans() {
  const svc = serviceTypes.find((s) => s.id === activeServiceId) || serviceTypes[0];
  const addr = (document.getElementById('estateInput')?.value || '').trim();
  let target = svc.id === 'home' ? 'plans.html' : svc.page;
  if (svc.id === 'home' && isNewIntakeAddress(addr)) {
    target = 'new-estates.html';
  }
  const url = addr ? `${target}?addr=${encodeURIComponent(addr)}` : target;
  window.location.href = url;
}

function contactWhatsApp() {
  const svc = serviceTypes.find((s) => s.id === activeServiceId) || serviceTypes[0];
  const raw = (document.getElementById('estateInput')?.value || '').trim().replace(/[&<>"']/g, '');
  const lines = [`你好，我想查詢「${svc.label}」最新報價。`];
  if (raw) lines.push(`地址／屋苑：${raw}`);
  lines.push('請問有邊啲計劃同優惠？');
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(wa, '_blank', 'noopener');
}

async function fetchPhotonHK(q, signal) {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&bbox=113.8,22.15,114.45,22.57&limit=10`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Photon error');
  const data = await res.json();
  const out = [];
  for (const f of (data.features || [])) {
    const p = f.properties || {};
    const streetPart = [p.street, p.housenumber].filter(Boolean).join(' ');
    const main = p.name || streetPart;
    if (!main) continue;
    const subParts = [];
    if (p.name && streetPart && streetPart !== p.name) subParts.push(streetPart);
    if (p.district) subParts.push(p.district);
    if (p.city && p.city !== p.district) subParts.push(p.city);
    const full = [main, ...subParts].filter(Boolean).join(', ');
    out.push({ main, sub: subParts.join(' · '), value: full });
  }
  return out;
}

async function fetchNominatimHK(q, signal) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=hk&accept-language=zh-HK,en&addressdetails=1&limit=8&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Nominatim error');
  const rows = await res.json();
  return (Array.isArray(rows) ? rows : []).map((r) => {
    const parts = (r.display_name || '').split(',').map((s) => s.trim()).filter(Boolean);
    const main = parts[0] || r.name || '';
    const sub = parts.slice(1, 4).join(', ');
    return { main, sub, value: [main, sub].filter(Boolean).join(', ') };
  }).filter((x) => x.main);
}

function initAddressSuggest() {
  const input = document.getElementById('estateInput');
  const list = document.getElementById('suggestList');
  if (!input || !list) return;

  let timer = null;
  let controller = null;

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      list.classList.remove('show');
      goToPlans();
    }
  });

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearTimeout(timer);
    const hasCJK = /[\u4e00-\u9fff]/.test(q);
    if (!q || (!hasCJK && q.length < 2)) {
      list.classList.remove('show');
      list.innerHTML = '';
      return;
    }

    // 1. Instant 0ms local match from window.HK_ESTATES (1,700+ HK estates & addresses)
    const ql = q.toLowerCase();
    const localMatches = Array.isArray(window.HK_ESTATES)
      ? window.HK_ESTATES.filter((e) =>
          e.name.toLowerCase().includes(ql) ||
          (e.en && e.en.toLowerCase().includes(ql)) ||
          e.subdistrict.toLowerCase().includes(ql)
        ).slice(0, 8).map((e) => ({
          main: e.name,
          sub: `${e.district} · ${e.subdistrict} · ${e.type}${e.en ? ' (' + e.en + ')' : ''}`,
          value: e.name
        }))
      : [];

    if (localMatches.length) {
      list.innerHTML = localMatches.map((it) => `
        <button type="button" class="suggest-item" data-addr="${escHtml(it.value)}">
          <span class="suggest-main">${escHtml(it.main)}</span>
          <span class="suggest-sub">${escHtml(it.sub)}</span>
        </button>
      `).join('');
      list.querySelectorAll('.suggest-item').forEach((btn) => {
        btn.addEventListener('click', () => pickAddress(btn.dataset.addr));
      });
      list.classList.add('show');
    } else {
      list.innerHTML = `<div class="suggest-msg">正在搜尋全港地址⋯</div>`;
      list.classList.add('show');
    }

    timer = setTimeout(async () => {
      if (localMatches.length >= 5) return;
      if (controller) controller.abort();
      controller = new AbortController();

      try {
        let items = [...localMatches];
        let remote = [];
        try {
          remote = await fetchPhotonHK(q, controller.signal);
        } catch (e) {
          if (e.name === 'AbortError') throw e;
        }
        if (!remote.length) {
          remote = await fetchNominatimHK(q, controller.signal);
        }
        items = items.concat(remote);

        const unique = [];
        const seen = new Set();
        for (const it of items) {
          const key = `${it.main}|${it.sub}`;
          if (!seen.has(key)) {
            seen.add(key);
            unique.push(it);
          }
          if (unique.length >= 8) break;
        }

        if (!unique.length) {
          list.innerHTML = `<div class="suggest-msg">未搵到相符地址，你可以直接撳「睇計劃」或「WhatsApp 聯絡」。</div>`;
          return;
        }

        list.innerHTML = unique.map((it) => `
          <button type="button" class="suggest-item" data-addr="${escHtml(it.value)}">
            <span class="suggest-main">${escHtml(it.main)}</span>
            ${it.sub ? `<span class="suggest-sub">${escHtml(it.sub)}</span>` : ''}
          </button>
        `).join('');

        list.querySelectorAll('.suggest-item').forEach((btn) => {
          btn.addEventListener('click', () => pickAddress(btn.dataset.addr));
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        list.innerHTML = `<div class="suggest-msg">暫時未能連線地址庫，請直接撳「睇計劃」或「WhatsApp 聯絡」。</div>`;
      }
    }, 280);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-input-wrap')) {
      list.classList.remove('show');
    }
  });
}

/* ---------- 內頁接收地址橫幅 ---------- */
function addrBanner(serviceLabel) {
  const params = new URLSearchParams(window.location.search);
  const addr = (params.get('addr') || '').trim();
  if (!addr) return '';
  const msg = `你好，我想查詢「${serviceLabel}」報價。\n地址／屋苑：${addr}`;
  return `<div class="addr-banner">
    <div>你啱啱輸入嘅地址：<b>${escHtml(addr)}</b></div>
    ${waLink('即時用此地址 WhatsApp 報價', 'wa-sm', msg)}
  </div>`;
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
    + seoIntroSection(cfg.seoIntro)
    + cta(cfg.cta)
    + footer()
    + waLink('WhatsApp 聯絡', 'wa-float')
    + mobileBottomNav(cfg.current);
  initPlanCards();
  initAddressSuggest();
  initPromoCountdown();
  if (typeof cfg.afterRender === 'function') cfg.afterRender();
}
