/* Bundled Bilingual Engine + Shared Renderer (v62) */
if (typeof window.langSwitchHtml !== 'function') {
/* 全站 中 / EN 雙語切換引擎 */
(function () {
  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'zh') {
        localStorage.setItem('bpr_lang', qLang);
        return qLang;
      }
      const saved = (localStorage.getItem('bpr_lang') || '').toLowerCase();
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return 'zh';
  }

  window.__BPR_LANG = detectInitialLang();
  document.documentElement.lang = window.__BPR_LANG === 'en' ? 'en-HK' : 'zh-HK';

  window.isEn = function () {
    return window.__BPR_LANG === 'en';
  };

  window.t = function (zh, en) {
    return window.__BPR_LANG === 'en' ? en : zh;
  };

  window.withLangUrl = function (href) {
    if (!href || /^https?:|^mailto:|^tel:|^#/.test(href)) return href;
    if (!window.isEn()) return href;
    const [baseAndQuery, hash] = href.split('#');
    const [path, query] = baseAndQuery.split('?');
    const params = new URLSearchParams(query || '');
    params.set('lang', 'en');
    return `${path}?${params.toString()}${hash ? '#' + hash : ''}`;
  };

  window.setLang = function (lang) {
    const next = lang === 'en' ? 'en' : 'zh';
    if (window.__BPR_LANG === next) return;
    window.__BPR_LANG = next;
    document.documentElement.lang = next === 'en' ? 'en-HK' : 'zh-HK';
    try {
      localStorage.setItem('bpr_lang', next);
      const url = new URL(window.location.href);
      if (next === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      history.replaceState(null, '', url.pathname + (url.search ? url.search : '') + url.hash);
    } catch (e) {}
    if (typeof window.__rerenderPage === 'function') {
      window.__rerenderPage();
    } else {
      window.location.reload();
    }
  };

  window.langSwitchHtml = function () {
    const en = window.isEn();
    return `<div class="lang-switch" role="group" aria-label="Language switch 語言切換">
      <button type="button" class="lang-opt ${!en ? 'active' : ''}" onclick="setLang('zh')" aria-pressed="${!en}">中</button>
      <button type="button" class="lang-opt ${en ? 'active' : ''}" onclick="setLang('en')" aria-pressed="${en}">EN</button>
    </div>`;
  };

  // --- Provider Names ---
  const PROVIDER_EN = {
    'HGC 環電': 'HGC Broadband',
    'HGC Mobile': 'HGC Mobile',
    'HGC 環電寬頻': 'HGC Broadband',
    'HGC 環電村屋光纖': 'HGC Village Fibre',
    'HGC 環電商業寬頻': 'HGC Business Fibre',
    '香港寬頻 HKBN': 'HKBN',
    '香港寬頻 HKBN 村屋光纖': 'HKBN Village Fibre',
    '香港寬頻 HKBN 企業方案': 'HKBN Enterprise',
    '網上行 Netvigator': 'Netvigator (HKT)',
    '網上行 Netvigator 村屋光纖': 'Netvigator Village Fibre',
    'HKT 網上行商業光纖': 'HKT Business Fibre',
    '有線寬頻 i-CABLE': 'i-CABLE Broadband',
    '3HK 5G': '3HK 5G',
    '3HK 5G 家居寬頻': '3HK 5G Home Broadband',
    'csl 5G': 'csl 5G',
    'csl 5G 家居寬頻': 'csl 5G Home Broadband',
    'SmarTone 5G': 'SmarTone 5G',
    'SmarTone 5G 家居寬頻': 'SmarTone 5G Home Broadband',
  };

  window.txProvider = function (name) {
    if (!window.isEn()) return name;
    return PROVIDER_EN[name] || name;
  };

  // --- Property Types & Filter Values ---
  const VALUE_EN = {
    '5G 轉台優惠': '5G Port-In Plans',
    '4.5G 月費計劃': '4.5G Monthly Plans',
    '按計劃條款核實': 'Subject to plan terms',
    'HGC Mobile 5G 計劃': 'HGC Mobile 5G Plan',
    '免 $28 行政費': '$28 Admin Fee Waived',
    '3HK 5G 電話計劃': '3HK 5G Mobile Plans',
    '3HK 中港澳三地共用': '3HK HK-Macau-Mainland Shared',
    '3HK 4.5G 電話計劃': '3HK 4.5G Mobile Plans',
    '免行政費': 'Admin Fee Waived',
    '5G計劃': '5G Plans',
    '4.5G計劃': '4.5G Plans',
    '中港澳計劃': 'Mainland-HK-Macau Plans',
    '5G本地優惠': '5G Local Plans',
    '5G一卡兩地（中港）': '5G 1-Card-2-Places (HK-Mainland)',
    '5G大中華（中港澳台）': '5G Greater China (HK-Macau-Mainland-TW)',
    '豁免 $18 行政費': '$18 Admin Fee Waived',
    '豁免 $680 安裝費': '$680 Install Fee Waived',
    '5G計劃': '5G Plans',
    '4.5G計劃': '4.5G Plans',
    '中港澳計劃': 'Mainland-HK-Macau Plans',
    '公屋/居屋': 'Public / HOS',
    '私樓': 'Private',
    '公屋/居屋・私樓': 'Public / HOS · Private',
    '指定屋苑': 'Selected Estates',
    '12個月短約': '12-Mo Short Term',
    '新建屋苑': 'New Intake',
    '娛樂組合': 'Entertainment Bundle',
    '5G 免拉線': '5G Plug & Play',
    '村屋光纖': 'Village Fibre',
    '商業寬頻': 'Business Fibre',
    '商業套餐': 'Business Combo',
    '12 個月': '12 Months',
    '24 個月': '24 Months',
    '27 個月': '27 Months',
    '30 個月': '30 Months',
    '36 個月': '36 Months',
    '39 個月': '39 Months',
    '48 個月': '48 Months',
    '24 / 36 個月': '24 / 36 Months',
    '免安裝費': 'Install Fee Waived',
    '豁免安裝費': 'Install Fee Waived',
    '免費': 'Free',
    '豁免': 'Waived',
    '豁免（價值 $680）': 'Waived ($680 value)',
    '豁免基本安裝': 'Basic Install Waived',
    '$0（基本安裝）': '$0 (Basic Install)',
    '免安裝費用': 'Install Fee Waived',
    '$300 安裝費用': '$300 Install Fee',
    '免拉線': 'No Cabling Needed',
    '按地址核實': 'Check by Address',
    '按商業地址核實': 'Check by Business Address',
    '預繳 $300': '$300 Prepayment',
    '預繳 $600': '$600 Prepayment',
    '標準企業安裝': 'Standard Enterprise Install',
  };

  window.txVal = function (val) {
    if (!window.isEn() || val === null || val === undefined) return val;
    const s = String(val);
    if (VALUE_EN[s]) return VALUE_EN[s];
    return s
      .replace(/(\d+)\s*個月/g, '$1 Months')
      .replace(/首\s*(\d+GB)\s*全速/g, 'First $1 Full Speed')
      .replace(/5G 全速真無限/g, 'True Unlimited 5G')
      .replace(/（雙線）/g, ' (Dual-Line)')
      .replace(/\(雙連接\)/g, ' (Dual-Line)')
      .replace(/手機Plan/g, 'Mobile Plan')
      .replace(/下(\d+M)\/上(\d+M)/g, 'Down $1 / Up $2');
  };

  // --- Phrase-based Translator for Titles, Routers, Notes & Tags ---
  const EXACT_TEXT_EN = {
    // Tags

// 3HK 5G/4.5G Mobile Plans
    '3HK 5G 電話計劃': '3HK 5G Mobile Plans',
    '3HK 中港澳三地共用': '3HK HK-Macau-Mainland Shared',
    '3HK 4.5G 電話計劃': '3HK 4.5G Mobile Plans',
    '100GB+內地號碼': '100GB + Mainland No.',
    '中港澳70GB': 'HK-Macau-Mainland 70GB',
    '4.5G 20GB': '4.5G 20GB',
    '4.5G 入門$48': '4.5G Starter $48',
    '30GB+15大App免扣': '30GB + 15 Social Apps',
    '120GB+內地號碼': '120GB + Mainland No.',
    '60GB+15大App免扣': '60GB + 15 Social Apps',
    '3HK 5G 100GB 本地＋10GB 內地澳門＋社交媒體組合（36個月）': '3HK 5G 100GB Local + 10GB Mainland/Macau + Social Media Pack (36-Mo)',
    '3HK 5G 中港澳三地共用 70GB 計劃（24個月）': '3HK 5G HK-Macau-Mainland 70GB Shared Plan (24-Mo)',
    '3HK 4.5G 20GB 本地計劃（24個月）': '3HK 4.5G 20GB Local Plan (24-Mo)',
    '3HK 4.5G 10GB 本地計劃（24個月）': '3HK 4.5G 10GB Local Plan (24-Mo)',
    '3HK 5G 30GB 本地＋3GB 內地澳門＋社交媒體組合（24個月）': '3HK 5G 30GB Local + 3GB Mainland/Macau + Social Media Pack (24-Mo)',
    '3HK 5G 120GB 本地＋6GB 內地澳門＋社交媒體組合（36個月）': '3HK 5G 120GB Local + 6GB Mainland/Macau + Social Media Pack (36-Mo)',
    '3HK 5G 60GB 本地＋4GB 內地澳門＋社交媒體組合（36個月）': '3HK 5G 60GB Local + 4GB Mainland/Macau + Social Media Pack (36-Mo)',


    '1000M 光纖寬頻送 3 個月 + Wi-Fi 7（36個月）': '1000M Fibre (3 Mos Free) + Wi-Fi 7 (36-Mo)',
    '平均$89.8+Wi-Fi 7': 'Avg $89.8 + Wi-Fi 7',
    '5G計劃': '5G Plans',
    '4.5G計劃': '4.5G Plans',
    '中港澳計劃': 'Mainland-HK-Macau Plans',
    '5G本地優惠': '5G Local Plans',
    '5G一卡兩地（中港）': '5G 1-Card-2-Places (HK-Mainland)',
    '5G大中華（中港澳台）': '5G Greater China (HK-Macau-Mainland-TW)',
    '本地入門$98': 'Local Starter $98',
    '免6個月・平均$107.5': '6 Mos Free · Avg $107.5',
    '免6個月・平均$124.2': '6 Mos Free · Avg $124.2',
    '免6個月・200GB': '6 Mos Free · 200GB',
    '中港共用30GB': 'HK-Mainland 30GB Shared',
    '免1個月・中港50GB': '1 Mo Free · HK-Mainland 50GB',
    '送一卡兩號・四地共用': 'Free Dual-No. · 4-Region Shared',
    '5G 本地 30GB 計劃（24個月）': '5G Local 30GB Plan (24-Mo)',
    '5G 本地 50GB 計劃（36個月・免 6 個月）': '5G Local 50GB Plan (36-Mo · 6 Mos Free)',
    '5G 本地 100GB 計劃（36個月・免 6 個月）': '5G Local 100GB Plan (36-Mo · 6 Mos Free)',
    '5G 本地 200GB 計劃（36個月・免 6 個月）': '5G Local 200GB Plan (36-Mo · 6 Mos Free)',
    '5G 一卡兩地 30GB 中港共用計劃（24個月）': '5G 1-Card-2-Places 30GB HK-Mainland Shared (24-Mo)',
    '5G 一卡兩地 50GB 中港共用計劃（24個月・免 1 個月）': '5G 1-Card-2-Places 50GB HK-Mainland Shared (24-Mo · 1 Mo Free)',
    '5G 大中華 50GB 中港澳台共用計劃（24個月・免 1 個月＋送一卡兩號）': '5G Greater China 50GB 4-Region Shared (24-Mo · 1 Mo Free + Dual-No.)',

    '最平': 'Lowest Price',
    '包機之選': 'Router Included',
    'Wi-Fi 7': 'Wi-Fi 7',
    'Mesh 雙機': 'Dual Mesh',
    '極速推薦': 'Top Speed Pick',
    '短約': 'Short Term',
    '入伙限定': 'New Intake Deal',
    '短約入伙': '24-Mo New Intake',
    '平均$89.8': 'Avg $89.8',
    '短約平均$89.8': '24-Mo Avg $89.8',
    '平均$129': 'Avg $129',
    '送$1000券': '+$1,000 Voucher',
    'Mesh 兩件裝': '2-Pack Mesh',
    '雙線娛樂組合': 'Dual-Line Bundle',
    '平均$118+Wi-Fi 7': 'Avg $118 + Wi-Fi 7',
    '全能4合1組合': 'All-in-1 Quad Bundle',
    '連KKBOX 24個月': '+24-Mo KKBOX',
    '連WeTV 24個月': '+24-Mo WeTV',
    'HKBN入伙$75': 'HKBN New Intake $75',
    '送Wi-Fi 7': 'Free Wi-Fi 7',
    '連Disney+': '+Disney+',
    '高速2500M': 'Ultra 2500M',
    '2500M+Disney+': '2500M + Disney+',
    '網上行入伙$78': 'Netvigator Intake $78',
    '公居屋最平$68': 'Public/HOS $68',
    '公居屋精選': 'Public/HOS Pick',
    '極速2000M': 'Ultra 2000M',
    '最平$88': 'From $88',
    '500GB送機': '500GB + Free Router',
    '真無限Wi-Fi 7': 'True Unlimited Wi-Fi 7',
    '真無限短約': 'Unlimited 30-Mo',
    '村屋1000M': 'Village 1000M',
    '特價推薦': 'Special Offer',
    '平均$264': 'Avg $264',
    '平均$292': 'Avg $292',
    '平均$336': 'Avg $336',
    '2G純寬頻': '2G Broadband Only',
    '送myTV SUPER': '+myTV SUPER',
    '旗艦Wi-Fi 7': 'Flagship Wi-Fi 7',
    '多層村屋Mesh': 'Multi-Floor Mesh',
    '最平$118': 'From $118',
    '熱賣': 'Popular',
    '極速2G': 'Ultra 2G',
    '入門$138': 'Starter $138',
    '熱賣$168': 'Popular $168',
    '包Wi-Fi 7': '+Wi-Fi 7 Router',
    '送$500麥當勞券': '+$500 McDonald\'s Voucher',
    '$238起': 'From $238',
    'Wi-Fi 7 AI防火牆可選': 'Wi-Fi 7 AI Firewall Opt.',

    // Plan Titles
    '1000M 光纖入屋計劃': '1000M Fibre-to-the-Home Plan',
    '1000M 光纖入屋 + Wi-Fi 6': '1000M Fibre + Wi-Fi 6 Router',
    '1000M 光纖入屋短約': '1000M Fibre (24-Mo Short Term)',
    '1000M 光纖 + BE22 Router': '1000M Fibre + BE22 Router',
    '1000M 光纖 + BE22 Router (短約)': '1000M Fibre + BE22 Router (24-Mo)',
    '1000M 光纖 + 2部 BE22 Mesh': '1000M Fibre + 2× BE22 Mesh',
    '1000M 光纖 + 2部 BE22 Mesh (短約)': '1000M Fibre + 2× BE22 Mesh (24-Mo)',
    '2000M 光纖入屋（公居屋）': '2000M Fibre (Public / HOS)',
    '2000M 光纖入屋（私樓）': '2000M Fibre (Private)',
    '2500M 極速光纖 + Wi-Fi 7 Mesh': '2500M Ultra Fibre + Wi-Fi 7 Mesh',
    '2500M 極速光纖 + Wi-Fi 7 Mesh (短約)': '2500M Ultra Fibre + Wi-Fi 7 Mesh (24-Mo)',
    '100M 入門組合（12個月短約）': '100M Starter Fibre (12-Mo Short Term)',
    '1000M 皇牌光纖（12個月短約）': '1000M Flagship Fibre (12-Mo Short Term)',
    '2.2G 專利分流（12個月短約）': '2.2G Dedicated Split Fibre (12-Mo)',
    '2000M 光纖專線（12個月短約）': '2000M Dedicated Fibre (12-Mo)',
    '新建屋苑專屬 2000M 光纖（36個月）': 'New Intake Exclusive 2000M Fibre (36-Mo)',
    '新建屋苑專屬 2000M 光纖（24個月）': 'New Intake Exclusive 2000M Fibre (24-Mo)',
    '1000M 光纖送 3 個月 + Wi-Fi 7': '1000M Fibre (3 Mos Free) + Wi-Fi 7',
    '1000M 光纖送 2 個月（短約）': '1000M Fibre (2 Mos Free · 24-Mo)',
    '2500M 極速光纖豁免 3 個月': '2500M Ultra Fibre (3 Mos Waived)',
    '1000M 光纖送 $1000 惠康券': '1000M Fibre + $1,000 Wellcome Voucher',
    '1000M Mesh Wi-Fi 7 組合': '1000M Mesh Wi-Fi 7 Bundle',
    '娛樂組合一：2×1000M 雙線光纖 + Disney+／愛奇藝 + myTV SUPER': 'Bundle 1: 2×1000M Dual Fibre + Disney+/iQIYI + myTV SUPER',
    '娛樂組合二：1000M 光纖 + Wi-Fi 7 + myTV SUPER + Disney+': 'Bundle 2: 1000M Fibre + Wi-Fi 7 + myTV SUPER + Disney+',
    '娛樂組合三：1000M 光纖 + Wi-Fi 7 + 5G手機Plan + OTT娛樂3選1': 'Bundle 3: 1000M Fibre + Wi-Fi 7 + 5G Mobile + OTT 3-Pick-1',
    '娛樂組合四：1000M 光纖 + KKBOX 個人計劃（24個月）': 'Bundle 4: 1000M Fibre + KKBOX Individual (24-Mo)',
    '娛樂組合五：1000M 光纖 + WeTV（24個月）': 'Bundle 5: 1000M Fibre + WeTV (24-Mo)',
    '新建屋苑入伙優惠：2×1000M 雙連接光纖（36個月）': 'New Intake Deal: 2×1000M Dual-Line Fibre (36-Mo)',
    '1000M 獨享光纖入屋連路由器（公屋/居屋）': '1000M Dedicated Fibre + Router (Public / HOS)',
    '1000M 獨享光纖入屋連路由器（私樓）': '1000M Dedicated Fibre + Router (Private)',
    '1000M 獨享光纖入屋連 Disney+（公屋/居屋）': '1000M Dedicated Fibre + Disney+ (Public / HOS)',
    '1000M 獨享光纖入屋連 Disney+（私樓）': '1000M Dedicated Fibre + Disney+ (Private)',
    '2500M 獨享光纖入屋（公屋/居屋）': '2500M Dedicated Fibre (Public / HOS)',
    '2500M 獨享光纖入屋連 Disney+（公屋/居屋）': '2500M Dedicated Fibre + Disney+ (Public / HOS)',
    '2500M 獨享光纖入屋（私樓）': '2500M Dedicated Fibre (Private)',
    '2500M 獨享光纖入屋連 Disney+（私樓）': '2500M Dedicated Fibre + Disney+ (Private)',
    '新建屋苑入伙優惠：1000M 獨享光纖連路由器（36個月）': 'New Intake Deal: 1000M Dedicated Fibre + Router (36-Mo)',
    '1000M 光纖寬頻（48個月）': '1000M Fibre Broadband (48-Mo)',
    '1000M 光纖寬頻（36個月）': '1000M Fibre Broadband (36-Mo)',
    '2000M 光纖寬頻（36個月）': '2000M Fibre Broadband (36-Mo)',
    '5G 家居寬頻（低月費首選）': '5G Home Broadband (Best Value)',
    '5G 家居寬頻（短約入門）': '5G Home Broadband (30-Mo Short Term)',
    '5G 家居寬頻（500GB 大數據）': '5G Home Broadband (500GB High Data)',
    '5G Wi-Fi 7 真無限極速版': '5G Wi-Fi 7 True Unlimited',
    '5G Wi-Fi 7 真無限（短約）': '5G Wi-Fi 7 True Unlimited (30-Mo)',
    '特選村屋 1000M 獨享光纖入屋（24個月）': 'Selected Village 1000M Dedicated Fibre (24-Mo)',
    '特選村屋 1000M 獨享光纖入屋（36個月）': 'Selected Village 1000M Dedicated Fibre (36-Mo)',
    '特選村屋 2500M 獨享光纖入屋（24個月）': 'Selected Village 2500M Dedicated Fibre (24-Mo)',
    '特選村屋 2500M 獨享光纖入屋（36個月）': 'Selected Village 2500M Dedicated Fibre (36-Mo)',
    '指定村屋 2500M 超快光纖特價': 'Selected Village 2500M Ultra Fibre Special',
    '村屋 200M 極速光纖入屋': 'Village 200M Fibre-to-the-Home',
    '村屋 500M 極速光纖入屋': 'Village 500M Fibre-to-the-Home',
    '村屋 1000M 極速光纖入屋': 'Village 1000M Fibre-to-the-Home',
    '村屋 2500M 超快光纖 + Wi-Fi 7': 'Village 2500M Ultra Fibre + Wi-Fi 7',
    '村屋 1G 基本連電話': 'Village 1G Basic + Home Tel',
    '村屋 1G 連路由器＋電話': 'Village 1G + Router & Home Tel',
    '村屋 2G 純寬頻': 'Village 2G Pure Broadband',
    '村屋 2G 連 myTV SUPER': 'Village 2G + myTV SUPER',
    '村屋 2G 連 Wi-Fi 6＋電話': 'Village 2G + Wi-Fi 6 & Home Tel',
    '村屋 2G 連 Wi-Fi 7 旗艦＋電話': 'Village 2G + Flagship Wi-Fi 7 & Tel',
    '村屋 2G 連 Mesh 雙機＋電話': 'Village 2G + Dual Mesh & Home Tel',
    '商業 100M 光纖寬頻': 'Business 100M Fibre Broadband',
    '商業 300M 光纖寬頻': 'Business 300M Fibre Broadband',
    '商業 500M 光纖寬頻': 'Business 500M Fibre Broadband',
    '商業 1000M 光纖寬頻': 'Business 1000M Fibre Broadband',
    '商業 2000M 光纖寬頻': 'Business 2000M Fibre Broadband',
    '商業寬頻 500M 浮動 IP 計劃': 'Business 500M Dynamic IP Plan',
    '商業寬頻 1000M 浮動 IP 計劃': 'Business 1000M Dynamic IP Plan',
    '商業寬頻 2500M 浮動 IP 計劃': 'Business 2500M Dynamic IP Plan',
    '商業寬頻 5000M 浮動 IP Wi-Fi 計劃': 'Business 5000M Dynamic IP Wi-Fi Plan',
    '1000M Dynamic IP 光纖寬頻': '1000M Dynamic IP Fibre Broadband',
    '2500M Dynamic IP 光纖寬頻': '2500M Dynamic IP Fibre Broadband',
  };

  window.txFreeText = function (txt) {
    if (!window.isEn() || !txt) return txt;
    const s = String(txt);
    if (EXACT_TEXT_EN[s]) return EXACT_TEXT_EN[s];

    return s
      .replace(/5G 30GB（其後 1Mbps 任用）/g, '5G 30GB (Thereafter 1Mbps unlimited)')
      .replace(/5G 60GB（其後 1Mbps 任用）/g, '5G 60GB (Thereafter 1Mbps unlimited)')
      .replace(/5G 110GB（其後 1Mbps 任用）/g, '5G 110GB (Thereafter 1Mbps unlimited)')
      .replace(/4\.5G 全速 20GB（其後 FUP 任用）/g, '4.5G Full-Speed 20GB (Thereafter FUP unlimited)')
      .replace(/最高 42Mbps・14GB（其後 FUP 任用）/g, 'Up to 42Mbps · 14GB (Thereafter FUP unlimited)')
      .replace(/最高 42Mbps・15GB（其後 2Mbps 任用）/g, 'Up to 42Mbps · 15GB (Thereafter 2Mbps unlimited)')
      .replace(/最高 42Mbps・10GB（其後 128kbps 任用）/g, 'Up to 42Mbps · 10GB (Thereafter 128kbps unlimited)')
      .replace(/原價 HK\$119／月（已計推薦人／受薦人回贈後平均 \$99）/g, 'Orig. HK$119/mo (Avg $99 after referral rebates)')
      .replace(/原價 HK\$159／月（已計推薦人／受薦人回贈後平均 \$139）/g, 'Orig. HK$159/mo (Avg $139 after referral rebates)')
      .replace(/原價 HK\$204／月（已計推薦人／受薦人回贈後平均 \$187）/g, 'Orig. HK$204/mo (Avg $187 after referral rebates)')
      .replace(/原價 HK\$251／月（已計推薦人／受薦人回贈後平均 \$234）/g, 'Orig. HK$251/mo (Avg $234 after referral rebates)')
      .replace(/另加 \$18／月行政費（合資格現有客戶減 \$18）/g, '+$18/mo admin fee (-$18/mo for eligible existing customers)')
      .replace(/送 2GB 中澳數據/g, 'Includes 2GB Mainland/Macau data')
      .replace(/送 4GB 中澳數據/g, 'Includes 4GB Mainland/Macau data')
      .replace(/每月 4GB 中澳數據/g, '4GB Mainland/Macau data/mo')
      .replace(/每月 10GB 中國／澳門數據 \+ 200 分鐘中澳漫遊通話/g, '10GB Mainland/Macau data/mo + 200 Mainland/Macau roaming voice mins')
      .replace(/4,000 分鐘本地通話/g, '4,000 local voice mins')
      .replace(/1GB 中澳數據・無限通話/g, '1GB Mainland/Macau data · Unlimited local calls')
      .replace(/指定網絡商轉台優惠・送 2GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1（20,000 The Point 積分／每月額外 1GB 中澳數據／4日亞太漫遊數據／每月額外 10GB 5G 本地數據）/g, 'Port-in plan · Includes 2GB Mainland/Macau data · YATA members also get 1 of 4 extra 5G perks (20,000 The Point pts / +1GB Mainland-Macau data/mo / 4-day APAC roaming pass / +10GB 5G local data/mo)')
      .replace(/指定網絡商轉台優惠・送 4GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1/g, 'Port-in plan · Includes 4GB Mainland/Macau data · YATA members also get 1 of 4 extra 5G perks')
      .replace(/指定網絡商轉台優惠・每月 4GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1/g, 'Port-in plan · 4GB Mainland/Macau data/mo · YATA members also get 1 of 4 extra 5G perks')
      .replace(/指定網絡商轉台優惠・每月 10GB 中國／澳門數據・200 分鐘中國／澳門漫遊通話・無限本地通話・一田會員另享 5G 主 SIM 額外禮遇 4 選 1/g, 'Port-in plan · 10GB Mainland/Macau data/mo · 200 Mainland/Macau roaming voice mins · Unlimited local calls · YATA members also get 1 of 4 extra 5G perks')
      .replace(/4\.5G 全速數據 20GB（其後 FUP 任用）・4,000 分鐘通話・24 個月合約（另加 \$18／月行政費，合資格現有客戶開新線減 \$18／月）/g, '4.5G full-speed 20GB (thereafter FUP unlimited) · 4,000 voice mins · 24-mo contract (+$18/mo admin fee; -$18/mo for eligible existing customers)')
      .replace(/最高 42Mbps・14GB（其後 FUP 任用）・1GB 中澳數據・無限通話・免 \$18 行政費・30 個月合約/g, 'Up to 42Mbps · 14GB (thereafter FUP unlimited) · 1GB Mainland/Macau data · Unlimited local calls · $18 admin fee waived · 30-mo contract')
      .replace(/最高 42Mbps・15GB（其後 2Mbps 任用）・1GB 中澳數據・無限通話・免 \$18 行政費・30 個月合約/g, 'Up to 42Mbps · 15GB (thereafter 2Mbps unlimited) · 1GB Mainland/Macau data · Unlimited local calls · $18 admin fee waived · 30-mo contract')
      .replace(/最高 42Mbps・10GB（其後 128kbps 任用）・無限通話・免 \$18 行政費・24 個月合約/g, 'Up to 42Mbps · 10GB (thereafter 128kbps unlimited) · Unlimited local calls · $18 admin fee waived · 24-mo contract')
      .replace(/30GB 本地 5G（其後 1M 無限上網）/g, '5G 30GB (Thereafter 1Mbps unlimited)')
      .replace(/原價 HK\$98／月 × 30個月（免第10, 12, 14, 16, 18, 20個月共 6 個月月費）/g, 'Orig. HK$98/mo × 30-Mo (6 mos free: Months 10, 12, 14, 16, 18 & 20)')
      .replace(/每月 4GB 內地／澳門數據 \+ 每月 10 分鐘內地／澳門通話/g, '4GB Mainland/Macau Data/mo + 10 Mainland/Macau Voice Mins/mo')
      .replace(/簽約 30 個月免 6 個月月費（第 10, 12, 14, 16, 18, 20 個月），平均月費 \$78\.4・免 \$28 行政費・每月 3,000 分鐘本地通話＋額外每月 10 分鐘內地通話・送每月 4GB 內地／澳門數據及 10 分鐘內地／澳門通話・送任用社交組合\*（YouTube、Netflix、Disney\+、Apple TV、hmvod、myTV SUPER、Facebook、Instagram、WhatsApp、WeChat、Signal、LINE、Zoom、Teams、抖音共 15 個 Apps，不包括下載）/g, '30-month contract with 6 months waived (Months 10, 12, 14, 16, 18 & 20), effective avg $78.4/mo · $28 admin fee waived · 3,000 local mins/mo + 10 extra Mainland mins/mo · Free 4GB Mainland/Macau data & 10 Mainland/Macau mins/mo · Free Unlimited Social Pack* (15 apps: YouTube, Netflix, Disney+, Apple TV, hmvod, myTV SUPER, Facebook, Instagram, WhatsApp, WeChat, Signal, LINE, Zoom, Teams, Douyin — excludes downloads)')
      .replace(/(\d+GB) 本地 5G（其後無限 (\d+Mbps)）/g, '$1 Local 5G (Thereafter unlimited $2)')
      .replace(/(\d+GB) 本地（其後無限 (\d+Mbps)）/g, '$1 Local (Thereafter unlimited $2)')
      .replace(/(\d+GB) 中港澳共用 5G（其後無限 (\d+Mbps)）/g, '$1 HK-Macau-Mainland Shared 5G (Thereafter unlimited $2)')
      .replace(/(\d+GB) 內地澳門數據・送 (\d+) 分鐘內地通話・送內地號碼/g, '$1 Mainland/Macau Data · Free $2 Mainland Voice Mins · Free Mainland No.')
      .replace(/中港澳 (\d+GB) 共用・包 (\d+) 分鐘內地澳門通話/g, 'HK-Macau-Mainland $1 Shared · $2 Mainland/Macau Voice Mins')
      .replace(/(\d+GB) 內地澳門數據・包社交媒體組合/g, '$1 Mainland/Macau Data · Social Media Pack')
      .replace(/(\d+GB) 內地澳門數據・送 (\d+) 分鐘內地通話/g, '$1 Mainland/Macau Data · Free $2 Mainland Voice Mins')
      .replace(/本地 4\.5G 計劃/g, 'Local 4.5G Plan')
      .replace(/24 個月合約・本地 (\d+GB) 數據其後 (\d+Mbps) 任用・免行政費/g, '24-mo contract · $1 local data thereafter unlimited $2 · Admin fee waived')
      .replace(/免行政費・送 (\d+) 分鐘內地通話及內地號碼・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney\+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）/g, 'Admin fee waived · Free $1 Mainland voice mins & Mainland No. · Social Media Pack (15 popular apps data usage excluded from base quota: YouTube, Netflix, Disney+, Apple TV, HMVOD, myTV SUPER, Facebook, Instagram, WhatsApp, Douyin, WeChat, Signal, LINE, etc.)')
      .replace(/中港澳三地共用 (\d+GB) 5G 數據（其後無限 (\d+Mbps)）・包 (\d+) 分鐘內地澳門通話・免行政費/g, 'HK-Macau-Mainland $1 shared 5G data (thereafter unlimited $2) · $3 Mainland/Macau voice mins · Admin fee waived')
      .replace(/24 個月合約・免行政費・包 (\d+GB) 內地澳門數據・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney\+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）/g, '24-mo contract · Admin fee waived · $1 Mainland/Macau data · Social Media Pack (15 popular apps data usage excluded from base quota: YouTube, Netflix, Disney+, Apple TV, HMVOD, myTV SUPER, Facebook, Instagram, WhatsApp, Douyin, WeChat, Signal, LINE, etc.)')
      .replace(/36 個月合約・免行政費・送 (\d+) 分鐘內地通話及內地號碼・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney\+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）/g, '36-mo contract · Admin fee waived · Free $1 Mainland voice mins & Mainland No. · Social Media Pack (15 popular apps data usage excluded from base quota: YouTube, Netflix, Disney+, Apple TV, HMVOD, myTV SUPER, Facebook, Instagram, WhatsApp, Douyin, WeChat, Signal, LINE, etc.)')
      .replace(/36 個月合約・免行政費・送 (\d+) 分鐘內地通話・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney\+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）/g, '36-mo contract · Admin fee waived · Free $1 Mainland voice mins · Social Media Pack (15 popular apps data usage excluded from base quota: YouTube, Netflix, Disney+, Apple TV, HMVOD, myTV SUPER, Facebook, Instagram, WhatsApp, Douyin, WeChat, Signal, LINE, etc.)')
      .replace(/原價 HK\$(\d+)／月（豁免 (\d+) 個月月費）/g, 'Orig. HK$$1/mo ($2 mos waived)')
      .replace(/連 Wi-Fi 7 Router（需歸還）\+ 12個月 myTV SUPER 基本版/g, 'Wi-Fi 7 Router (Return required) + 12-Mo myTV SUPER Basic')
      .replace(/免 3 個月月費後平均 \$89\.8／月，送 myTV SUPER 基本版 12 個月（服務完後自動取消），支援先安裝後生效；⚠️ 每個地址唔同，有啲地址唔包 Wi-Fi 7 Router，實際以按地址核實為準。/g, 'Avg $89.8/mo after 3 waived months; includes 12-mo myTV SUPER Basic (auto-cancels on expiry) & Install First, Activate Later. ⚠️ Varies by address — some addresses do not include Wi-Fi 7 Router.')
      .replace(/適用於指定公屋、居屋及私人屋苑，全線豁免 \$680 安裝費並支援先安裝後生效。⚠️ 溫馨提示：每個地址覆蓋及配置不同，部分地址不包 Wi-Fi 7 Router（附送之 Wi-Fi 7 Router 完約後需要歸還），實際以按地址核實為準。/g, 'Available for selected Public/HOS & Private estates with $680 install waived & Install First, Activate Later. ⚠️ Device inclusion varies by address; Wi-Fi 7 Router (if included) must be returned upon termination.')
      .replace(/(\d+GB)（其後無限 (\d+Mbps)）/g, '$1 (Thereafter unlimited $2)')
      .replace(/(\d+GB) 中港共用（其後本地無限 1Mbps）/g, '$1 HK-Mainland Shared (Thereafter local unlimited 1Mbps)')
      .replace(/(\d+GB) 中港澳台共用（其後本地無限 1Mbps）/g, '$1 HK-Macau-Mainland-TW Shared (Thereafter local unlimited 1Mbps)')
      .replace(/(\d+GB) 中國／澳門數據/g, '$1 Mainland China / Macau Data')
      .replace(/中港 (\d+GB) 共用 \+ 每月 200 分鐘內地通話/g, '$1 HK-Mainland Shared + 200 Mainland Voice Mins/mo')
      .replace(/中港澳台 50GB 共用 \+ 送一卡兩號 \+ 200 分鐘內地通話/g, '50GB 4-Region Shared + Free Dual-Number + 200 Mainland Voice Mins/mo')
      .replace(/簽 36 個月合約豁免 6 個月月費（平均約? \$([0-9.]+)／月）・無限本地通話・包 (\d+GB) 中國／澳門數據・豁免 \$18 行政費/g, '36-mo contract with 6 months waived (avg ~$$1/mo) · Unlimited local calls · $2 Mainland/Macau data · $18 admin fee waived')
      .replace(/24 個月合約豁免 1 個月月費（平均約 \$([0-9.]+)／月）・50GB 中港兩地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 \$18 行政費/g, '24-mo contract with 1 month waived (avg ~$$1/mo) · 50GB HK-Mainland shared data (1Mbps thereafter) · 200 Mainland mins/mo · Unlimited local calls · $18 admin fee waived')
      .replace(/24 個月合約豁免 1 個月月費（平均約 \$([0-9.]+)／月）・免費送一卡兩號・50GB 中港澳台四地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 \$18 行政費/g, '24-mo contract with 1 month waived (avg ~$$1/mo) · Free Dual-Number · 50GB 4-region shared data (1Mbps thereafter) · 200 Mainland mins/mo · Unlimited local calls · $18 admin fee waived')
      .replace(/24 個月合約・30GB 中港兩地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 \$18 行政費/g, '24-mo contract · 30GB HK-Mainland shared data (1Mbps thereafter) · 200 Mainland mins/mo · Unlimited local calls · $18 admin fee waived')
      .replace(/24 個月合約・無限本地通話・包 2GB 中國／澳門漫遊數據・豁免 \$18 行政費/g, '24-mo contract · Unlimited local calls · 2GB Mainland/Macau roaming data · $18 admin fee waived')
      .replace(/原價 HK\$(\d+)／月（送 (\d+) 個月月費）/g, 'Orig. HK$$1/mo ($2 mos free)')
      .replace(/原價 HK\$(\d+)／月（豁免 (\d+) 個月月費・平均約 \$(\d+)）/g, 'Orig. HK$$1/mo ($2 mos waived · Avg ~$$3)')
      .replace(/原價 HK\$(\d+)／月（扣 \$(\d+) 惠康券後平均）/g, 'Orig. HK$$1/mo (Avg after $$2 Wellcome voucher)')
      .replace(/原價 HK\$(\d+)／月（送 (\d+) 個月月費・平均 \$(\d+)）/g, 'Orig. HK$$1/mo ($2 mos free · Avg $$3)')
      .replace(/原價 HK\$(\d+)／月（免 (\d+) 個月月費）/g, 'Orig. HK$$1/mo ($2 mos free)')
      .replace(/無附加路由器/g, 'No router included')
      .replace(/不包路由器/g, 'Router not included')
      .replace(/按電訊商安排/g, 'Subject to carrier arrangement')
      .replace(/按供應商安排/g, 'Subject to provider arrangement')
      .replace(/免費送 Wi-Fi 6 Router（完約毋須歸還）/g, 'Free Wi-Fi 6 Router (Keep after contract)')
      .replace(/免費借用 Wi-Fi 6 Router（完約需歸還）/g, 'Free Wi-Fi 6 Router Loan (Return on termination)')
      .replace(/免租機費借用 Wi-Fi 7 Router/g, 'Free Wi-Fi 7 Router Loan ($0 rental)')
      .replace(/送 TP-Link Wi-Fi 7 BE220/g, 'Free TP-Link Wi-Fi 7 BE220')
      .replace(/送 TP-Link BE230 Wi-Fi 7 \+ 家居電話/g, 'Free TP-Link BE230 Wi-Fi 7 + Home Tel')
      .replace(/送 \$1000 惠康券 \+ Wi-Fi 7 BE220/g, 'Free $1,000 Wellcome Voucher + Wi-Fi 7 BE220')
      .replace(/送 TP-Link BE25 × 2 \(Wi-Fi 7 Mesh\)/g, 'Free TP-Link Deco BE25 × 2 (Wi-Fi 7 Mesh)')
      .replace(/送 TP-Link Deco BE25 Wi-Fi 7 Mesh/g, 'Free TP-Link Deco BE25 Wi-Fi 7 Mesh')
      .replace(/送 TP-Link EX141 Wi-Fi 6/g, 'Free TP-Link EX141 Wi-Fi 6')
      .replace(/送 Wi-Fi 7 路由器/g, 'Free Wi-Fi 7 Router')
      .replace(/送 Wi-Fi 路由器/g, 'Free Wi-Fi Router')
      .replace(/Huawei BE3 Wi-Fi 7 路由器/g, 'Huawei BE3 Wi-Fi 7 Router')
      .replace(/租用 Linksys EA9350 Wi-Fi 6/g, 'Linksys EA9350 Wi-Fi 6 (Loan)')
      .replace(/租用 Huawei V281S Wi-Fi 7/g, 'Huawei V281S Wi-Fi 7 (Loan)')
      .replace(/1部 BE22 Router/g, '1× BE22 Router')
      .replace(/2部 BE22 \(Mesh 組合\)/g, '2× BE22 (Mesh System)')
      .replace(/每月 \+\$10 包 TP-Link AX55 Pro Wi-Fi 6/g, '+$10/mo for TP-Link AX55 Pro Wi-Fi 6')
      .replace(/動態 IP ×1（\+\$40 升級固定 IP）/g, 'Dynamic IP ×1 (+$40/mo for Static IP)')
      .replace(/浮動 IP・Wi-Fi 計劃・送 \$500 麥當勞現金券/g, 'Dynamic IP · Wi-Fi Plan · +$500 McDonald\'s Voucher')
      .replace(/浮動 IP・Wi-Fi 7 Router ×1/g, 'Dynamic IP · Wi-Fi 7 Router ×1')
      .replace(/浮動 IP/g, 'Dynamic IP')
      .replace(/Dynamic IP（可加 \$50 升級 Fixed IP／可加 \$30 連 Wi-Fi 6 Router）/g, 'Dynamic IP (+$50 Fixed IP / +$30 Wi-Fi 6 Router)')
      .replace(/Dynamic IP（可加 \$50 升級 Fixed IP／可加 \$60 連 Wi-Fi 7 AI Firewall Router）/g, 'Dynamic IP (+$50 Fixed IP / +$60 Wi-Fi 7 AI Firewall Router)')
      .replace(/⚠️ 提醒：此計劃實際合約期為 39 個月；豁免 \$680 安裝費，長約包機之選/g, '⚠️ Note: Actual contract term is 39 months; $680 install fee waived, great value with router.')
      .replace(/公居屋 1000M 光纖入屋，豁免 \$680 安裝費/g, 'Public/HOS 1000M FTTH, $680 installation fee waived.')
      .replace(/24 個月短約，豁免 \$680 安裝費/g, '24-month short contract, $680 installation fee waived.')
      .replace(/免安裝費，可加 \$10 加配家居電話/g, 'Install fee waived; add Home Tel for +$10/mo.')
      .replace(/支援 Mesh 全屋無縫覆蓋，可加 \$10 加配家居電話/g, 'Seamless whole-home Mesh Wi-Fi; add Home Tel for +$10/mo.')
      .replace(/2000M 高速光纖入屋/g, '2000M high-speed fibre-to-the-home.')
      .replace(/極速 2500M＋最新 Wi-Fi 7 Mesh 系統/g, 'Ultra-fast 2500M + latest Wi-Fi 7 Mesh system.')
      .replace(/24 個月短約版 2500M＋Wi-Fi 7 Mesh/g, '24-month short-term 2500M + Wi-Fi 7 Mesh.')
      .replace(/12 個月靈活短約 2\.2G 專利分流/g, '12-month flexible contract with 2.2G dedicated split fibre.')
      .replace(/12 個月靈活短約 2000M 光纖專線/g, '12-month flexible contract 2000M dedicated fibre.')
      .replace(/12 個月靈活短約/g, '12-month flexible short contract.')
      .replace(/新建屋苑新入伙專屬，合約期內豁免搬遷費一次/g, 'New intake exclusive; 1 free relocation during contract.')
      .replace(/享八成速度保證，送 3 個月月費後平均 \$89\.8／月/g, '80% speed guarantee; avg $89.8/mo after 3 free months.')
      .replace(/24 個月短約，送 2 個月月費後平均 \$89\.8／月/g, '24-month short contract; avg $89.8/mo after 2 free months.')
      .replace(/豁免 3 個月月費後平均約 \$129／月，多裝置及打機首選/g, 'Avg ~$129/mo after 3 waived months; ideal for multi-device & gaming.')
      .replace(/扣除 \$1000 惠康現金券後實際平均月費約 \$95/g, 'Effective avg ~$95/mo after deducting $1,000 Wellcome voucher.')
      .replace(/兩件套裝覆蓋逾 1000 呎，解決大單位及多房死角/g, '2-pack Mesh covers 1,000+ sq.ft., eliminating dead zones.')
      .replace(/其後 4\.5G 最高 100M 無限上網・無限次轉地址・7日試用/g, 'Thereafter 4.5G up to 100Mbps unlimited · Unlimited address moves · 7-day trial.')
      .replace(/其後 4\.5G 最高 100M 無限上網・7日試用保障/g, 'Thereafter 4.5G up to 100Mbps unlimited · 7-day trial guarantee.')
      .replace(/無 FUP 限制・無降速・無限次轉地址・7日試用/g, 'No FUP cap · No throttling · Unlimited address moves · 7-day trial.')
      .replace(/公屋／居屋專屬入門 1000M 光纖入屋優惠，豁免安裝費/g, 'Public/HOS exclusive 1000M FTTH starter offer, install fee waived.')
      .replace(/公屋／居屋 36 個月 1000M 光纖入屋優惠，豁免安裝費/g, 'Public/HOS 36-month 1000M FTTH offer, install fee waived.')
      .replace(/公屋／居屋極速 2000M 光纖入屋優惠，豁免安裝費/g, 'Public/HOS ultra-fast 2000M FTTH offer, install fee waived.')
      .replace(/（(\d+)個月）/g, ' ($1-Mo)')
      .replace(/(\d+) 個月/g, '$1 Months');
  };

  window.txPlan = function (r) {
    if (!window.isEn()) return r;
    return Object.assign({}, r, {
      provider: window.txProvider(r.provider),
      title: r.title ? window.txFreeText(r.title) : r.title,
      type: r.type ? window.txVal(r.type) : r.type,
      types: Array.isArray(r.types) ? r.types.map(window.txVal) : r.types,
      speed: r.speed ? window.txVal(r.speed) : r.speed,
      data: r.data ? window.txVal(r.data) : r.data,
      contract: r.contract ? window.txVal(r.contract) : r.contract,
      contractGroup: r.contractGroup ? window.txVal(r.contractGroup) : r.contractGroup,
      install: r.install ? window.txVal(r.install) : r.install,
      admin: r.admin ? window.txVal(r.admin) : r.admin,
      router: r.router ? window.txFreeText(r.router) : r.router,
      ip: r.ip ? window.txFreeText(r.ip) : r.ip,
      roam: r.roam ? window.txFreeText(r.roam) : r.roam,
      note: r.note ? window.txFreeText(r.note) : r.note,
      tag: r.tag ? window.txFreeText(r.tag) : r.tag,
      origLabel: r.origLabel ? window.txFreeText(r.origLabel) : r.origLabel,
    });
  };

  // --- Guide Categories & Summaries in English ---
  const GUIDE_CAT_EN = {
    '全部': 'All',
    '續約與 Cut 台攻略': 'Renewal & Termination',
    '格價避伏與合約條款': 'Price Tips & Contract Terms',
    '網速實測與 Wi-Fi 7 設備': 'Speed Tests & Wi-Fi 7',
    '公居屋、新樓與村屋 5G': 'Public/HOS, New Estates & Village 5G',
    '娛樂組合、商業與手機': 'Entertainment, Business & Mobile',
  };

  const GUIDE_ART_EN = {
    'article-hkbn-vs-hkt-business-2026': {
      tag: 'Business Showdown',
      title: 'HKBN vs Netvigator (HKT) Business Broadband 2026: Monthly Fees, Fixed IP & Wi-Fi 7 AI Firewall',
      summary: 'Side-by-side 2026 comparison of HKBN Enterprise (500M $138, 1000M $168, 2500M $228 w/ Wi-Fi 7, 5000M $439 free install + $500 McDonald\'s voucher) vs HKT Business Fibre (1000M from $238, 2500M from $268 w/ Fixed IP & Wi-Fi 7 AI Firewall options).',
    },
    'article-5g-vs-fiber-gaming-2026': {
      tag: '5G vs Fibre Gaming',
      title: 'Is 5G Home Broadband Worth It in 2026? Gaming Ping/Jitter, Pros & Cons vs Fibre-to-the-Home',
      summary: '5G Home Broadband (from $88/mo) offers plug-and-play setup with no cabling—ideal for villages, walk-ups & renters. However, wireless Ping (20–50ms) and FUP caps make FTTH (2–6ms Ping, true unlimited) better for competitive PC gaming.',
    },
    'article-hkbn-vs-hgc-2026': {
      tag: 'HKBN vs HGC',
      title: 'HKBN vs HGC Broadband 2026 Comparison: Monthly Fees, Averages, Wi-Fi 7 Routers & Contract Flexibility',
      summary: 'HGC wins on lowest Public/HOS entry ($75/mo), 12-month short contracts ($109–$179) and New Intake 2000M ($75/mo). HKBN excels with its 80% speed guarantee, avg $89.8 (1000M) / avg $129 (2500M) + Wi-Fi 7, $1,000 Wellcome voucher & OTT bundles.',
    },
    'article-fiber-isp-comparison-2026': {
      tag: '4-ISP Comparison',
      title: 'Best Fibre Broadband in Hong Kong 2026: i-CABLE vs HGC vs HKBN vs Netvigator Compared',
      summary: 'Compare all 4 major HK fixed-line ISPs: i-CABLE (Public/HOS 1000M from $68), HGC (from $75), HKBN (avg $89.8 w/ Wi-Fi 7), and Netvigator (from $108 w/ Huawei Wi-Fi 7 & 2500M from $149).',
    },
    'article-hkbn-review-2026': {
      tag: 'ISP Review',
      title: 'HKBN Broadband Review 2026: Network Stability, 80% Speed Guarantee, Pros & Cons',
      summary: 'Detailed review of HKBN\'s self-built FTTH network covering 2.3M+ homes, 80% speed guarantee, 365-day flexible activation, avg $89.8 / $129 offers, and tips to avoid renewal price hikes.',
    },
    'article-5g-4-providers-2026': {
      tag: '2026 5G Comparison',
      title: '2026 Hong Kong 5G Home Broadband Comparison: 3HK vs CSL vs SmarTone vs CMHK Monthly Plans',
      summary: 'Full 2026 comparison of 3HK ($88/mo w/ free Wi-Fi 6 router to keep + 7-day trial), CSL ($108/$138), SmarTone ($98 SIM-only / $188 12-mo short term), and CMHK ($88 w/ Wi-Fi 7 loan), including post-FUP throttle speeds.',
    },
    'article-2500m-showdown-2026': {
      tag: '2500M Showdown',
      title: '2026 Hong Kong 2500M Fibre Broadband Showdown: HKBN Avg $129 vs HGC $139 vs Netvigator $149',
      summary: '2500M ultra-fast fibre now costs nearly the same as 1000M: HKBN 24-mo avg $129 (w/ BE230 Wi-Fi 7), HGC 36-mo $139 (w/ Deco BE25 Wi-Fi 7 Mesh), and Netvigator 36-mo from $149 (w/ Now TV & free relocation).',
    },
    'article-hgc-review-2026': {
      tag: 'ISP Review',
      title: 'HGC Broadband Review 2026: Real-World Speed, Pros & Cons, $75 Offers & 12-Month Contracts',
      summary: 'Objective review of HGC\'s independent FTTH network, aggressive pricing ($75 Public/HOS, $139 2500M Mesh), rare 12-month short contracts, fast hotline response, and 3 key caveats before signing.',
    },
    'article-2026-new-estate-guide': {
      tag: '2026 New Intake',
      title: '2026 New Intake Broadband Guide: HKBN $75 (2×1000M), Netvigator $78 & HGC $75 Early-Bird Deals',
      summary: 'Complete guide for 2026 new HOS, public housing & Light Public Housing intakes (Yu Hing Court, Chun Tung Estate, Kai Ying Court, Kai Tak LPH, Kam Pak Court, Wang Chi Court, etc.) and "Install First, Activate Later" tips.',
    },
    'article-hgc-huawei-wifi7-all-in-one': {
      tag: 'Hardware Review',
      title: 'HGC New Intake 2000M + Huawei Wi-Fi 7 2-in-1 Gateway Review: ~1900Mbps Speed & 5 Key Benefits',
      summary: 'How HGC\'s 2-in-1 ONT + Wi-Fi 7 gateway saves space in compact new-estate utility boxes, delivering ~1,913Mbps wired download via 2.5GE port, 4K-QAM, and 128-device smart home concurrency.',
    },
    'article-hkbn-renewal': {
      tag: 'HKBN Renewal',
      title: 'HKBN Renewal Price Hike? How to Negotiate with Retention or Switch Seamlessly in 2026',
      summary: 'Received a higher HKBN renewal quote? Check cross-ISP switching rates 45–60 days before expiry and submit a 30-day termination notice to unlock retention offers or switch with zero downtime.',
    },
    'article-netvigator-cut': {
      tag: 'Termination Guide',
      title: 'Netvigator Termination Guide 2026: 30-Day Notice Period, Online/Hotline Steps & Modem Return',
      summary: 'Netvigator requires at least 30 days advance notice prior to contract end date to avoid standard full-rate charges. Learn how to submit via My HKT or 1000 hotline and return equipment properly.',
    },
    'article-hgc-renewal-cut': {
      tag: 'HGC Renewal & Cut',
      title: 'HGC Broadband Renewal & Termination Guide 2026: Notice Period, Equipment Return & 12-Mo Plans',
      summary: 'Step-by-step guide to HGC\'s 30-day termination notice, checking 39-month vs 36-month end dates, returning ONT modems, and 12-month short-term contract options.',
    },
    'article-switch-timeline': {
      tag: 'Switching Timeline',
      title: 'Zero-Downtime Broadband Switching Timeline 2026: When to Apply & How Lines Overlap',
      summary: 'Lock in new-customer rates 60–90 days ahead, notify your old ISP 30–35 days before expiry, and install the new line 5–7 days prior so both lines overlap with zero internet interruption.',
    },
    'article-hidden-terms': {
      tag: 'Price Formula',
      title: 'How to Compare HK Home Broadband: True Average Monthly Fee Formula & 4 Hidden Clauses',
      summary: 'Use the exact formula: (Monthly Fee × Paid Months + Install Fee − Vouchers) ÷ Total Months. Always verify whether routers are gifted or loaned and check relocation penalties.',
    },
    'article-router-loan-vs-gift': {
      tag: 'Router Terms',
      title: 'Free Broadband Router: Permanent Gift vs Free Loan? Return Rules & Penalty Guide',
      summary: 'Understand the difference between permanent router gifts (yours to keep) and free loan units (must return router + original power adapter upon termination to avoid replacement fees).',
    },
    'article-relocation-clause': {
      tag: 'Renter Guide',
      title: 'Broadband Relocation Fees & "No Coverage at New Address" Waiver Clauses for HK Renters',
      summary: 'Essential contract tips for tenants: choosing plans with 1 free relocation, 12-month short contracts, or unlimited address moves (3HK 5G), plus waiving penalties if your new home lacks coverage.',
    },
    'article-street-booth-vs-online': {
      tag: 'Booking Channels',
      title: 'Street Booths vs Official Website vs Comparison Platforms: Where Are the Best Broadband Deals?',
      summary: 'Why official websites list standard retail rates while comparison platforms aggregate estate-specific discounts, waived months, and supermarket vouchers with written records.',
    },
    'article-1000m-vs-2500m': {
      tag: 'Speed Test',
      title: '1000M vs 2000M vs 2500M Broadband: Real-World Speed Tests & 2.5G Hardware Requirements',
      summary: '1000M suits 1–3 person households; 2000M/2500M shines for 4+ users, PS5/PC downloads and NAS backups—provided you use Cat 6 cables and a 2.5G WAN Wi-Fi 7 router.',
    },
    'article-wifi6-vs-wifi7': {
      tag: 'Router Guide',
      title: 'Wi-Fi 6 vs Wi-Fi 7 Routers in Hong Kong High-Density Estates: Is Upgrading Worth It?',
      summary: 'Wi-Fi 7 Multi-Link Operation (MLO) cuts latency and overcomes heavy neighbour Wi-Fi interference in HK estates, benefiting even 1000M broadband users.',
    },
    'article-dual-1000m-vs-2000m': {
      tag: 'Dual-Line Tech',
      title: '2×1000M Dual-Line Broadband vs Single-Line 2000M/2500M: Which Is Better for Gaming & WFH?',
      summary: '2×1000M outputs two independent 1Gbps ports with separate IPs to physically isolate gaming/WFH from family streaming, whereas single-line 2500M delivers up to 2.5Gbps to one device.',
    },
    'article-mesh-wall-fix': {
      tag: 'Wi-Fi Coverage',
      title: 'Weak Wi-Fi Signal in Bedrooms? Solving HK Concrete Load-Bearing Walls with Mesh Wi-Fi',
      summary: 'Reinforced concrete walls in HK flats block over 70% of 5GHz signals. Learn optimal 2-node Mesh Wi-Fi placement and wired backhaul tips for full-bar bedroom coverage.',
    },
    'article-public-housing-transfer': {
      tag: 'Public Housing',
      title: 'Public Housing Broadband Account Transfer vs Re-Applying: Which Saves More Money?',
      summary: 'If your public housing contract has under 2 months left, terminating and registering under another household member unlocks $68–$75/mo new-customer rates instead of paying transfer fees.',
    },
    'article-new-estate-guide': {
      tag: 'New Intake',
      title: 'New Estate Handover & Renovation Cabling Guide: Hiding Fibre & Cat 6 Wires',
      summary: 'Plan your utility box sockets and concealed Cat 6 wall ports during renovation so every room gets full-speed wired internet without exposed surface cables.',
    },
    'article-village-fiber-guide': {
      tag: 'Village Fibre',
      title: 'Village House Fibre Coverage & Cabling Guide 2026: DP Box Distance, Underground Ducts & Wayleave',
      summary: 'Why having fibre in your village doesn\'t guarantee coverage at your house: 50m/100m DP Box distance thresholds, blocked underground ducts, private road wayleave, and 5G alternatives.',
    },
    'article-5g-broadband-review': {
      tag: '5G Review',
      title: '5G Home Broadband In-Depth Review 2026: Real Speeds, FUP Limits & 7-Day Trial Tips',
      summary: 'Real-world indoor speed tests (150–500Mbps), comparing 300GB/500GB vs true unlimited plans, and how to test peak-hour window reception during your 7-day trial.',
    },
    'article-entertainment-bundles': {
      tag: 'OTT Bundles',
      title: 'Broadband + Disney+, Netflix, HBO Max & myTV SUPER Bundles 2026: Which Plan Saves Most?',
      summary: 'Compare HKBN\'s 5 entertainment bundles (starting from avg $118/mo with Wi-Fi 7, myTV SUPER & Disney+/Netflix/HBO Max/KKBOX/WeTV) and Netvigator Disney+ plans.',
    },
    'article-business-broadband-guide': {
      tag: 'Business Guide',
      title: '2026 Hong Kong Business Broadband Guide: Offices, Retail POS, Fixed IP & SLA Dedicated Lines',
      summary: 'Why commercial addresses require business broadband, how Fixed IP supports VPN/CCTV/whitelisting, bandwidth sizing by staff count, and BR/Work Permit installation steps.',
    },
  };

  window.txGuideCat = function (cat) {
    if (!window.isEn()) return cat;
    return GUIDE_CAT_EN[cat] || cat;
  };

  window.txGuideArt = function (a) {
    if (!window.isEn()) return a;
    const en = GUIDE_ART_EN[a.slug];
    return Object.assign({}, a, {
      category: window.txGuideCat(a.category),
      tag: en ? en.tag : window.txFreeText(a.tag),
      title: en ? en.title : a.title,
      summary: en ? en.summary : a.summary,
      date: a.date.replace(/(\d+)年(\d+)月(\d+)日/, '$1-$2-$3'),
      readTime: a.readTime.replace(/約\s*(\d+)\s*分鐘閱讀/, '~$1 min read'),
    });
  };

  // --- Lookup English Estate Name from window.HK_ESTATES ---
  const POPULAR_ESTATE_EN = {
    '沙田第一城': 'City One Shatin',
    '黃埔花園': 'Whampoa Garden',
    '日出康城': 'LOHAS Park',
    '美孚新邨': 'Mei Foo Sun Chuen',
    '太古城': 'Taikoo Shing',
    '裕興苑': 'Yu Hing Court',
    '雋東邨': 'Chun Tung Estate',
    '啟盈苑': 'Kai Ying Court',
    '啟德世運道簡約公屋': 'Kai Tak Olympic Ave LPH',
    '錦柏苑': 'Kam Pak Court',
    '宏緻苑': 'Wang Chi Court',
    '盛緻苑': 'Shing Chi Court',
    '滿田邨': 'Mun Tin Estate',
    '鴻鵠台': 'Hung Kuk Terrace',
    '古雋邨': 'Kwu Chun Estate',
    '鳳凰嶺邨': 'Fung Wong Leng Estate',
    '馬鞍山恆光街簡約公屋': 'Ma On Shan Hang Kwong St LPH',
    '駱啟都會（樂啟樓／樂真樓／樂啟軒）': 'Lok Kai Metropolis',
    '長沙灣麗玥苑': 'Lai Yuet Court',
  };

  window.txEstateLabel = function (zh) {
    if (!window.isEn()) return zh;
    if (POPULAR_ESTATE_EN[zh]) return POPULAR_ESTATE_EN[zh];
    if (Array.isArray(window.HK_ESTATES)) {
      const hit = window.HK_ESTATES.find((e) => e.name === zh && e.en);
      if (hit) return hit.en;
    }
    return zh;
  };
})();

}

