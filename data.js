/* ============================================================
   全站內容資料檔（唯一一份，所有頁面共用；唔好喺 HTML 入面再寫一次）
   ⚠️ 月費／合約期／禮品由公開網頁推廣資料整理，未經供應商書面確認，
      必須自行核實，不構成報價或要約。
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
  { id:'hgc',   name:'HGC',        zh:'環電',   blurb:'全港覆蓋最廣嘅固定網絡營辦商之一，短約同長約選擇都多', accent:'#00a0e9', plans:14 },
  { id:'hkbn',  name:'HKBN',       zh:'香港寬頻', blurb:'光纖入屋為主，指定計劃有八成速度保證', accent:'#e4002b', plans:6 },
  { id:'3hk',   name:'3HK',        zh:'3香港',  blurb:'5G 家居寬頻免拉線，支援 7 日試用及轉地址', accent:'#ff6900', plans:4 },
  { id:'hgcv',  name:'HGC 村屋',   zh:'環電村屋', blurb:'指定村屋適用的光纖入屋計劃', accent:'#0072bb', plans:7 }
];

/* seg：home 家居 / gov 公居屋專屬 / short 短約 / new 新入伙 / village 村屋 / 5g 5G家居 */
window.PLANS = [
  /* ========== HGC 家居寬頻 ========== */
  /* ---------- 公居屋優惠計劃 ---------- */
  { id:'hgc-gov-be22-36', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×1', s:1000, m:99, m2:99, c:36,
    router:'TP-Link BE22 Router × 1', install:'免安裝費', phone:'可加 $10 加配家居電話', gifts:['免安裝費（原價 $680）'], admin:'',
    note:'公屋及居屋住戶專屬。可選單一 Router 或雙 Router（Mesh）組合' },
  { id:'hgc-gov-be22-24', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×1（短約）', s:1000, m:109, m2:109, c:24,
    router:'TP-Link BE22 Router × 1', install:'免安裝費', phone:'可加 $10 加配家居電話', gifts:['免安裝費（原價 $680）'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },
  { id:'hgc-gov-mesh-36', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×2（Mesh）', s:1000, m:119, m2:119, c:36,
    router:'TP-Link BE22 Router × 2（Mesh）', install:'免安裝費', phone:'可加 $10 加配家居電話', gifts:['免安裝費（原價 $680）','Mesh 全屋無縫覆蓋'], admin:'',
    note:'公屋及居屋住戶專屬，適合多房單位' },
  { id:'hgc-gov-mesh-24', p:'hgc', seg:'gov', cat:'home',
    n:'1000M 光纖 + BE22 Router ×2（Mesh）（短約）', s:1000, m:139, m2:139, c:24,
    router:'TP-Link BE22 Router × 2（Mesh）', install:'免安裝費', phone:'可加 $10 加配家居電話', gifts:['免安裝費（原價 $680）','Mesh 全屋無縫覆蓋'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },
  { id:'hgc-gov-2500-36', p:'hgc', seg:'gov', cat:'home',
    n:'2500M 光纖 + Deco BE25 Wi-Fi 7 Mesh', s:2500, m:139, m2:139, c:36,
    router:'TP-Link Deco BE25 Wi-Fi 7 Mesh', install:'免安裝費', phone:'', gifts:['免安裝費（原價 $680）','送最新 Wi-Fi 7 Mesh 系統'], admin:'',
    note:'公屋及居屋住戶專屬，Wi-Fi 7 全屋覆蓋' },
  { id:'hgc-gov-2500-24', p:'hgc', seg:'gov', cat:'home',
    n:'2500M 光纖 + Deco BE25 Wi-Fi 7 Mesh（短約）', s:2500, m:159, m2:159, c:24,
    router:'TP-Link Deco BE25 Wi-Fi 7 Mesh', install:'免安裝費', phone:'', gifts:['免安裝費（原價 $680）','送最新 Wi-Fi 7 Mesh 系統'], admin:'',
    note:'公屋及居屋住戶專屬，24 個月合約' },

  /* ---------- 公居屋私樓優惠計劃 ---------- */
  { id:'hgc-1000-36', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋', s:1000, m:75, m2:75, c:36,
    router:'', install:'免安裝費', phone:'', gifts:['免安裝費（原價 $680）'], admin:'',
    note:'全場最抵之選；公屋、居屋及私人屋苑均可申請' },
  { id:'hgc-1000-router-39', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋 + WiFi 6 路由器', s:1000, m:89, m2:89, c:39,
    router:'TP-Link EX141 WiFi 6 路由器', install:'免安裝費', phone:'', gifts:['免安裝費（原價 $680）','送 TP-Link EX141 路由器'], admin:'',
    note:'39 個月合約期，連 WiFi 6 路由器' },
  { id:'hgc-1000-24', p:'hgc', seg:'home', cat:'home',
    n:'1000M 光纖入屋（24 個月）', s:1000, m:99, m2:99, c:24,
    router:'無附加路由器', install:'免安裝費', phone:'', gifts:['免安裝費（原價 $680）'], admin:'',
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
    note:'新建屋苑新入伙專屬；合約期內豁免一次搬遷費' },

  /* ========== HKBN 香港寬頻（2026年11月限時優惠） ========== */
  { id:'hkbn-1000-36', p:'hkbn', seg:'gov', cat:'home',
    n:'1000M 光纖寬頻（送 3 個月月費）', s:1000, m:98, m2:89.8, c:36,
    router:'TP-Link Wi-Fi 7 Router BE220', install:'免安裝費', phone:'',
    gifts:['送 3 個月月費，平均 $89.8','送 TP-Link BE220 Wi-Fi 7 Router','八成速度保證，否則賠雙倍月費','365 天生效日期'],
    admin:'', promo:'30/11/2026 前成功安裝',
    note:'指定公屋、居屋及私樓適用；平均月費約 $89.8' },
  { id:'hkbn-1000-24', p:'hkbn', seg:'home', cat:'home',
    n:'1000M 光纖寬頻（送 2 個月月費）', s:1000, m:98, m2:89.8, c:24,
    router:'', install:'免安裝費', phone:'',
    gifts:['送 2 個月月費，平均 $89.8','八成速度保證，否則賠雙倍月費','365 天生效日期'],
    admin:'', promo:'30/11/2026 前成功安裝',
    note:'入門 1000M 之選；平均月費約 $89.8' },
  { id:'hkbn-2500-24', p:'hkbn', seg:'home', cat:'home',
    n:'2500M 光纖寬頻（豁免 3 個月月費）', s:2500, m:148, m2:129.5, c:24,
    router:'TP-Link BE230 Wi-Fi 7 Router', install:'免安裝費', phone:'包家居電話服務',
    gifts:['豁免 3 個月月費，平均 $129.5','送 TP-Link BE230 Wi-Fi 7 Router','包家居電話服務'],
    admin:'', promo:'30/11/2026 前成功安裝',
    note:'高用量家庭、4K/8K 串流及電競適用' },
  { id:'hkbn-mesh-128', p:'hkbn', seg:'gov', cat:'home',
    n:'1000M Mesh Wi-Fi 計劃（BE25 ×2）', s:1000, m:128, m2:128, c:36,
    router:'TP-Link BE25 × 2（Mesh Wi-Fi 7）', install:'免安裝費', phone:'',
    gifts:['送 TP-Link BE25 兩件套裝，覆蓋超過 1000 呎'], admin:'',
    note:'大單位、複式、村屋、多房及有 Wi-Fi 死角適用' },
  { id:'hkbn-123-coupon', p:'hkbn', seg:'home', cat:'home',
    n:'1000M + $1000 惠康現金券', s:1000, m:123, m2:95, c:36,
    router:'TP-Link Wi-Fi 7 Router BE220', install:'免安裝費', phone:'',
    gifts:['送 $1000 惠康現金券','送 Wi-Fi 7 Router BE220','扣券後平均月費約 $95'],
    admin:'',
    note:'（$123 × 36 − $1000）÷ 36 ≈ $95' },
  { id:'hkbn-129-ent', p:'hkbn', seg:'home', cat:'home',
    n:'1000M 娛樂組合（Disney+／愛奇藝）', s:1000, m:129, m2:129, c:24,
    router:'', install:'免安裝費', phone:'',
    gifts:['12 個月 Disney+ 或 24 個月愛奇藝黃金會員（二選一）'], admin:'',
    note:'追劇家庭適用' },

  /* ========== HGC 村屋光纖（指定村屋適用） ========== */
  { id:'hgcv-1g-24', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 1G 基本連電話', s:1000, m:319, m2:319, c:24,
    router:'', install:'免安裝費', phone:'包家居／寬頻電話服務',
    gifts:['24 個月 100 分鐘 on air Wi-Fi','1GB 電郵儲存量'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-1g-ex141', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 1G 連路由器 + 電話', s:1000, m:329, m2:329, c:30,
    router:'TP-Link EX141 路由器', install:'免安裝費', phone:'包家居／寬頻電話服務',
    gifts:['送 TP-Link EX141 路由器','30 個月 100 分鐘 on air Wi-Fi'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-2g-24', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 2G 純寬頻', s:2000, m:329, m2:329, c:24,
    router:'', install:'免安裝費', phone:'',
    gifts:['24 個月 100 分鐘 on air Wi-Fi'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-2g-tv', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 2G 連電視娛樂', s:2000, m:329, m2:329, c:30,
    router:'', install:'免安裝費', phone:'',
    gifts:['送 24 個月 myTV SUPER 組合','30 個月 100 分鐘 on air Wi-Fi'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-2g-wifi6', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 2G 連 Wi-Fi 6 路由器 + 電話', s:2000, m:349, m2:349, c:30,
    router:'TP-Link Wi-Fi 6 路由器', install:'免安裝費', phone:'包家居／寬頻電話服務',
    gifts:['送 TP-Link Wi-Fi 6 路由器'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-2g-wifi7', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 2G 連 Wi-Fi 7 旗艦路由器 + 電話', s:2000, m:359, m2:359, c:30,
    router:'TP-Link Wi-Fi 7 旗艦路由器', install:'免安裝費', phone:'包家居／寬頻電話服務',
    gifts:['送 TP-Link Wi-Fi 7 旗艦路由器'], admin:'',
    note:'指定村屋適用' },
  { id:'hgcv-2g-mesh', p:'hgcv', seg:'village', cat:'village',
    n:'村屋 2G 連 Mesh 全覆蓋 + 電話', s:2000, m:379, m2:379, c:30,
    router:'TP-Link Wi-Fi 6 Mesh（2 部設備）', install:'免安裝費', phone:'包家居／寬頻電話服務',
    gifts:['送 TP-Link Wi-Fi 6 Mesh 兩件套裝，全屋零死角'], admin:'',
    note:'指定村屋適用，大屋或多層村屋之選' },

  /* ========== 3HK 5G 家居寬頻 ========== */
  { id:'3hk-88', p:'3hk', seg:'5g', cat:'village',
    n:'5G 家居寬頻 低月費首選', s:0, m:88, m2:88, c:48,
    router:'Wi-Fi 6 Router（完約毋須歸還）', install:'免拉線、即插即用', phone:'',
    gifts:['首 300GB 5G 全速，其後 IDP 無限上網','合約期內無限次轉地址','7 日試用保障','Router 完約毋須歸還'],
    admin:'', note:'全場最低月費，適合租屋、學生宿舍、村屋及經常搬屋' },
  { id:'3hk-118-30', p:'3hk', seg:'5g', cat:'village',
    n:'5G 家居寬頻 入門之選', s:0, m:118, m2:118, c:30,
    router:'5G Wi-Fi 6 Router（借用，完約需歸還）', install:'免拉線、即插即用', phone:'',
    gifts:['首 300GB 5G 全速，其後 IDP 無限上網','7 日試用保障'], admin:'',
    note:'30 個月合約期較短，適合唔想綁長約嘅家庭' },
  { id:'3hk-118-48', p:'3hk', seg:'5g', cat:'village',
    n:'5G 家居寬頻 大數據升級版', s:0, m:118, m2:118, c:48,
    router:'Wi-Fi 6 Router（完約毋須歸還）', install:'免拉線、即插即用', phone:'',
    gifts:['首 500GB 5G 全速，其後 IDP 無限上網','合約期內無限次轉地址','7 日試用保障','Router 完約毋須歸還'],
    admin:'', note:'比低月費版多 200GB 全速數據，適合多人家用及打機' },
  { id:'3hk-168', p:'3hk', seg:'5g', cat:'village',
    n:'5G 家居寬頻 Wi-Fi 7 極速版', s:0, m:168, m2:168, c:48,
    router:'Wi-Fi 7 Router（免租機費）', install:'免拉線、即插即用', phone:'',
    gifts:['5G 全速真無限，無 FUP、無降速','合約期內無限次轉地址','7 日試用保障'],
    admin:'', note:'$168／48 個月；同計劃亦有 $178／30 個月選擇。高階玩家、NAS 及智能家居適用' }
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
  { k:'s1',   label:'100–500M',     test:s => s > 0 && s <= 500 },
  { k:'s2',   label:'1000M',        test:s => s > 500 && s <= 1000 },
  { k:'s3',   label:'2000–2500M',   test:s => s > 1000 && s <= 2500 },
  { k:'s4',   label:'2.2G 或以上',  test:s => s > 2500 },
  { k:'s5',   label:'5G 免拉線',    test:s => s === 0 }
];
window.CONTRACT_GROUPS = [
  { k:'all', label:'不限',     test:() => true },
  { k:'12',  label:'12 個月',  test:c => c <= 12 },
  { k:'24',  label:'24 個月',  test:c => c > 12 && c <= 24 },
  { k:'36',  label:'36 個月或以上', test:c => c > 24 }
];

/* SEO 圖文區（首頁計劃表下面） */
window.SECTIONS = [
  { id:'gov', img:'img/seo-gov.svg',
    t:'公屋／居屋／私樓寬頻點樣揀？',
    d:'公屋及居屋住戶通常可以拎到最抵嘅專屬價，例如 HGC 1000M 連 BE22 Router 每月 $99 起、2500M 連 Wi-Fi 7 Mesh 每月 $139 起，全部豁免安裝費；HKBN 指定 1000M 計劃送 2 至 3 個月月費，平均月費約 $89.8。私人屋苑價錢一般稍高少少，但選擇最多。輸入地址之後，我哋會按你嘅屋邨或屋苑核實邊啲計劃申請到。',
    href:'hgc.html#gov', cta:'睇公居屋計劃' },
  { id:'village', img:'img/seo-village.svg',
    t:'村屋／5G 寬頻：冇光纖到門點算好？',
    d:'村屋拉光纖要睇光纖箱距離，HGC 指定村屋有 1G／2G 光纖計劃，月費 $319 起，送 Router、家居電話甚至 myTV SUPER；如果條村未覆蓋，5G 家居寬頻免拉線、即插即用，3HK 月費 $88 起，首 300GB 全速，仲有 7 日試用同無限次轉地址，最快即日開通。',
    href:'village5g.html', cta:'睇村屋／5G 計劃' },
  { id:'business', img:'img/seo-business.svg',
    t:'商業寬頻：公司同店舖要預咩？',
    d:'商業寬頻同家居寬頻嘅合約條款、安裝安排同支援時段都唔同，一般會有固定 IP、服務水平協議（SLA）同專屬跟進。地址、行業同用線需求都會影響報價，所以商業計劃一律人手核實，唔會網上直接報一個價就算。',
    href:'business.html', cta:'查詢商業寬頻' },
  { id:'newhome', img:'img/seo-newhome.svg',
    t:'新建屋苑新入伙優惠：幾時申請最抵？',
    d:'新盤入伙前 1 至 2 個月就值得開始問價，一來可以趕及入伙即裝，二來發展商同供應商通常會為新入伙戶保留專屬優惠。例如 HGC 新建屋苑新入伙 2000M 連 Wi-Fi 7 路由器，36 個月合約每月 $75、24 個月每月 $99，仲豁免安裝費同合約期內一次搬遷費。',
    href:'newhome.html', cta:'睇新入伙優惠' },
  { id:'mobile', img:'img/seo-mobile.svg',
    t:'手機 PLAN：上台、續約、轉台點比較？',
    d:'揀手機 Plan 最緊要睇三樣嘢：每月包幾多高速數據、限速之後點安排、有冇綁機或回贈條款。轉台前仲要留意有冇違約金同号码攜帶嘅安排。我哋會按你嘅用量同預算人手報價，唔會硬銷。',
    href:'mobile.html', cta:'查詢手機 Plan' },
  { id:'guide', img:'img/seo-guide.svg',
    t:'寬頻攻略：申請前一定要知嘅幾件事',
    d:'光纖入屋同 5G 家居寬頻有咩分別？八成速度保證點樣賠？安裝費、Router 擁有權、合約期同搬遷費又點計？攻略區會逐項拆解，等你看清楚條款先決定，唔好只睇月費一個數字。',
    href:'guide.html', cta:'睇晒全部攻略' }
];
