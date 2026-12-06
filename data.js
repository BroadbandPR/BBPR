/* ============================================================
   全站內容資料檔（唯一一份，所有頁面共用；唔好喺 HTML 入面再寫一次）
   ⚠️ 月費／合約期／禮品由客戶提供嘅供應商推廣資料整理，
      未經供應商書面確認，必須自行核實，不構成報價或要約。
   ============================================================ */
window.site = {
  name: 'BroadbandPriceRite',
  nameZh: '寬頻抵價通',
  tagline: '香港家居寬頻計劃比較',
  wa: '85261234567',           // ← 換成你嘅 WhatsApp 號碼（只輸數字，唔好加 + 或空格）
  updated: '2026-12-06',
  src: '差餉物業估價署《樓宇名稱》(2026年10月)'
};

/* 服務類型：首頁四選項 */
window.CATEGORIES = [
  { id:'home',     n:'家居寬頻',     icon:'🏠', href:'index.html',       desc:'公屋、居屋、私人屋苑光纖入屋計劃' },
  { id:'village',  n:'村屋／5G寬頻', icon:'📡', href:'village5g.html',   desc:'村屋覆蓋、5G 家居寬頻，唔使等拉線' },
  { id:'business', n:'商業寬頻',     icon:'🏢', href:'business.html',    desc:'辦公室、店舖專用寬頻及商業寬頻方案' },
  { id:'mobile',   n:'手機PLAN',     icon:'📱', href:'mobile.html',      desc:'上台、續約、轉台月費計劃比較' }
];

window.PROVIDERS = [
  { id:'hgc',   name:'HGC',  zh:'環電', blurb:'全港覆蓋最廣嘅固定網絡營辦商之一，短約同長約選擇都多', accent:'#00a0e9', plans:14 }
];