/* 全站共用渲染引擎（支援 中 / EN 雙語切換） */
const NAV = [
  { href: 'index.html', label: '首頁', labelEn: 'Home' },
  { href: 'plans.html', label: '家居寬頻', labelEn: 'Home Broadband' },
  { href: '5g-village.html', label: '村屋寬頻', labelEn: 'Village Fibre' },
  { href: '5g-home.html', label: '5G家居寬頻', labelEn: '5G Home' },
  { href: 'business.html', label: '商業寬頻', labelEn: 'Business' },
  { href: 'guides.html', label: '攻略文章', labelEn: 'Guides' },
  { href: 'mobile.html', label: '手機PLAN', labelEn: 'Mobile Plans' },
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

function logoFullHtml() {
  const sub = isEn() ? 'HK Broadband Price Comparison' : '香港至抵寬頻報價網';
  return `<span class="logo-full">
    ${LOGO_ICON}
    <span class="logo-txt">
      <span class="logo-name"><b>Broadband</b><span class="g">PriceRite</span></span>
      <span class="logo-sub">${sub}</span>
    </span>
  </span>`;
}

function header(current) {
  const subSm = isEn() ? 'HK Broadband Quotes' : '香港至抵寬頻報價網';
  const waBtnText = isEn() ? 'WhatsApp Us' : 'WhatsApp 聯絡';
  const waDefaultMsg = isEn()
    ? 'Hi, I would like to enquire about the latest Hong Kong broadband plans and coverage.'
    : '你好，我想查詢最新寬頻優惠及屋苑覆蓋。';
  return `<header><div class="container hdr">
    <a class="logo" href="${withLangUrl('index.html')}" aria-label="${site.name} ${t('首頁', 'Home')}">
      <span class="logo-desktop">${logoFullHtml()}</span>
      <span class="logo-mobile">${LOGO_ICON}<span class="logo-txt"><span class="logo-name-sm"><b>Broadband</b><span class="g">PriceRite</span></span><span class="logo-sub-sm">${subSm}</span></span></span>
    </a>
    <nav class="main" id="nav">
      ${NAV.map((n) => `<a href="${withLangUrl(n.href)}" class="${n.href === current ? 'on' : ''}">${isEn() ? n.labelEn : n.label}</a>`).join('')}
      ${waLink(waBtnText, 'btn-wa', waDefaultMsg)}
      <div class="mob-nav-lang">${isEn() ? 'Language:' : '語言切換：'}${typeof langSwitchHtml === 'function' ? langSwitchHtml() : ''}</div>
    </nav>
    ${typeof langSwitchHtml === 'function' ? langSwitchHtml() : ''}
    <button class="burger" aria-label="${t('選單', 'Menu')}" onclick="document.getElementById('nav').classList.toggle('open')">☰</button>
  </div></header>`;
}

/* ---------- 頁尾資訊彈窗／展開區：BBPR 是甚麼、免責聲明、私隱條例（支援 中 / EN） ---------- */
const LEGAL_DOCS = {
  about: {
    titleZh: 'BBPR 是甚麼（BroadbandPriceRite 平台簡介）',
    titleEn: 'What Is BBPR? (About BroadbandPriceRite)',
    bodyZh: `<p><b>BroadbandPriceRite（簡稱 BBPR）</b>係香港家居寬頻、村屋／5G 寬頻、商業寬頻及 5G 手機上台月費格價參考平台，方便用戶喺同一頁對比各大電訊商（HGC 環電、香港寬頻 HKBN、網上行 Netvigator、有線寬頻 i-CABLE、中國移動香港 CMHK、3HK 等）嘅參考月費、合約期、安裝費安排及路由器／娛樂組合禮遇。</p>
    <p>本網站為獨立格價平台，並非電訊商官方網站，亦不直接簽發電訊合約；所有查詢均由本網站已認證直屬銷售代表一對一協助核實覆蓋及跟進申請。</p>`,
    bodyEn: `<p><b>BroadbandPriceRite (BBPR)</b> is a Hong Kong comparison reference platform for home fibre, village/5G broadband, business broadband, and 5G mobile plans — helping users compare reference monthly fees, contract terms, installation arrangements, and router or entertainment perks across HGC, HKBN, Netvigator, i-CABLE, CMHK, 3HK, and other providers.</p>
    <p>BBPR operates as an independent comparison platform rather than an official carrier storefront; our verified direct sales representatives assist with coverage verification and application follow-up.</p>`,
  },
  disclaimer: {
    titleZh: '免責聲明（Disclaimer）',
    titleEn: 'Disclaimer',
    bodyZh: `<p>本網站所刊登之所有月費、平均月費、贈品、現金券、路由器配置及覆蓋資訊均僅供一般參考，實際適用計劃、網速覆蓋、安裝工程安排及最終條款須以電訊供應商系統按具體安裝地址核實及正式合約為準。</p>
    <p>部分地址或座數可能暫未有特定供應商光纖覆蓋，路由器是否附送或需於完約後歸還亦視乎個別計劃及地址而定。BBPR 及其直屬銷售代表不會就第三方網絡波動、供應商優惠臨時調整或非因本平台故意疏忽引致之損失承擔法律責任。</p>`,
    bodyEn: `<p>All monthly rates, average prices, promotional gifts, vouchers, router inclusions, and coverage details displayed on this site are for general reference only. Actual plan eligibility, network coverage, installation feasibility, and final terms are subject to carrier system verification by address and the official service agreement.</p>
    <p>Certain blocks, units, or village addresses may lack fibre coverage from specific providers, and router gifting vs. return rules vary by plan and address. BBPR and its direct sales representatives are not liable for carrier network fluctuations, mid-term promotional changes, or indirect losses.</p>`,
  },
  privacy: {
    titleZh: '私隱條例（Privacy Policy）',
    titleEn: 'Privacy Policy',
    bodyZh: `<p>本網站尊重並依循香港《個人資料（私隱）條例》（第 486 章）處理用戶資料。當你透過 WhatsApp 或「30 秒留電話免費覆蓋查詢」提交聯絡電話、稱呼及查詢地址時，有關資料只會用作核實寬頻／5G／手機覆蓋、提供報價及跟進你所查詢之服務申請。</p>
    <p>未經你同意，我哋唔會將你嘅個人資料出售予無關第三方；如欲查閱、更正或要求刪除你曾提交嘅查詢資料，請透過頁尾電郵或 WhatsApp 與我哋聯絡。</p>`,
    bodyEn: `<p>We handle personal data in accordance with Hong Kong's Personal Data (Privacy) Ordinance (Cap. 486). When you submit your phone number, name, or address via WhatsApp or the 30-second coverage check form, such details are used solely to verify coverage, provide quotes, and follow up on your requested enquiry.</p>
    <p>We do not sell your personal data to unrelated third parties without your consent. To request access, correction, or deletion of your enquiry records, please contact us via the email or WhatsApp channel listed in the footer.</p>`,
  },
};

function openLegalDoc(key) {
  const doc = LEGAL_DOCS[key];
  if (!doc) return;
  const en = isEn();
  let modal = document.getElementById('bbprLegalModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'bbprLegalModal';
    modal.className = 'bbpr-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLegalDoc();
    });
    document.body.appendChild(modal);
  }
  modal.innerHTML = `<div class="bbpr-modal-card">
    <div class="bbpr-modal-head">
      <h3>${escHtml(en ? doc.titleEn : doc.titleZh)}</h3>
      <button type="button" class="bbpr-modal-close" aria-label="${en ? 'Close' : '關閉'}" onclick="closeLegalDoc()">✕</button>
    </div>
    <div class="bbpr-modal-body">${en ? doc.bodyEn : doc.bodyZh}</div>
    <div class="bbpr-modal-tabs">
      <button type="button" class="${key === 'about' ? 'on' : ''}" onclick="openLegalDoc('about')">${en ? 'What Is BBPR' : 'BBPR是甚麼'}</button>
      <button type="button" class="${key === 'disclaimer' ? 'on' : ''}" onclick="openLegalDoc('disclaimer')">${en ? 'Disclaimer' : '免責聲明'}</button>
      <button type="button" class="${key === 'privacy' ? 'on' : ''}" onclick="openLegalDoc('privacy')">${en ? 'Privacy Policy' : '私隱條例'}</button>
    </div>
  </div>`;
  modal.classList.add('open');
}

function closeLegalDoc() {
  const modal = document.getElementById('bbprLegalModal');
  if (modal) modal.classList.remove('open');
}

const footer = () => {
  const en = isEn();
  const updatedStr = en ? 'Dec 2026' : site.updatedAt;
  return `<footer><div class="container"><div class="ft">
    <div class="ft-col" style="max-width:290px">
      <div class="footer-logo" style="margin-bottom:14px">${logoFullHtml()}</div>
      <p style="margin:0 0 12px;line-height:1.65">${en
        ? 'Hong Kong broadband & mobile plan comparison platform. Compare home fibre, village 5G, business broadband and mobile plans in one place.'
        : '香港寬頻及手機月費報價比較平台。整合全港家居光纖、村屋 5G、商業寬頻及手機上台計劃。'}</p>
      <a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">WhatsApp：${site.phone}</a>
      <a href="mailto:${site.email}">${site.email}</a>
    </div>
    <div class="ft-col"><h4>${en ? 'Categories' : '服務分類'}</h4>${NAV.map((n) => `<a href="${withLangUrl(n.href)}">${en ? n.labelEn : n.label}</a>`).join('')}<a href="${withLangUrl('new-estates.html')}">${en ? 'New Intake Broadband Deals' : '新建屋苑入伙優惠'}</a></div>
    <div class="ft-col"><h4>${en ? 'Providers' : '電訊公司專頁'}</h4>
      <a href="${withLangUrl('hgc.html')}">${en ? 'HGC Broadband' : 'HGC 環電寬頻'}</a>
      <a href="${withLangUrl('hkbn.html')}">${en ? 'HKBN Broadband' : '香港寬頻 HKBN'}</a>
      <a href="${withLangUrl('netvigator.html')}">${en ? 'Netvigator (HKT)' : '網上行 Netvigator'}</a>
      <a href="${withLangUrl('icable.html')}">${en ? 'i-CABLE Broadband' : '有線寬頻 i-CABLE'}</a>
      <a href="${withLangUrl('cmhk.html')}">${en ? 'CMHK Broadband' : '中國移動香港 CMHK'}</a>
      <a href="${withLangUrl('5g-village.html')}">${en ? '3HK 5G Broadband' : '3HK 5G 寬頻'}</a>
      <a href="${withLangUrl('plans.html')}">${en ? 'All Home Fibre Plans' : '全部家居計劃篩選'}</a>
    </div>
    <div class="ft-col"><h4>${en ? 'About & Terms' : '關於與條款'}</h4>
      <a href="#about-bbpr" onclick="event.preventDefault();openLegalDoc('about')">${en ? 'What Is BBPR' : 'BBPR是甚麼'}</a>
      <a href="#disclaimer" onclick="event.preventDefault();openLegalDoc('disclaimer')">${en ? 'Disclaimer' : '免責聲明'}</a>
      <a href="#privacy" onclick="event.preventDefault();openLegalDoc('privacy')">${en ? 'Privacy Policy' : '私隱條例'}</a>
      <a href="${withLangUrl('/estates/')}">${en ? 'HK Estate & Address Directory' : '全港地址及屋苑寬頻查詢'}</a>
      <span>${en ? 'Subject to carrier terms & address check' : '優惠以供應商最終條款及地址核實為準'}</span>
    </div>
  </div>
  <div class="footer-verified-bar">${SHIELD_CHECK_SVG}<span>${en
    ? '<b>Service Guarantee:</b> All sales representatives on this website are direct employees and officially verified to check coverage, compare quotes and arrange installation.'
    : '<b>服務保證：</b>本網站所有銷售代表均為直屬員工及已認證，專責為客戶核實覆蓋、比較報價及安排官方安裝。'}</span></div>
  <div class="copy">${en
    ? `© ${new Date().getFullYear()} ${site.name} (${site.domain}). All rights reserved.<br>Independent price comparison platform with no affiliation to any telecom carrier. All trademarks belong to their respective owners. Updated ${updatedStr}.`
    : `© ${new Date().getFullYear()} ${site.name}（${site.domain}）．版權所有。<br>本網站為獨立格價平台，與頁內任何電訊供應商均無隸屬關係。所有商標屬其各自持有人所有。資料更新至 ${updatedStr}。`}</div>
  </div></footer>`;
};