/* seg：home 家居 / gov 公居屋專屬 / short 短約 / new 新入伙 */
window.PLANS = [
  /* ---------- 公居屋優惠計劃 ---------- */
  { id:'hgc-gov-be22-36', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×1', s:1000, m:99, m2:99, c:36,
    router:'TP-Link BE22 Router × 1', install:'免安裝費', phone:'可加 $10 加配家居電話',
    gifts:['免安裝費（原價 $680）'], admin:'',
    note:'公屋及居屋住戶專屬。可選單一 Router 或雙 Router（Mesh）組合' },
  { id:'hgc-gov-be22-24', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×1（短約）', s:1000, m:109, m2:109, c:24,
    router:'TP-Link BE22 Router × 1', install:'免安裝費', phone:'可加 $10 加配家居電話',
    gifts:['免安裝費（原價 $680）'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },
  { id:'hgc-gov-mesh-36', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×2（Mesh）', s:1000, m:119, m2:119, c:36,
    router:'TP-Link BE22 Router × 2（Mesh）', install:'免安裝費', phone:'可加 $10 加配家居電話',
    gifts:['免安裝費（原價 $680）','Mesh 全屋無縫覆蓋'], admin:'',
    note:'公屋及居屋住戶專屬，適合多房單位' },
  { id:'hgc-gov-mesh-24', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×2（Mesh）（短約）', s:1000, m:139, m2:139, c:24,
    router:'TP-Link BE22 Router × 2（Mesh）', install:'免安裝費', phone:'可加 $10 加配家居電話',
    gifts:['免安裝費（原價 $680）','Mesh 全屋無縫覆蓋'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },
  { id:'hgc-gov-2500-36', p:'hgc', seg:'gov', cat:'home',
    n:'2500M 光纖 + Deco BE25 Wi-Fi 7 Mesh', s:2500, m:139, m2:139, c:36,
    router:'TP-Link Deco BE25 Wi-Fi 7 Mesh', install:'免安裝費', phone:'',
    gifts:['免安裝費（原價 $680）','送最新 Wi-Fi 7 Mesh 系統'], admin:'',
    note:'公屋及居屋住戶專屬，Wi-Fi 7 全屋覆蓋' },
  { id:'hgc-gov-2500-24', p:'hgc', seg:'gov', cat:'home',
    n:'2500M 光纖 + Deco BE25 Wi-Fi 7 Mesh（短約）', s:2500, m:159, m2:159, c:24,
    router:'TP-Link Deco BE25 Wi-Fi 7 Mesh', install:'免安裝費', phone:'',
    gifts:['免安裝費（原價 $680）','送最新 Wi-Fi 7 Mesh 系統'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },

  /* ---------- 公居屋私樓優惠計劃 ---------- */
  { id:'hgc-1000-36', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋', s:1000, m:75, m2:75, c:36,
    router:'', install:'免安裝費', phone:'',
    gifts:['免安裝費（原價 $680）'], admin:'',
    note:'全場最抵之選；公屋、居屋及私人屋苑均可申請' },
  { id:'hgc-1000-router-39', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋 + WiFi 6 路由器', s:1000, m:89, m2:89, c:39,
    router:'TP-Link EX141 WiFi 6 路由器', install:'免安裝費', phone:'',
    gifts:['免安裝費（原價 $680）','送 TP-Link EX141 路由器'], admin:'',
    note:'39 個月合約期，連 WiFi 6 路由器' },
  { id:'hgc-1000-24', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋（24 個月）', s:1000, m:99, m2:99, c:24,
    router:'無附加路由器', install:'免安裝費', phone:'',
    gifts:['免安裝費（原價 $680）'], admin:'',
    note:'24 個月短約，月費較高但綁定期較短' },

  /* ---------- 2000M 光纖 ---------- */
  { id:'hgc-2000-gov', p:'hgc', seg:'gov', cat:'home',
    n:'2000M 光纖入屋（公屋）', s:2000, m:119, m2:119, c:36,
    router:'TP-Link AX55 Pro WiFi 6 路由器', install:'免安裝費', phone:'可加 $10 連路由器',
    gifts:['免安裝費（原價 $180）'], admin:'',
    note:'公屋住戶專屬價；每月加 $10 包 TP-Link AX55 Pro' },
  { id:'hgc-2000-private', p:'hgc', seg:'home', cat:'home',
    n:'2000M 光纖入屋（私樓）', s:2000, m:129, m2:129, c:36,
    router:'TP-Link AX55 Pro WiFi 6 路由器', install:'收 $180 安裝費', phone:'可加 $10 連路由器',
    gifts:[], admin:'180',
    note:'私人屋苑適用；每月加 $10 包 TP-Link AX55 Pro' },

  /* ---------- 12 個月短約 ---------- */
  { id:'hgc-s-100',  p:'hgc', seg:'short', cat:'home', n:'100M 入門組合（12 個月短約）', s:100,  m:109, m2:109, c:12, router:'不連 Wi-Fi 路由器', install:'免安裝費', phone:'', gifts:[], admin:'', note:'12 個月短約，冇包路由器' },
  { id:'hgc-s-1000', p:'hgc', seg:'short', cat:'home', n:'1000M 皇牌光纖（12 個月短約）', s:1000, m:149, m2:149, c:12, router:'不連 Wi-Fi 路由器', install:'免安裝費', phone:'', gifts:[], admin:'', note:'12 個月短約，冇包路由器' },
  { id:'hgc-s-2000', p:'hgc', seg:'short', cat:'home', n:'2000M 光纖專線（12 個月短約）', s:2000, m:179, m2:179, c:12, router:'不連 Wi-Fi 路由器', install:'免安裝費', phone:'', gifts:[], admin:'', note:'12 個月短約，冇包路由器' },
  { id:'hgc-s-22',   p:'hgc', seg:'short', cat:'home', n:'2.2G 專利分流（12 個月短約）', s:2200, m:159, m2:159, c:12, router:'不連 Wi-Fi 路由器', install:'免安裝費', phone:'', gifts:[], admin:'', note:'12 個月短約，專利分流技術，冇包路由器' },

  /* ---------- 新建屋苑新入伙專屬 ---------- */
  { id:'hgc-new-2000-36', p:'hgc', seg:'new', cat:'newhome',
    n:'新入伙專屬 2000M 光纖入屋', s:2000, m:75, m2:75, c:36,
    router:'Wi-Fi 7 路由器', install:'免安裝費', phone:'',
    gifts:['免安裝費','合約期內豁免一次搬遷費','送 Wi-Fi 7 路由器'], admin:'',
    note:'新建屋苑新入伙專屬；合約期內豁免一次搬遷費' },
  { id:'hgc-new-2000-24', p:'hgc', seg:'new', cat:'newhome',
    n:'新入伙專屬 2000M 光纖入屋（24 個月）', s:2000, m:99, m2:99, c:24,
    router:'Wi-Fi 7 路由器', install:'免安裝費', phone:'',
    gifts:['免安裝費','合約期內豁免一次搬遷費','送 Wi-Fi 7 路由器'], admin:'',
    note:'新建屋苑新入伙專屬；合約期內豁免一次搬遷費' }
];

/* 房屋類型分組（公居屋專區用） */
window.HOUSE_TYPES = [
  { k:'all',    label:'全部計劃', test:() => true },
  { k:'gov',    label:'公屋／居屋', test:p => p.seg === 'gov' },
  { k:'private',label:'私人屋苑',   test:p => p.seg === 'home' || p.seg === 'short' },
  { k:'new',    label:'新建屋苑入伙', test:p => p.seg === 'new' }
];

/* 速度分組（篩選用） */
window.SPEED_GROUPS = [
  { k:'all',  label:'不限',         test:() => true },
  { k:'s1',   label:'100–500M',     test:s => s <= 500 },
  { k:'s2',   label:'1000M',        test:s => s > 500 && s <= 1000 },
  { k:'s3',   label:'2000–2500M',   test:s => s > 1000 && s <= 2500 },
  { k:'s4',   label:'2.2G 或以上',  test:s => s > 2500 }
];
window.CONTRACT_GROUPS = [
  { k:'all', label:'不限',     test:() => true },
  { k:'12',  label:'12 個月',  test:c => c <= 12 },
  { k:'24',  label:'24 個月',  test:c => c > 12 && c <= 24 },
  { k:'36',  label:'36 個月或以上', test:c => c > 24 }
];