const MARQUEE_LOGOS = [
  { src: 'logo-hkbn.png', alt: '香港寬頻 HKBN', href: 'hkbn.html' },
  { src: 'logo-netvigator.png', alt: '網上行 Netvigator', href: 'netvigator.html' },
  { src: 'logo-hgc.png', alt: 'HGC 環電寬頻', href: 'hgc.html' },
  { src: 'logo-icable.png', alt: '有線寬頻 i-CABLE', href: 'icable.html' },
  { src: 'logo-3hk.png', alt: '3HK 5G 家居寬頻', href: '5g-village.html' },
  { src: 'logo-smartone.png', alt: 'SmarTone', href: 'mobile.html' },
  { src: 'logo-csl.png', alt: 'csl.', href: 'mobile.html' },
  { src: 'logo-cmhk.png', alt: '中國移動香港 CMHK', href: 'cmhk.html' },
];

function logoMarquee() {
  const items = MARQUEE_LOGOS.map((l) =>
    `<a class="marquee-item" href="${withLangUrl(l.href)}" title="${escHtml(l.alt)}"><img src="${l.src}" alt="${escHtml(l.alt)}" loading="eager"></a>`
  ).join('');
  const half = items.repeat(4);
  return `<div class="logo-marquee" aria-label="${t('涵蓋香港主要電訊供應商', 'Major Hong Kong Telecom Providers')}"><div class="marquee-track">${half}${half}</div></div>`;
}



/* ---------- 美化設計：官方認證直屬銷售代表信任徽章 ---------- */
const SHIELD_CHECK_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.8 8 11.3 4.6-1.5 8-6.2 8-11.3V5.5L12 2z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M8.5 12.2l2.4 2.4 4.8-5.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function verifiedStaffBadge(variant = 'light', companyName = '') {
  const en = isEn();
  const coEn = companyName ? txProvider(companyName) : '';
  const scopeText = en
    ? (coEn
        ? `Our sales representatives handling ${escHtml(coEn)} enquiries are direct employees and officially verified — never third-party brokers.`
        : 'All sales representatives on this website are direct employees and officially verified for 1-on-1 coverage checks & installation.')
    : (companyName
        ? `本網站負責「${escHtml(companyName)}」查詢之銷售代表均為直屬員工並已通過官方認證。`
        : '本網站所有銷售代表均為直屬員工並已通過官方認證，一對一免費核實覆蓋及安排安裝。');

  if (variant === 'hero') {
    return `<div class="verified-seal verified-seal-hero" role="note" aria-label="${en ? 'Verified Direct Staff Guarantee' : '直屬認證銷售代表保證'}">
      <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
      <span class="vs-tag">${en ? 'Verified Direct Staff' : '已認證直屬員工'}</span>
      <span class="vs-text">${scopeText}</span>
    </div>`;
  }

  if (variant === 'side') {
    return `<div class="verified-seal verified-seal-side" role="note">
      <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
      <span class="vs-text"><b>${en ? 'Direct Verified Team:' : '直屬認證團隊：'}</b>${scopeText}</span>
    </div>`;
  }

  return `<div class="verified-seal verified-seal-light" role="note" aria-label="${en ? 'Verified Direct Staff Guarantee' : '直屬認證銷售代表保證'}">
    <span class="vs-icon">${SHIELD_CHECK_SVG}</span>
    <span class="vs-tag">${en ? 'Officially Verified · Direct Staff' : '官方認證・直屬員工'}</span>
    <span class="vs-text">${scopeText}</span>
  </div>`;
}


/* ---------- 專頁頂部 Hero 區專屬 WhatsApp 查詢按鈕（放於認證徽章下方） ---------- */
function heroWaCta(zhLabel, enLabel, zhMsg, enMsg) {
  const en = isEn();
  const label = en ? (enLabel || 'WhatsApp Verified Sales Rep for Instant Quote') : (zhLabel || 'WhatsApp 已認證銷售代表即時報價');
  const msg = en
    ? (enMsg || 'Hi, I would like to enquire about the latest plans and coverage.')
    : (zhMsg || '你好，我想向已認證銷售代表查詢最新計劃及覆蓋。');
  return `<div class="hero-wa-row">
    <a class="btn-wa hero-wa-btn" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${WA_SVG} <span>${escHtml(label)}</span></a>
  </div>`;
}

/* ---------- 優惠倒數／本月更新日期信任標籤 ---------- */
function promoTrustBanner(customLabel = '') {
  const en = isEn();
  const now = new Date();
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ym = en ? `${monthsEn[now.getMonth()]} ${now.getFullYear()} Latest` : `${now.getFullYear()}年${now.getMonth() + 1}月最新`;
  const labelText = customLabel
    ? (en ? txFreeText(customLabel) : customLabel)
    : (en ? 'Telecom Street-Booth / Direct Reference Offers (Subject to address check)' : '電訊商街站／專線參考優惠（實際以按地址核實為準）');

  return `<div class="trust-bar" role="region" aria-label="${en ? 'Latest Offer Updates & Countdown' : '最新優惠更新與倒數'}">
    <div class="trust-left">
      <span class="trust-dot" aria-hidden="true"></span>
      <span><b>${ym}</b>${escHtml(labelText)}</span>
    </div>
    <div class="trust-right">
      <span>${en ? 'Monthly Promo Ends In:' : '本月限時優惠倒數：'}</span>
      <b class="js-promo-countdown" aria-live="off">${en ? 'Loading…' : '計算中…'}</b>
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
    const text = isEn() ? `${days}d ${hrs}h ${mins}m ${secs}s` : `${days} 日 ${hrs} 時 ${mins} 分 ${secs} 秒`;
    els.forEach((el) => { el.textContent = text; });
  };
  tick();
  if (!window.__promoTimerStarted) {
    window.__promoTimerStarted = true;
    setInterval(tick, 1000);
  }
}

/* ---------- 30 秒留電話免費覆蓋查詢小表單（WhatsApp ＋ 表單雙軌收客） ---------- */
function quickCallbackForm(defaultProvider = '家居寬頻', prefillAddr = '') {
  const en = isEn();
  const params = new URLSearchParams(window.location.search);
  const addrVal = prefillAddr || (params.get('addr') || '').trim();
  const uid = 'cb_' + Math.random().toString(36).slice(2, 7);
  return `<div class="cb-card" id="callbackBox">
    <div class="cb-head">
      <div>
        <span class="cb-badge">${en ? 'Free Coverage Check · No Hard Sell' : '免費核實・不硬銷'}</span>
        <h3>${en ? 'Free Coverage & Quote Check' : '免費覆蓋查詢'}</h3>
        <p>${en ? 'Leave your estate/address and phone number — our verified staff will check coverage and email/reply with offers.' : '留低屋苑／地址同聯絡電話，專員會為你免費核實覆蓋及最新報價。'}</p>
      </div>
    </div>
    <form class="cb-form" id="${uid}" onsubmit="return handleCallbackSubmit(event, '${uid}')" data-source="${escHtml(defaultProvider)}">
      <div class="cb-grid cb-grid-simple">
        <div class="cb-field">
          <label for="${uid}_addr">${en ? 'Estate / Address' : '輸入地址／屋苑'}</label>
          <input id="${uid}_addr" name="address" type="text" value="${escHtml(addrVal)}" placeholder="${en ? 'e.g. Taikoo Shing / Yuen Long Village' : '例如：太古城／元朗村屋'}">
        </div>
        <div class="cb-field">
          <label for="${uid}_phone">${en ? 'HK Phone / WhatsApp *' : '聯絡電話 *'}</label>
          <input id="${uid}_phone" name="phone" type="tel" inputmode="numeric" maxlength="12" required placeholder="${en ? 'Enter 8-digit HK number' : '輸入 8 位香港電話號碼'}">
        </div>
      </div>
      <div class="cb-actions">
        <button type="submit" class="cb-submit">${en ? 'Submit Free Check →' : '免費查覆蓋及報價 →'}</button>
        <span class="cb-privacy">${en ? '🔒 Used strictly for coverage & quote checks. No third-party marketing.' : '🔒 資料僅供覆蓋及報價查詢，絕不作第三方推銷'}</span>
      </div>
      <div class="cb-msg" id="${uid}_msg" role="status" aria-live="polite"></div>
    </form>
  </div>`;
}

async function handleCallbackSubmit(ev, uid) {
  ev.preventDefault();
  const en = isEn();
  const form = document.getElementById(uid);
  const msgEl = document.getElementById(`${uid}_msg`);
  if (!form || !msgEl) return false;

  const sourcePage = (form.dataset.source || document.title || '').trim();
  const addr = (form.address.value || '').trim();
  const rawPhone = (form.phone.value || '').replace(/\s+/g, '');

  if (!/^[456789]\d{7}$/.test(rawPhone)) {
    msgEl.className = 'cb-msg show err';
    msgEl.innerHTML = en
      ? '⚠️ Please enter a valid 8-digit Hong Kong phone number.'
      : '⚠️ 請輸入正確嘅 8 位香港手機或固網電話號碼。';
    form.phone.focus();
    return false;
  }

  try {
    const saved = JSON.parse(localStorage.getItem('bpr_leads') || '[]');
    saved.unshift({ source: sourcePage, addr, phone: rawPhone, at: new Date().toISOString() });
    localStorage.setItem('bpr_leads', JSON.stringify(saved.slice(0, 30)));
  } catch (e) {}

  if (site.formEndpoint) {
    try {
      const resp = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `[BroadbandPriceRite] 免費覆蓋查詢 (${sourcePage})`,
          source: sourcePage,
          address: addr || '未填寫',
          phone: rawPhone,
          page_url: window.location.href,
        }),
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      msgEl.className = 'cb-msg show ok';
      msgEl.innerHTML = en
        ? '✅ Enquiry received! We will verify coverage and get back to you shortly.'
        : '✅ 已收到你嘅查詢！我們會盡快核實覆蓋並回覆最新報價。';
      form.reset();
      return false;
    } catch (err) {
      // Fallback notice if endpoint fails
    }
  }

  const mailLines = en
    ? ['[BroadbandPriceRite Free Coverage Check]', `Page: ${sourcePage}`, `Address: ${addr || 'Not specified'}`, `Phone: ${rawPhone}`]
    : ['【BroadbandPriceRite 免費覆蓋查詢】', `來源頁面：${sourcePage}`, `屋苑／地址：${addr || '未填寫'}`, `聯絡電話：${rawPhone}`];
  const waFallback = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mailLines.join('\n'))}`;
  msgEl.className = 'cb-msg show ok';
  msgEl.innerHTML = en
    ? `✅ Saved! Email endpoint is pending setup. <a href="${waFallback}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700">Tap here to send via WhatsApp →</a>`
    : `✅ 已記錄！待設定公司電郵後即可自動發送電郵。<a href="${waFallback}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700">暫時可按此以 WhatsApp 傳送 →</a>`;
  return false;
}

/* ---------- 手機版底部固定導航欄（4 格快捷欄） ---------- */
function mobileBottomNav(current) {
  const en = isEn();
  const tabs = [
    {
      href: 'plans.html',
      label: en ? 'Home' : '寬頻plan',
      match: ['plans.html', 'hgc.html', 'hkbn.html', 'netvigator.html', 'icable.html'],
      icon: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1.2" fill="currentColor"/></svg>`
    },
    {
      href: '5g-village.html',
      label: en ? 'Village' : '村屋寬頻',
      match: ['5g-village.html'],
      icon: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`
    },
    {
      href: '5g-home.html',
      label: en ? '5G Wi-Fi' : '5G寬頻',
      match: ['5g-home.html'],
      icon: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`
    },
    {
      href: 'mobile.html',
      label: en ? 'Mobile' : '手機plan',
      match: ['mobile.html'],
      icon: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/></svg>`
    },
  ];
  const waMsg = en
    ? 'Hi, I would like to enquire about the latest Hong Kong broadband plans and coverage.'
    : '你好，我想查詢最新寬頻優惠及屋苑覆蓋。';

  return `<nav class="mob-bnav" aria-label="${en ? 'Mobile Quick Navigation' : '手機版快捷導航'}">
    ${tabs.map((t) => {
      const isOn = t.match.includes(current) ? 'on' : '';
      return `<a class="mob-bnav-item ${isOn}" href="${withLangUrl(t.href)}">${t.icon}<span>${t.label}</span></a>`;
    }).join('')}
    <a class="mob-bnav-item wa" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">${WA_SVG}<span>${en ? 'WhatsApp Quote' : 'WhatsApp報價'}</span></a>
  </nav>`;
}

const section = ({ id, alt, className, eyebrow, title, desc, children }) =>
  `<section id="${id || ''}" class="${[alt ? 'alt' : '', className || ''].filter(Boolean).join(' ')}"><div class="container">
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

const cta = (o = {}) => {
  const en = isEn();
  const waMsg = en
    ? 'Hi, I would like to check broadband coverage and latest offers for my address.'
    : '你好，我想查詢我屋苑／地址嘅最新寬頻覆蓋同報價。';
  return `<div class="cta"><div class="container">
    <h2>${o.title || (en ? 'Looking for Better Broadband Rates at Your Building?' : '想知你屋苑或公司有冇更平嘅報價？')}</h2>
    <p>${o.desc || (en ? 'Share your address or requirements — our verified direct sales representatives check coverage and offers free of charge, with zero hard selling.' : '提供地址或使用需求，本網站已認證直屬銷售代表免費幫你核實覆蓋同最新優惠，不硬銷、啱先決定。')}</p>
    ${waLink(en ? 'WhatsApp Verified Sales Rep' : 'WhatsApp 聯絡已認證銷售代表', 'btn-wa', waMsg)}
    <div class="cta-verified-note">${SHIELD_CHECK_SVG}<span>${en ? 'All sales representatives on this site are direct employees & officially verified' : '本網站所有銷售代表均為直屬員工及已認證，安心查詢及安排安裝'}</span></div>
  </div></div>`;
};

const faq = (items) => `<div>${items.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>`;

/* ---------- 空狀態卡片 ---------- */
function emptyPlanBox(label) {
  const en = isEn();
  const disp = en ? txProvider(label) : label;
  return `<div class="empty-plan">
    <h3>${escHtml(disp)}${en ? ' — Updating Latest Offers' : '最新報價整理中'}</h3>
    <p>${en
      ? 'We are updating the latest monthly fees and rebate details. Message our verified specialist on WhatsApp for instant address coverage and quotes.'
      : '我哋正更新最新月費及回贈詳情。你可以直接 WhatsApp 聯絡專員，即時免費核實你嘅地址覆蓋同最新報價。'}</p>
    ${waLink(
      en ? `WhatsApp for ${disp} Quotes` : `WhatsApp 查詢${label}最新報價`,
      'btn-wa',
      en ? `Hi, I would like to enquire about the latest ${disp} plans and offers.` : `你好，我想查詢「${label}」最新計劃同報價。`
    )}
  </div>`;
}

/* ---------- 響應式計劃卡片（支援平均月費放大＋原價縮細＋雙語自動翻譯） ---------- */
/* ---------- 點擊計劃卡片進入計劃詳情頁（不影響內部連結／按鈕） ---------- */
function handlePlanCardClick(ev, cardEl) {
  if (!cardEl || !cardEl.dataset || !cardEl.dataset.detailHref) return;
  if (ev.target && ev.target.closest('a, button')) return;
  window.location.href = cardEl.dataset.detailHref;
}

function renderPlanCard(rawR, opts = {}) {
  const en = isEn();
  const r = en ? txPlan(rawR) : rawR;
  const brand = getBrand(rawR.provider);
  const spec4Label = opts.spec4Label || (en ? 'Router / Perks' : '路由器／禮遇');
  const spec4Val = r.router || r.ip || r.roam || '—';
  const titleText = r.title || `${r.speed || r.data || ''} ${r.type || ''}`.trim();

  let priceBoxHtml = '';
  if (r.avgPrice !== null && r.avgPrice !== undefined) {
    priceBoxHtml = `
      <div class="pc-price pc-price-avg"><em class="avg-tag">${en ? 'Avg' : '平均'}</em>HK$${r.avgPrice}<span>${en ? '/mo' : '／月'}</span></div>
      <div class="pc-orig">${escHtml(r.origLabel || (en ? `Orig. HK$${r.price}/mo` : `原價 HK$${r.price}／月`))}</div>
    `;
  } else if (r.price !== null && r.price !== undefined) {
    priceBoxHtml = `
      <div class="pc-price">HK$${r.price}<span>${en ? '/mo' : '／月'}</span></div>
      <small>${en ? 'Reference fee · Subject to address check' : '參考月費・按地址核實'}</small>
    `;
  } else {
    priceBoxHtml = `
      <div class="pc-price tbd">${en ? 'WhatsApp for Quote' : 'WhatsApp 查詢報價'}</div>
      <small>${en ? 'Latest rate confirmed by address' : '按實際地址提供最新優惠'}</small>
    `;
  }

  const priceTextForWa = r.avgPrice
    ? (en ? `Avg $${r.avgPrice}/mo (Orig. $${r.price}/mo)` : `平均 $${r.avgPrice}/月（原價 $${r.price}/月）`)
    : (r.price ? (en ? `$${r.price}/mo` : `$${r.price}/月`) : (en ? 'Enquire latest quote' : '查詢最新報價'));
  const waMsg = en
    ? `Hi, I would like to enquire about this plan:\nProvider: ${r.provider || ''}\nPlan: ${titleText}\nSpeed: ${r.speed || r.data || ''}\nMonthly Fee: ${priceTextForWa} (${r.contract || ''})`
    : `你好，我想查詢此計劃報價：\n公司：${rawR.provider || ''}\n計劃：${rawR.title || titleText}\n速度：${rawR.speed || rawR.data || ''}\n月費：${priceTextForWa}（${rawR.contract || ''}）`;

  const detailHref = opts.detailHref || '';
  const cardClickableClass = detailHref ? ' plan-card-link' : '';
  const cardDataAttr = detailHref ? ` data-detail-href="${escHtml(withLangUrl(detailHref))}" onclick="handlePlanCardClick(event, this)"` : '';
  const noteHtml = (!opts.hideNote && r.note)
    ? `<div class="pc-note"><b>${en ? 'Offer / Notes' : '優惠／備註'}</b><p>${escHtml(r.note)}</p></div>`
    : '';
  const detailBtnHtml = detailHref
    ? `<a class="pc-detail-btn" href="${escHtml(withLangUrl(detailHref))}">${en ? 'Plan Details →' : '查看計劃詳情 →'}</a>`
    : '';

  return `<article class="plan-card${cardClickableClass}"${cardDataAttr}>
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
        <div class="pc-spec"><span>${en ? 'Speed / Data' : '速度／數據'}</span><b>${escHtml(r.speed || r.data || '—')}</b></div>
        <div class="pc-spec"><span>${en ? 'Contract' : '合約期'}</span><b>${escHtml(r.contract || '—')}</b></div>
        <div class="pc-spec"><span>${en ? 'Install / Prepay' : '安裝／預繳'}</span><b>${escHtml(r.install || r.admin || '—')}</b></div>
        <div class="pc-spec"><span>${escHtml(spec4Label)}</span><b>${escHtml(spec4Val)}</b></div>
      </div>
      ${noteHtml}
      <div class="pc-cta-group">
        ${detailBtnHtml}
        <a class="pc-wa" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">${WA_SVG} ${en ? 'WhatsApp This Plan' : 'WhatsApp 查詢此計劃'}</a>
      </div>
    </div>
  </article>`;
}

function planCards(sel, opts) {
  const en = isEn();
  const rows = opts.rows || [];
  if (!rows.length) {
    return emptyPlanBox(opts.emptyLabel || (en ? 'Selected' : '相關'));
  }
  return `<div data-cards="${sel}">
    ${opts.filters && opts.filters.length ? `<div class="filters">${opts.filters.map((f) => `<select data-fk="${f.k}" aria-label="${f.label}"><option value="">${f.label}${en ? ': All' : '：全部'}</option>${f.options.map((o) => `<option value="${escHtml(o)}">${escHtml(en ? (f.k === 'provider' ? txProvider(o) : txVal(o)) : o)}</option>`).join('')}</select>`).join('')}</div>` : ''}
    <div class="plan-grid" data-body>
      ${rows.map((r) => renderPlanCard(r, opts)).join('')}
    </div>
    ${opts.note ? `<div class="note">${opts.note}</div>` : ''}
  </div>`;
}

function initPlanCards() {
  const en = isEn();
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
        : `<div class="empty-plan" style="grid-column:1/-1"><h3>${en ? 'No matching plans found' : '冇符合條件嘅計劃'}</h3><p>${en ? 'Try broadening your filter selections, or message our verified specialist on WhatsApp.' : '試下放寬上面嘅篩選條件，或者直接 WhatsApp 專員查詢。'}</p></div>`;
    };
    box.querySelectorAll('select[data-fk]').forEach((s) => s.addEventListener('change', read));
  });
}

/* ---------- 首頁左右撥動軌道箭咀控制 ---------- */
function slideCarousel(id, dir) {
  const track = document.getElementById(id);
  if (!track) return;
  const firstCard = track.firstElementChild;
  const step = firstCard ? (firstCard.getBoundingClientRect().width + 16) : 340;
  track.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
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

const SVC_EN_MAP = {
  home: {
    label: 'Home Broadband',
    desc: 'Fibre-to-the-home plans across HGC, HKBN, Netvigator & i-CABLE; coverage and monthly rates confirmed by address.',
  },
  '5g': {
    label: 'Village / 5G',
    desc: 'Includes 3HK 5G plug-and-play broadband (from $88/mo, no cabling) plus Netvigator, HKBN & HGC village fibre.',
  },
  business: {
    label: 'Business',
    desc: 'Compare HGC ($118+), HKBN Enterprise ($138+) & HKT Business Fibre ($238+) with Fixed IP, Wi-Fi 7 & SLA support.',
  },
  mobile: {
    label: 'Mobile Plans',
    desc: 'Compare 5G local and Greater Bay Area SIM-only & MNP number-porting monthly plans with admin fee waivers.',
  },
};

const searchBox = () => {
  const en = isEn();
  const first = serviceTypes[0];
  const firstDesc = en ? SVC_EN_MAP[first.id].desc : first.desc;
  const chipsList = ['沙田第一城', '黃埔花園', '日出康城', '美孚新邨', '太古城'];
  return `<div class="search-box">
    <div class="svc-grid" role="tablist" aria-label="${en ? 'Select Service Type' : '選擇服務類型'}">
      ${serviceTypes.map((s, idx) => `
        <button type="button" class="svc-btn ${idx === 0 ? 'active' : ''}" data-svc="${s.id}" onclick="selectService('${s.id}')">
          <span class="svc-ic">${TYPE_ICONS[s.icon] || ''}</span>
          <span>${en ? SVC_EN_MAP[s.id].label : s.label}</span>
        </button>
      `).join('')}
    </div>
    <div class="svc-desc" id="svcDesc">${firstDesc}</div>

    <label class="addr-label" for="estateInput">${en ? 'Estate or Street Address (Optional)' : '屋苑或地址（可選）'}</label>
    <div class="search-input-wrap">
      <span class="pin-ic" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/></svg>
      </span>
      <input id="estateInput" placeholder="${en ? 'Enter estate, building or street, e.g. Taikoo Shing / Discovery Bay' : '輸入屋苑名稱、大廈或街道，例如：太古城／沙田第一城'}" aria-label="${en ? 'Estate or Address' : '屋苑或地址'}" autocomplete="off">
      <div class="suggest-list" id="suggestList" role="listbox"></div>
    </div>



    <div class="search-actions">
      <button type="button" class="btn-plan" onclick="goToPlans()">${en ? 'View Plans →' : '睇計劃 →'}</button>
      <button type="button" class="btn-wa-action" onclick="contactWhatsApp()">${WA_SVG} ${en ? 'WhatsApp Us' : 'WhatsApp 聯絡'}</button>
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
  if (desc) desc.textContent = isEn() ? (SVC_EN_MAP[svc.id] ? SVC_EN_MAP[svc.id].desc : svc.desc) : svc.desc;
  const inp = document.getElementById('estateInput');
  if (inp) {
    const en = isEn();
    if (svc.id === 'village') {
      inp.placeholder = en ? 'Enter village name, house no. or street (e.g. Kam Tin / Sai Kung)' : '輸入村名、屋號或街名（例：元朗錦田／西貢村屋）';
    } else if (svc.id === 'wifi5g') {
      inp.placeholder = en ? 'Enter estate, street or building to check 5G signal' : '輸入屋苑、街道或唐樓名稱，免費測 5G 接收';
    } else if (svc.id === 'business') {
      inp.placeholder = en ? 'Enter commercial building, shop or industrial estate' : '輸入商廈、商舖或工廈名稱，例如：觀塘／銅鑼灣';
    } else if (svc.id === 'mobile') {
      inp.placeholder = en ? 'Optional: current carrier or monthly data usage' : '可選：輸入現用台或每月數據用量';
    } else {
      inp.placeholder = en ? 'Enter estate, building or street, e.g. Taikoo Shing / Discovery Bay' : '輸入屋苑名稱、大廈或街道，例如：太古城／沙田第一城';
    }
  }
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
  '恆光街', '駱啟都會', '樂啟樓', '樂真樓', '樂啟軒', '麗玥苑', '長沙灣麗玥苑',
  'yu hing court', 'chun tung estate', 'kai ying court', 'kam pak court',
  'wang chi court', 'shing chi court', 'mun tin estate', 'hung kuk', 'kwu chun',
  'fung wong leng', 'lok kai', 'lai yuet court', 'light public housing'
];

function isNewIntakeAddress(addr) {
  if (!addr) return false;
  const al = addr.toLowerCase();
  if (Array.isArray(window.HK_ESTATES)) {
    const exact = window.HK_ESTATES.find((e) => e.type === '新建屋苑' && (addr.includes(e.name) || (e.en && al.includes(e.en.toLowerCase()))));
    if (exact) return true;
  }
  return NEW_INTAKE_KEYWORDS.some((kw) => al.includes(kw.toLowerCase()));
}

function goToPlans() {
  const svc = serviceTypes.find((s) => s.id === activeServiceId) || serviceTypes[0];
  const addr = (document.getElementById('estateInput')?.value || '').trim();
  let target = svc.href || 'plans.html';
  if (svc.id === 'home') {
    target = isNewIntakeAddress(addr) ? 'new-estates.html' : 'plans.html';
  } else if (svc.id === 'village') {
    target = '5g-village.html';
  } else if (svc.id === 'wifi5g') {
    target = '5g-home.html';
  }
  const params = new URLSearchParams();
  if (addr) params.set('addr', addr);
  if (isEn()) params.set('lang', 'en');
  const qs = params.toString();
  window.location.href = qs ? `${target}?${qs}` : target;
}

function contactWhatsApp() {
  const en = isEn();
  const svc = serviceTypes.find((s) => s.id === activeServiceId) || serviceTypes[0];
  const raw = (document.getElementById('estateInput')?.value || '').trim().replace(/[&<>"']/g, '');
  const lines = en
    ? [
        `Hi, I would like to enquire about "${SVC_EN_MAP[svc.id].label}" plans.`,
        raw ? `Address / Estate: ${raw}` : '',
        'Could you share the latest rates and coverage?'
      ].filter(Boolean)
    : [
        `你好，我想查詢「${svc.label}」最新報價。`,
        raw ? `地址／屋苑：${raw}` : '',
        '請問有邊啲計劃同優惠？'
      ].filter(Boolean);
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
    const en = isEn();
    const q = input.value.trim();
    clearTimeout(timer);
    const hasCJK = /[\u4e00-\u9fff]/.test(q);
    if (!q || (!hasCJK && q.length < 2)) {
      list.classList.remove('show');
      list.innerHTML = '';
      return;
    }

    const ql = q.toLowerCase();
    const localMatches = Array.isArray(window.HK_ESTATES)
      ? window.HK_ESTATES.filter((e) =>
          e.name.toLowerCase().includes(ql) ||
          (e.en && e.en.toLowerCase().includes(ql)) ||
          e.subdistrict.toLowerCase().includes(ql)
        ).slice(0, 8).map((e) => ({
          main: en && e.en ? `${e.en} (${e.name})` : e.name,
          sub: en
            ? `${e.subdistrict} · ${txVal(e.type)}`
            : `${e.district} · ${e.subdistrict} · ${e.type}${e.en ? ' (' + e.en + ')' : ''}`,
          value: en && e.en ? e.en : e.name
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
      list.innerHTML = `<div class="suggest-msg">${en ? 'Searching Hong Kong addresses…' : '正在搜尋全港地址⋯'}</div>`;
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
          list.innerHTML = `<div class="suggest-msg">${en ? 'No matching address found — click "View Plans" or "WhatsApp Us" directly.' : '未搵到相符地址，你可以直接撳「睇計劃」或「WhatsApp 聯絡」。'}</div>`;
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
        list.innerHTML = `<div class="suggest-msg">${en ? 'Address lookup unavailable — click "View Plans" or "WhatsApp Us".' : '暫時未能連線地址庫，請直接撳「睇計劃」或「WhatsApp 聯絡」。'}</div>`;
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
  const en = isEn();
  const params = new URLSearchParams(window.location.search);
  const addr = (params.get('addr') || '').trim();
  if (!addr) return '';
  const dispSvc = en ? txProvider(serviceLabel) : serviceLabel;
  const msg = en
    ? `Hi, I would like to enquire about "${dispSvc}" plans.\nAddress / Estate: ${addr}`
    : `你好，我想查詢「${serviceLabel}」報價。\n地址／屋苑：${addr}`;
  return `<div class="addr-banner">
    <div>${en ? 'Selected Address:' : '你啱啱輸入嘅地址：'}<b>${escHtml(addr)}</b></div>
    ${waLink(en ? 'WhatsApp Quote for This Address' : '即時用此地址 WhatsApp 報價', 'wa-sm', msg)}
  </div>`;
}

/* ---------- 組裝 ---------- */
function renderPage(cfg) {
  window.__LAST_PAGE_CFG = cfg;
  window.__rerenderPage = () => renderPage(window.__LAST_PAGE_CFG);

  const en = isEn();
  const titleVal = (en && cfg.titleEn) ? cfg.titleEn : cfg.title;
  const descVal = (en && cfg.descEn) ? cfg.descEn : cfg.desc;
  const bodyHtml = (en && typeof cfg.bodyEn === 'function') ? cfg.bodyEn() : cfg.body();
  const seoInfo = (en && cfg.seoIntroEn) ? cfg.seoIntroEn : cfg.seoIntro;
  const ctaCfg = (en && cfg.ctaEn) ? cfg.ctaEn : cfg.cta;

  document.title = titleVal;
  const setMeta = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  setMeta('meta[name="description"]', 'content', descVal);
  setMeta('meta[property="og:title"]', 'content', titleVal);
  setMeta('meta[property="og:description"]', 'content', descVal);
  setMeta('link[rel="canonical"]', 'href', cfg.canonical);

  const floatMsg = en
    ? 'Hi, I would like to enquire about the latest broadband plans and coverage.'
    : '你好，我想查詢最新寬頻優惠及屋苑覆蓋。';

  document.getElementById('app').innerHTML = header(cfg.current)
    + bodyHtml
    + seoIntroSection(seoInfo)
    + cta(ctaCfg)
    + footer()
    + waLink(en ? 'WhatsApp Us' : 'WhatsApp 聯絡', 'wa-float', floatMsg)
    + mobileBottomNav(cfg.current);

  initPlanCards();
  initAddressSuggest();
  initPromoCountdown();
  if (typeof cfg.afterRender === 'function') cfg.afterRender();
}
