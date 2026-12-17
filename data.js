// ============================================================
//  全站內容資料檔 —— 改呢個檔，全站頁面同步更新
// ============================================================

const site = {
  name: 'BroadbandPriceRite',
  nameShort: 'PriceRite',
  domain: 'broadbandpricerite.com',
  phone: '6123 4567', // TODO: 換成你嘅 WhatsApp 報價號碼
  whatsapp: '85261234567', // TODO: 國際格式，唔好加空格同 +
  email: 'info@broadbandpricerite.com',
  updatedAt: '2026年12月',
  formEndpoint: '', // 可選：填入 Formspree 或 Web3Forms 網址即可自動電郵接收表單查詢
};

// 首頁適用類型統一 4 大選項
const HOME_TYPE_OPTIONS = ['公屋/居屋', '私樓', '12個月短約', '新建屋苑', '娛樂組合'];

// ---------- 首頁搜尋框 4 大服務選項 ----------
const serviceTypes = [
  { id: 'home', label: '家居寬頻', icon: 'home', href: 'plans.html', desc: '公屋、居屋、私樓光纖入屋，一頁比較 HGC、HKBN、網上行及有線寬頻優惠。' },
  { id: 'village', label: '村屋寬頻', icon: 'home', href: '5g-village.html', desc: '比較網上行、HKBN、HGC 村屋光纖計劃，免費核實分線箱覆蓋及拉線距離。' },
  { id: 'wifi5g', label: '5G寬頻', icon: 'wifi5g', href: '5g-home.html', desc: '免拉線、免鑽牆插電即用，設 7 日試用保障，適合唐樓、劏房及租客。' },
  { id: 'business', label: '商業寬頻', icon: 'biz', href: 'business.html', desc: '寫字樓、商舖及工廈專線寬頻，支援固定 IP 及商用 Wi-Fi 方案。' },
  { id: 'mobile', label: '手機PLAN', icon: 'mobile', href: 'mobile.html', desc: '比較 3HK、CMHK、HGC Mobile 及 SmarTone 5G／4.5G 上台及轉台優惠。' },
];

// ---------- 主頁：四大供應商概覽 ----------
const providers = [
  {
    id: 'hgc',
    name: 'HGC 環電',
    short: 'HGC',
    desc: '自家光纖入屋網絡，提供公居屋、私樓、2500M Wi-Fi 7 Mesh、新建屋苑及 12 個月靈活短約。',
    from: 75,
    speed: '1000M',
    contract: '12 / 24 / 36 / 39 個月',
    install: '指定計劃豁免 $680',
    highlight: '17 個計劃已上架',
    tone: 'green',
  },
  {
    id: 'hkbn',
    name: '香港寬頻 HKBN',
    short: 'HKBN',
    desc: '指定屋苑計劃送 2–3 個月月費（平均低至 $89.8）、送 Wi-Fi 7 Router 或 $1000 惠康券，全線豁免安裝費。',
    from: 89.8,
    speed: '1000M 平均',
    contract: '24 / 36 個月',
    install: '豁免安裝費',
    highlight: '送月費＋Wi-Fi 7',
    tone: 'navy',
  },
  {
    id: 'netvigator',
    name: '網上行 Netvigator',
    short: 'Netvigator',
    desc: 'HKT 旗下獨享光纖入屋，1000M 低至 $108 連 Huawei Wi-Fi 7 路由器，可配 Disney+ 及 Now TV 組合。',
    from: 108,
    speed: '1000M',
    contract: '36 個月',
    install: '免安裝費',
    highlight: '送 Wi-Fi 7／Disney+',
    tone: 'blue',
  },
  {
    id: 'icable',
    name: '有線寬頻 i-CABLE',
    short: 'i-CABLE',
    desc: '公居屋入門光纖破底價，1000M 低至 $68／月（48個月）或 $88／月（36個月），2000M $118，全線免安裝費。',
    from: 68,
    speed: '1000M',
    contract: '36 / 48 個月',
    install: '免安裝費',
    highlight: '公居屋 $68 起',
    tone: 'blue',
  },
  {
    id: 'cmhk',
    name: '中國移動香港 CMHK',
    short: 'CMHK',
    desc: '1000M 光纖原價 $98／月免 3 個月（平均 $89.8），豁免 $680 安裝費、送 12 個月 myTV SUPER 基本版及先安裝後生效（指定地址連 Wi-Fi 7 Router）。',
    from: 89.8,
    speed: '1000M 平均',
    contract: '36 個月',
    install: '豁免 $680',
    highlight: '免3個月＋Wi-Fi 7',
    tone: 'blue',
  },
];

// ---------- 家居寬頻計劃（按公司分類；types 支援多分類篩選） ----------
const companyPlans = {
  hgc: {
    name: 'HGC 環電',
    note: '所有 HGC 指定公居屋、私樓及新建屋苑優惠計劃均免除 $680 安裝費（2000M 私樓計劃安裝費為 $180）。實際覆蓋及優惠以按地址核實為準。',
    plans: [
      { provider: 'HGC 環電', title: '1000M 光纖入屋計劃', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 75, contract: '36 個月', install: '免費', router: '—', note: '公居屋 1000M 光纖入屋，豁免 $680 安裝費', tag: '最平' },
      { provider: 'HGC 環電', title: '1000M 光纖入屋 + Wi-Fi 6', type: '公屋/居屋・私樓', types: ['公屋/居屋', '私樓'], speed: '1000M', price: 89, contract: '39 個月', contractGroup: '36 個月', install: '免費', router: '送 TP-Link EX141 Wi-Fi 6', note: '⚠️ 提醒：此計劃實際合約期為 39 個月；豁免 $680 安裝費，長約包機之選', tag: '包機之選' },
      { provider: 'HGC 環電', title: '1000M 光纖入屋短約', type: '公屋/居屋・私樓', types: ['公屋/居屋', '私樓'], speed: '1000M', price: 99, contract: '24 個月', install: '免費', router: '無附加路由器', note: '24 個月短約，豁免 $680 安裝費', tag: '' },
      { provider: 'HGC 環電', title: '1000M 光纖 + BE22 Router', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 99, contract: '36 個月', install: '免費', router: '1部 BE22 Router', note: '免安裝費，可加 $10 加配家居電話', tag: 'Wi-Fi 7' },
      { provider: 'HGC 環電', title: '1000M 光纖 + BE22 Router (短約)', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 109, contract: '24 個月', install: '免費', router: '1部 BE22 Router', note: '免安裝費，可加 $10 加配家居電話', tag: '' },
      { provider: 'HGC 環電', title: '1000M 光纖 + 2部 BE22 Mesh', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 119, contract: '36 個月', install: '免費', router: '2部 BE22 (Mesh 組合)', note: '支援 Mesh 全屋無縫覆蓋，可加 $10 加配家居電話', tag: 'Mesh 雙機' },
      { provider: 'HGC 環電', title: '1000M 光纖 + 2部 BE22 Mesh (短約)', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 139, contract: '24 個月', install: '免費', router: '2部 BE22 (Mesh 組合)', note: '支援 Mesh 全屋無縫覆蓋，可加 $10 加配家居電話', tag: '' },
      { provider: 'HGC 環電', title: '2000M 光纖入屋（公居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2000M', price: 119, contract: '36 個月', install: '豁免', router: '每月 +$10 包 TP-Link AX55 Pro Wi-Fi 6', note: '2000M 高速光纖入屋', tag: '' },
      { provider: 'HGC 環電', title: '2000M 光纖入屋（私樓）', type: '私樓', types: ['私樓'], speed: '2000M', price: 129, contract: '36 個月', install: '$180', router: '每月 +$10 包 TP-Link AX55 Pro Wi-Fi 6', note: '2000M 高速光纖入屋', tag: '' },
      { provider: 'HGC 環電', title: '2500M 極速光纖 + Wi-Fi 7 Mesh', type: '公屋/居屋・私樓', types: ['公屋/居屋', '私樓'], speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: '送 TP-Link Deco BE25 Wi-Fi 7 Mesh', note: '極速 2500M＋最新 Wi-Fi 7 Mesh 系統', tag: '極速推薦' },
      { provider: 'HGC 環電', title: '2500M 極速光纖 + Wi-Fi 7 Mesh (短約)', type: '公屋/居屋・私樓', types: ['公屋/居屋', '私樓'], speed: '2500M', price: 159, contract: '24 個月', install: '豁免', router: '送 TP-Link Deco BE25 Wi-Fi 7 Mesh', note: '24 個月短約版 2500M＋Wi-Fi 7 Mesh', tag: '' },
      { provider: 'HGC 環電', title: '100M 入門組合（12個月短約）', type: '12個月短約', types: ['12個月短約'], speed: '100M', price: 109, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約', tag: '短約' },
      { provider: 'HGC 環電', title: '1000M 皇牌光纖（12個月短約）', type: '12個月短約', types: ['12個月短約'], speed: '1000M', price: 149, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約', tag: '短約' },
      { provider: 'HGC 環電', title: '2.2G 專利分流（12個月短約）', type: '12個月短約', types: ['12個月短約'], speed: '2.2G', price: 159, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約 2.2G 專利分流', tag: '短約' },
      { provider: 'HGC 環電', title: '2000M 光纖專線（12個月短約）', type: '12個月短約', types: ['12個月短約'], speed: '2000M', price: 179, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約 2000M 光纖專線', tag: '短約' },
      { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（36個月）', type: '新建屋苑', types: ['新建屋苑'], speed: '2000M', price: 75, contract: '36 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '新建屋苑新入伙專屬，合約期內豁免搬遷費一次', tag: '入伙限定' },
      { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（24個月）', type: '新建屋苑', types: ['新建屋苑'], speed: '2000M', price: 99, contract: '24 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '新建屋苑新入伙專屬，合約期內豁免搬遷費一次', tag: '短約入伙' },
    ],
  },
  hkbn: {
    name: '香港寬頻 HKBN',
    note: '適用於指定公屋、居屋及私樓屋苑，全線豁免安裝費。指定 1000M 計劃享「八成速度保證」（否則賠雙倍月費）及 365 天彈性生效日期。',
    plans: [
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 3 個月 + Wi-Fi 7', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', avgPrice: 89.8, price: 98, origLabel: '原價 HK$98／月（送 3 個月月費）', contract: '36 個月', install: '豁免安裝費', router: '送 TP-Link Wi-Fi 7 BE220', note: '享八成速度保證，送 3 個月月費後平均 $89.8／月', tag: '平均$89.8' },
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 2 個月（短約）', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', avgPrice: 89.8, price: 98, origLabel: '原價 HK$98／月（送 2 個月月費）', contract: '24 個月', install: '豁免安裝費', router: '—', note: '24 個月短約，送 2 個月月費後平均 $89.8／月', tag: '短約平均$89.8' },
      { provider: '香港寬頻 HKBN', title: '2500M 極速光纖豁免 3 個月', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '2500M', avgPrice: 129, price: 148, origLabel: '原價 HK$148／月（豁免 3 個月月費・平均約 $129）', contract: '24 個月', install: '豁免安裝費', router: '送 TP-Link BE230 Wi-Fi 7 + 家居電話', note: '豁免 3 個月月費後平均約 $129／月，多裝置及打機首選', tag: '平均$129' },
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 $1000 惠康券', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', avgPrice: 95, price: 123, origLabel: '原價 HK$123／月（扣 $1000 惠康券後平均）', contract: '36 個月', install: '豁免安裝費', router: '送 $1000 惠康券 + Wi-Fi 7 BE220', note: '扣除 $1000 惠康現金券後實際平均月費約 $95', tag: '送$1000券' },
      { provider: '香港寬頻 HKBN', title: '1000M Mesh Wi-Fi 7 組合', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', price: 128, contract: '36 個月', install: '豁免安裝費', router: '送 TP-Link BE25 × 2 (Wi-Fi 7 Mesh)', note: '兩件套裝覆蓋逾 1000 呎，解決大單位及多房死角', tag: 'Mesh 兩件裝' },
      { provider: '香港寬頻 HKBN', title: '娛樂組合一：2×1000M 雙線光纖 + Disney+／愛奇藝 + myTV SUPER', type: '娛樂組合', types: ['公屋/居屋', '私樓', '娛樂組合'], speed: '2×1000M（雙線）', price: 129, contract: '24 個月', install: '豁免安裝費', router: '12個月 Disney+ 或 24個月愛奇藝（二選一）+ 12個月 myTV SUPER', note: '2×1000M 雙線寬頻，送 12 個月 myTV SUPER，另加 12 個月 Disney+ 或 24 個月愛奇藝二選一（平均月費 $129）', tag: '雙線娛樂組合' },
      { provider: '香港寬頻 HKBN', title: '娛樂組合二：1000M 光纖 + Wi-Fi 7 + myTV SUPER + Disney+', type: '娛樂組合', types: ['公屋/居屋', '私樓', '娛樂組合'], speed: '1000M', avgPrice: 118, price: 128, origLabel: '原價 HK$128／月（送 3 個月月費・平均 $118）', contract: '36 個月', install: '豁免安裝費', router: 'TP-Link Wi-Fi 7 BE220 + 36個月 myTV SUPER + 12個月 Disney+', note: '送 3 個月月費後平均 $118／月，包 TP-Link Wi-Fi 7 Router BE220、36 個月 myTV SUPER 及 12 個月 Disney+', tag: '平均$118+Wi-Fi 7' },
      { provider: '香港寬頻 HKBN', title: '娛樂組合三：1000M 光纖 + Wi-Fi 7 + 5G手機Plan + OTT娛樂3選1', type: '娛樂組合', types: ['公屋/居屋', '私樓', '娛樂組合'], speed: '1000M + 5G手機Plan', price: 199, contract: '24 個月', install: '豁免安裝費', router: 'TP-Link Wi-Fi 7 BE220 + Disney+ / HBO Max / Netflix 3選1（24個月）', note: '一個月費包齊 1000M 光纖、TP-Link BE220 Wi-Fi 7 Router、5G 手機計劃及 OTT 娛樂 3 選 1（Disney+ / HBO Max / Netflix 各 24 個月）', tag: '全能4合1組合' },
      { provider: '香港寬頻 HKBN', title: '娛樂組合四：1000M 光纖 + KKBOX 個人計劃（24個月）', type: '娛樂組合', types: ['公屋/居屋', '私樓', '娛樂組合'], speed: '1000M', price: 139, contract: '24 個月', install: '豁免安裝費', router: 'KKBOX 個人計劃（24個月）', note: '1000M 光纖寬頻連 24 個月 KKBOX 個人無損音樂計劃，豁免安裝費', tag: '連KKBOX 24個月' },
      { provider: '香港寬頻 HKBN', title: '娛樂組合五：1000M 光纖 + WeTV（24個月）', type: '娛樂組合', types: ['公屋/居屋', '私樓', '娛樂組合'], speed: '1000M', price: 129, contract: '24 個月', install: '豁免安裝費', router: 'WeTV（24個月）', note: '1000M 光纖寬頻連 24 個月 WeTV 影視會籍，豁免安裝費', tag: '連WeTV 24個月' },
      { provider: '香港寬頻 HKBN', title: '新建屋苑入伙優惠：2×1000M 雙連接光纖（36個月）', type: '新建屋苑', types: ['新建屋苑'], speed: '2×1000M (雙連接)', price: 75, contract: '36 個月', install: '豁免（價值 $680）', router: '送 TP-Link Archer BE220 Wi-Fi 7 + 12個月 myTV SUPER + 家居電話', note: '新入伙專屬！包主線＋1000M雙連接副線（共2×1000M）、TP-Link BE220 Wi-Fi 7 路由器、12個月 myTV SUPER 基本版（智能電視版）、36個月家居電話及最多 365 日延遲生效日', tag: 'HKBN入伙$75' },
    ],
  },
  netvigator: {
    name: '網上行 Netvigator',
    note: '網上行獨享光纖入屋計劃全線免安裝費，成功登記時一般需預繳首月月費；實際覆蓋及家電換購資格以按地址核實為準。',
    plans: [
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連路由器（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 108, contract: '36 個月', install: '免安裝費', router: 'Huawei BE3 Wi-Fi 7 路由器', note: '包 Now TV 探索或國際新聞組合（智能電視版）、豁免搬遷費、可加購每月 $68 換購指定家電', tag: '送Wi-Fi 7' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連路由器（私樓）', type: '私樓', types: ['私樓'], speed: '1000M', price: 108, contract: '36 個月', install: '免安裝費', router: 'Huawei BE3 Wi-Fi 7 路由器', note: '包 Now TV 探索或國際新聞組合、豁免搬遷費、家居電話線服務、可加購每月 $68 換購指定家電', tag: '送Wi-Fi 7' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連 Disney+（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 128, contract: '36 個月', install: '免安裝費', router: '租用 Linksys EA9350 Wi-Fi 6', note: '包 12 個月 Disney+、搬遷費津貼 $1,000、Now TV 探索或國際新聞組合、可加 $38 升級機頂盒', tag: '連Disney+' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連 Disney+（私樓）', type: '私樓', types: ['私樓'], speed: '1000M', price: 128, contract: '36 個月', install: '免安裝費', router: '租用 Linksys EA9350 Wi-Fi 6', note: '包 12 個月 Disney+、免搬遷費、Now TV 探索或國際新聞組合、可加 $38 升級機頂盒', tag: '連Disney+' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2500M', price: 149, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 基本台及二選一組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2500M', price: 158, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、家居固網電話、搬遷費津貼 $1,000、Now TV 組合、可加 $38 升級機頂盒', tag: '2500M+Disney+' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（私樓）', type: '私樓', types: ['私樓'], speed: '2500M', price: 176, contract: '36 個月', install: '免安裝費', router: '按供應商安排', note: '包 Now TV 探索或國際新聞組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（私樓）', type: '私樓', types: ['私樓'], speed: '2500M', price: 178, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、Now TV 探索或國際新聞組合、豁免搬遷費、可加購每月 $68 換購指定家電', tag: '2500M+Disney+' },
      { provider: '網上行 Netvigator', title: '新建屋苑入伙優惠：1000M 獨享光纖連路由器（36個月）', type: '新建屋苑', types: ['新建屋苑'], speed: '1000M', price: 78, contract: '36 個月', install: '免安裝費', router: '送 Wi-Fi 路由器', note: '新建屋苑新入伙專屬 1000M 獨享光纖優惠，豁免安裝費並包 Wi-Fi 路由器', tag: '網上行入伙$78' },
    ],
  },
  icable: {
    name: '有線寬頻 i-CABLE',
    note: '有線寬頻 i-CABLE 公屋及居屋專屬光纖入屋優惠，全線豁免安裝費。實際覆蓋及優惠以按地址核實為準。',
    plans: [
      { provider: '有線寬頻 i-CABLE', title: '1000M 光纖寬頻（48個月）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 68, contract: '48 個月', install: '免安裝費', router: '按電訊商安排', note: '公屋／居屋專屬入門 1000M 光纖入屋優惠，豁免安裝費', tag: '公居屋最平$68' },
      { provider: '有線寬頻 i-CABLE', title: '1000M 光纖寬頻（36個月）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '1000M', price: 88, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '公屋／居屋 36 個月 1000M 光纖入屋優惠，豁免安裝費', tag: '公居屋精選' },
      { provider: '有線寬頻 i-CABLE', title: '2000M 光纖寬頻（36個月）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2000M', price: 118, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '公屋／居屋極速 2000M 光纖入屋優惠，豁免安裝費', tag: '極速2000M' },
    ],
  },
  cmhk: {
    name: '中國移動香港 CMHK',
    note: '適用於指定公屋、居屋及私人屋苑，全線豁免 $680 安裝費並支援先安裝後生效。⚠️ 溫馨提示：每個地址覆蓋及配置不同，部分地址不包 Wi-Fi 7 Router（附送之 Wi-Fi 7 Router 完約後需要歸還），實際以按地址核實為準。',
    plans: [
      {
        provider: '中國移動香港 CMHK',
        title: '1000M 光纖寬頻送 3 個月 + Wi-Fi 7（36個月）',
        type: '指定屋苑',
        types: ['公屋/居屋', '私樓'],
        speed: '1000M',
        avgPrice: 89.8,
        price: 98,
        origLabel: '原價 HK$98／月（免 3 個月月費）',
        contract: '36 個月',
        install: '豁免 $680 安裝費',
        router: '連 Wi-Fi 7 Router（需歸還）+ 12個月 myTV SUPER 基本版',
        note: '免 3 個月月費後平均 $89.8／月，送 myTV SUPER 基本版 12 個月（服務完後自動取消），支援先安裝後生效；⚠️ 每個地址唔同，有啲地址唔包 Wi-Fi 7 Router，實際以按地址核實為準。',
        tag: '平均$89.8+Wi-Fi 7',
      },
    ],
  },
};

// ---------- 村屋 / 5G 寬頻計劃（按公司分類） ----------
const village5gCompanies = {
  threehk: {
    name: '3HK 5G 家居寬頻',
    note: '全線免拉線即插即用，支援 7 日試用保障（接收不理想可按條款退機取消合約），指定計劃合約期內更享無限次轉地址。',
    plans: [
      { provider: '3HK 5G', title: '5G 家居寬頻（低月費首選）', type: '5G 免拉線', speed: '5G（首 300GB 全速）', price: 88, contract: '48 個月', install: '免拉線', router: '免費送 Wi-Fi 6 Router（完約毋須歸還）', note: '其後 4.5G 最高 100M 無限上網・無限次轉地址・7日試用', tag: '最平$88' },
      { provider: '3HK 5G', title: '5G 家居寬頻（短約入門）', type: '5G 免拉線', speed: '5G（首 300GB 全速）', price: 118, contract: '30 個月', install: '免拉線', router: '免費借用 Wi-Fi 6 Router（完約需歸還）', note: '其後 4.5G 最高 100M 無限上網・7日試用保障', tag: '短約' },
      { provider: '3HK 5G', title: '5G 家居寬頻（500GB 大數據）', type: '5G 免拉線', speed: '5G（首 500GB 全速）', price: 118, contract: '48 個月', install: '免拉線', router: '免費送 Wi-Fi 6 Router（完約毋須歸還）', note: '其後 4.5G 最高 100M 無限上網・無限次轉地址・7日試用', tag: '500GB送機' },
      { provider: '3HK 5G', title: '5G Wi-Fi 7 真無限極速版', type: '5G 免拉線', speed: '5G 全速真無限', price: 168, contract: '48 個月', install: '免拉線', router: '免租機費借用 Wi-Fi 7 Router', note: '無 FUP 限制・無降速・無限次轉地址・7日試用', tag: '真無限Wi-Fi 7' },
      { provider: '3HK 5G', title: '5G Wi-Fi 7 真無限（短約）', type: '5G 免拉線', speed: '5G 全速真無限', price: 178, contract: '30 個月', install: '免拉線', router: '免租機費借用 Wi-Fi 7 Router', note: '無 FUP 限制・無降速・無限次轉地址・7日試用', tag: '真無限短約' },
    ],
  },
  netvigator_village: {
    name: '網上行 Netvigator 村屋光纖',
    note: '適用於特選村屋，全線免安裝費，成功登記時需預繳首月月費。',
    plans: [
      { provider: '網上行 Netvigator', title: '特選村屋 1000M 獨享光纖入屋（24個月）', type: '村屋光纖', speed: '1000M', price: 278, contract: '24 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 探索或國際新聞組合（智能電視版）、搬遷費津貼 $1,000、可加購每月 $68 換購指定家電', tag: '村屋1000M' },
      { provider: '網上行 Netvigator', title: '特選村屋 1000M 獨享光纖入屋（36個月）', type: '村屋光纖', speed: '1000M', price: 278, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 探索或國際新聞組合（智能電視版）、搬遷費津貼 $1,000、可加購每月 $68 換購指定家電', tag: '村屋1000M' },
      { provider: '網上行 Netvigator', title: '特選村屋 2500M 獨享光纖入屋（24個月）', type: '村屋光纖', speed: '2500M', price: null, contract: '24 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 探索或國際新聞組合（智能電視版）、搬遷費津貼 $1,000、可加購每月 $68 換購指定家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '特選村屋 2500M 獨享光纖入屋（36個月）', type: '村屋光纖', speed: '2500M', price: null, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '送 Now TV 頻道、Now TV 探索或國際新聞組合、搬遷費津貼 $1,000、可加購每月 $68 換購指定家電', tag: '高速2500M' },
    ],
  },
  hkbn_village: {
    name: '香港寬頻 HKBN 村屋光纖',
    note: '所有香港寬頻村屋計劃均豁免原價 $680 安裝費，享八成速度保證；加配或贈送之路由器合約期後永久擁有，無需歸還。',
    plans: [
      { provider: '香港寬頻 HKBN', title: '指定村屋 2500M 超快光纖特價', type: '村屋光纖', speed: '2500M', price: 258, contract: '24 個月', install: '豁免安裝費', router: '可加配 Wi-Fi 7 (+$46 BE230 / +$66 RT-BE58U / +$86 BE25一對)', note: '指定村屋專屬優惠，加配機完約無需歸還', tag: '特價推薦' },
      { provider: '香港寬頻 HKBN', title: '村屋 200M 極速光纖入屋', type: '村屋光纖', speed: '200M', avgPrice: 264, price: 298, origLabel: '原價 HK$298／月（免 3 個月月費）', contract: '27 個月', install: '豁免安裝費', router: '—', note: '免 3 個月月費，八成速度保證', tag: '平均$264' },
      { provider: '香港寬頻 HKBN', title: '村屋 500M 極速光纖入屋', type: '村屋光纖', speed: '500M', avgPrice: 292, price: 328, origLabel: '原價 HK$328／月（免 3 個月月費）', contract: '27 個月', install: '豁免安裝費', router: '—', note: '免 3 個月月費，八成速度保證', tag: '平均$292' },
      { provider: '香港寬頻 HKBN', title: '村屋 1000M 極速光纖入屋', type: '村屋光纖', speed: '1000M', avgPrice: 336, price: 378, origLabel: '原價 HK$378／月（免 3 個月月費）', contract: '27 個月', install: '豁免安裝費', router: '—', note: '免 3 個月月費，八成速度保證', tag: '平均$336' },
      { provider: '香港寬頻 HKBN', title: '村屋 2500M 超快光纖 + Wi-Fi 7', type: '村屋光纖', speed: '2500M', price: 382, contract: '27 個月', install: '豁免安裝費', router: '送 Wi-Fi 7 BE230 路由器（完約無需歸還）', note: '八成速度保證，豁免 $680 安裝費', tag: '送Wi-Fi 7' },
    ],
  },
  hgc_village: {
    name: 'HGC 環電村屋光纖',
    note: '指定村屋適用。所有計劃均包合約期內每月 100 分鐘 hgc on air Wi-Fi 及 1GB 電郵儲存量；申請須繳付預繳金額（$300 或 $600）。',
    plans: [
      { provider: 'HGC 環電', title: '村屋 1G 基本連電話', type: '村屋光纖', speed: '1000M', price: 319, contract: '24 個月', install: '預繳 $300', router: '包家居／寬頻電話服務', note: '包 24 個月 100 分鐘 Wi-Fi 及 1GB 電郵', tag: '' },
      { provider: 'HGC 環電', title: '村屋 1G 連路由器＋電話', type: '村屋光纖', speed: '1000M', price: 329, contract: '30 個月', install: '預繳 $300', router: '送 TP-Link EX141 路由器 + 家居電話', note: '包 30 個月 100 分鐘 Wi-Fi 及 1GB 電郵', tag: '' },
      { provider: 'HGC 環電', title: '村屋 2G 純寬頻', type: '村屋光纖', speed: '2000M', price: 329, contract: '24 個月', install: '預繳 $300', router: '—', note: '2G 雙倍極速純寬頻，包 100 分鐘 Wi-Fi', tag: '2G純寬頻' },
      { provider: 'HGC 環電', title: '村屋 2G 連 myTV SUPER', type: '村屋光纖', speed: '2000M', price: 329, contract: '30 個月', install: '預繳 $300', router: '送 24 個月 myTV SUPER 組合', note: '包基本、TVB 外購節目、精選基本及跨屏幕同時睇', tag: '送myTV SUPER' },
      { provider: 'HGC 環電', title: '村屋 2G 連 Wi-Fi 6＋電話', type: '村屋光纖', speed: '2000M', price: 349, contract: '30 個月', install: '預繳 $300', router: '送 TP-Link Wi-Fi 6 路由器 + 家居電話', note: '2G 極速＋Wi-Fi 6 路由器組合', tag: '' },
      { provider: 'HGC 環電', title: '村屋 2G 連 Wi-Fi 7 旗艦＋電話', type: '村屋光纖', speed: '2000M', price: 359, contract: '30 個月', install: '預繳 $300', router: '送 TP-Link Wi-Fi 7 旗艦路由器 + 家居電話', note: '2G 極速＋旗艦 Wi-Fi 7 路由器', tag: '旗艦Wi-Fi 7' },
      { provider: 'HGC 環電', title: '村屋 2G 連 Mesh 雙機＋電話', type: '村屋光纖', speed: '2000M', price: 379, contract: '30 個月', install: '預繳 $600', router: '送 TP-Link Wi-Fi 6 Mesh (2部) + 家居電話', note: '兩部 Mesh 設備，適合多層村屋全屋零死角', tag: '多層村屋Mesh' },
    ],
  },
};

const village5g = {
  points: [
    '3HK 5G 寬頻免拉線即插即用，月費低至 $88，並提供 7 日試用保障及無限次轉地址',
    '如村屋已有光纖覆蓋，可比較網上行（1000M $278）、HKBN（2500M 特價 $258 起）及 HGC（1G／2G 村屋光纖）',
    '申請前可經 WhatsApp 免費查詢你間村屋係咪拉到光纖，抑或用 5G 寬頻更抵更穩',
  ],
  faqs: [
    { q: '村屋應該揀光纖入屋定 5G 家居寬頻？', a: '如果村屋有光纖覆蓋且多人同時打機或 4K 串流，可優先考慮網上行、HKBN 或 HGC 村屋光纖；如果無光纖、唔想等工程或者係租客，3HK 5G 寬頻（$88 起）免拉線插電即用而且搬屋可帶走，性價比最高。' },
    { q: '3HK 5G 寬頻「7 日試用保障」點運作？', a: '帶部 5G 路由器返屋企實測，如果 7 日內覺得接收唔理想或速度未達標，可以按條款退機並取消合約，零風險試清接收。' },
  ],
};


// ---------- 5G 家居寬頻（免拉線）專頁計劃：3HK / CSL / SmarTone（精簡卡片表達） ----------
const home5gCompanies = {
  threehk: village5gCompanies.threehk,
  csl_5g: {
    name: 'csl 5G 家居寬頻',
    note: '全線免拉線、隨時任你移動、免安裝費；需要信用卡自動轉賬及住址證明。',
    plans: [
      { provider: 'csl 5G', title: 'csl 5G 家居寬頻（Wi-Fi 6 版）', type: '5G 免拉線', speed: '5G（首 250GB 全速）', price: 108, contract: '36 個月', install: '免安裝費', router: '包 Wi-Fi 6 Router', note: '250GB 後公平使用量無限・不用拉線・隨時移動・需信用卡自動轉賬及住址證明', tag: '$108 Wi-Fi 6' },
      { provider: 'csl 5G', title: 'csl 5G 家居寬頻（Wi-Fi 7 版）', type: '5G 免拉線', speed: '5G（首 250GB 全速）', price: 138, contract: '36 個月', install: '免安裝費', router: '包 Wi-Fi 7 Router', note: '250GB 後公平使用量無限・不用拉線・隨時移動・需信用卡自動轉賬及住址證明', tag: '$138 Wi-Fi 7' },
    ],
  },
  smartone_5g: {
    name: 'SmarTone 5G 家居寬頻',
    note: '展銷價限時優惠，一租機連月費全包價；設免費 7 日試用冷靜期、免拉線免搬遷費，個人名登記亦可用於商業地址。須以信用卡自動轉賬，否則需繳付 $1,500 按金。',
    plans: [
      { provider: 'SmarTone 5G', title: 'High Performance 三頻 Wi-Fi 7（500GB）', type: '5G 免拉線', speed: '5G（首 500GB 後 FUP）', price: 184, contract: '12 / 24 / 36 個月', install: '免拉線', router: '三頻 Wi-Fi 7（全包價）', note: '36 個月 $184／24 個月 $198／12 個月 $228・免費 7 日試用・需信用卡自動轉賬（否則 $1,500 按金）', tag: '三頻 Wi-Fi 7' },
      { provider: 'SmarTone 5G', title: '強勢之選 Wi-Fi 7（350GB）', type: '5G 免拉線', speed: '5G（首 350GB 後 FUP）', price: 158, contract: '12 / 24 / 36 個月', install: '免拉線', router: 'Wi-Fi 7（全包價）', note: '36 個月 $158／24 個月 $168／12 個月 $208・免費 7 日試用・需信用卡自動轉賬（否則 $1,500 按金）', tag: 'Wi-Fi 7 全包' },
      { provider: 'SmarTone 5G', title: '限時快閃 Wi-Fi 6（200GB）', type: '5G 免拉線', speed: '5G（首 200GB 後 FUP）', price: 118, contract: '12 / 24 / 36 個月', install: '免拉線', router: 'Wi-Fi 6（全包價）', note: '36 個月 $118／24 個月 $128／12 個月 $188・免費 7 日試用・需信用卡自動轉賬（否則 $1,500 按金）', tag: 'Wi-Fi 6 入門' },
    ],
  },
};

// ---------- 商業寬頻計劃（按公司分類） ----------
const businessCompanies = {
  hgc_biz: {
    name: 'HGC 環電商業寬頻',
    note: '基本安裝費豁免（由大廈機房拉光纖直達室內安裝 Modem）。升級 1 個固定 IP 每月 +$40；可加購 VOIP DIY 固網服務 $26／月或商業電話線。',
    plans: [
      { provider: 'HGC 環電', title: '商業 100M 光纖寬頻', type: '商業寬頻', speed: '100M', price: 118, contract: '24 個月', install: '豁免基本安裝', router: '動態 IP ×1（+$40 升級固定 IP）', note: '微型團隊、商舖 POS 系統入門首選', tag: '最平$118' },
      { provider: 'HGC 環電', title: '商業 300M 光纖寬頻', type: '商業寬頻', speed: '300M', price: 138, contract: '24 個月', install: '豁免基本安裝', router: '動態 IP ×1（+$40 升級固定 IP）', note: '小型辦公室及零售地舖適用', tag: '' },
      { provider: 'HGC 環電', title: '商業 500M 光纖寬頻', type: '商業寬頻', speed: '500M', price: 168, contract: '24 個月', install: '豁免基本安裝', router: '動態 IP ×1（+$40 升級固定 IP）', note: '中小型團隊日常文書及視像會議', tag: '' },
      { provider: 'HGC 環電', title: '商業 1000M 光纖寬頻', type: '商業寬頻', speed: '1000M', price: 198, contract: '24 個月', install: '豁免基本安裝', router: '動態 IP ×1（+$40 升級固定 IP）', note: '中小企寫字樓主流 1G 光纖', tag: '熱賣' },
      { provider: 'HGC 環電', title: '商業 2000M 光纖寬頻', type: '商業寬頻', speed: '2000M (下2000M/上1000M)', price: 248, contract: '24 個月', install: '豁免基本安裝', router: '動態 IP ×1（+$40 升級固定 IP）', note: '高流量寫字樓、跨境電商及直播團隊', tag: '極速2G' },
    ],
  },
  hkbn_biz: {
    name: '香港寬頻 HKBN 企業方案',
    note: '全港唯一三重光纖網絡備援（HKBN + 新世界 + 滙港），24 個月合約期。5000M Wi-Fi 計劃免安裝費並送 $500 麥當勞現金券；2500M 計劃包 Wi-Fi 7 Router ×1。',
    plans: [
      { provider: '香港寬頻 HKBN', title: '商業寬頻 500M 浮動 IP 計劃', type: '商業寬頻', speed: '500M', price: 138, contract: '24 個月', install: '$300 安裝費用', router: '浮動 IP', note: '平均月費 $138（24個月合約期），$300 安裝費用，適合小型工作室及商舖', tag: '入門$138' },
      { provider: '香港寬頻 HKBN', title: '商業寬頻 1000M 浮動 IP 計劃', type: '商業寬頻', speed: '1000M', price: 168, contract: '24 個月', install: '$300 安裝費用', router: '浮動 IP', note: '平均月費 $168（24個月合約期），$300 安裝費用，中小企辦公室主流之選', tag: '熱賣$168' },
      { provider: '香港寬頻 HKBN', title: '商業寬頻 2500M 浮動 IP 計劃', type: '商業寬頻', speed: '2500M', price: 228, contract: '24 個月', install: '$300 安裝費用', router: '浮動 IP・Wi-Fi 7 Router ×1', note: '平均月費 $228（24個月合約期），包 Wi-Fi 7 Router ×1，$300 安裝費用', tag: '包Wi-Fi 7' },
      { provider: '香港寬頻 HKBN', title: '商業寬頻 5000M 浮動 IP Wi-Fi 計劃', type: '商業寬頻', speed: '5000M', price: 439, contract: '24 個月', install: '免安裝費用', router: '浮動 IP・Wi-Fi 計劃・送 $500 麥當勞現金券', note: '平均月費 $439（24個月合約期），免安裝費用，附送 $500 麥當勞現金券', tag: '送$500麥當勞券' },
    ],
  },
  hkt_biz: {
    name: 'HKT 網上行商業光纖',
    note: '覆蓋全港工商大廈及舊式工廈，支援 24／36 個月彈性合約期。可加 $50／月升級 Fixed IP 固定 IP；1000M 可加 $30／月連 Wi-Fi 6 Router，2500M 可加 $60／月連 Wi-Fi 7 AI Firewall Router。',
    plans: [
      { provider: '網上行 Netvigator', title: '1000M Dynamic IP 光纖寬頻', type: '商業寬頻', speed: '1000M', price: 238, contract: '24 / 36 個月', install: '按商業地址核實', router: 'Dynamic IP（可加 $50 升級 Fixed IP／可加 $30 連 Wi-Fi 6 Router）', note: '最平月費 $238 起（24/36個月合約期），可加 $50 升級 Fixed IP，可加 $30 連 Wi-Fi 6 Router', tag: '$238起' },
      { provider: '網上行 Netvigator', title: '2500M Dynamic IP 光纖寬頻', type: '商業寬頻', speed: '2500M', price: 268, contract: '24 / 36 個月', install: '按商業地址核實', router: 'Dynamic IP（可加 $50 升級 Fixed IP／可加 $60 連 Wi-Fi 7 AI Firewall Router）', note: '最平月費 $268 起（24/36個月合約期），可加 $50 升級 Fixed IP，可加 $60 連 Wi-Fi 7 AI Firewall Router', tag: 'Wi-Fi 7 AI防火牆可選' },
    ],
  },
};

const business = {
  tips: [
    { t: '點樣估計公司需要幾多頻寬？', d: '一般建議每位員工預留 20–50Mbps。10 人辦公室用 500M 已足夠；如果成日開視像會議或上載設計檔，建議揀 1000M 或以上。' },
    { t: '固定 IP（Static IP）使唔使加錢？', d: '要架設公司伺服器、CCTV 遠端監控或 VPN 連線先需要固定 IP，HGC 加配約 +$40／月，HKT 約 +$50／月。' },
    { t: '商舖、工廈同甲級寫字樓價錢一樣嗎？', d: '唔一樣。商場、工廈同街舖會因應大廈機房及拉線難度有不同報價，提供實際商業地址即可免費核實。' },
    { t: 'SLA 保障係咩？', d: '即係服務水平協議，承諾 99.9%–99.99% 上線率及優先派工程隊搶修，確保公司運作唔會因斷網受損。' },
  ],
};

// ---------- 首頁 SEO 六大主題圖文卡片 ----------
const seoCategories = [
  {
    badge: '家居光纖',
    title: '公屋／居屋／私樓寬頻比較',
    desc: '香港公屋、居屋及私人屋苑的寬頻安裝費、公眾機房覆蓋及優惠價錢各有不同。一次過對比 HGC、HKBN 及網上行 1000M、2000M 及 2500M 光纖入屋月費，避開隱藏條款。',
    img: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=900&q=80',
    alt: '香港公屋居屋及私人屋苑家居光纖寬頻比較',
    cta: '查看全部家居寬頻計劃 →',
    href: 'plans.html',
  },
  {
    badge: '村屋／免拉線',
    title: '村屋／5G 家居寬頻',
    desc: '住村屋、唐樓或者舊樓冇光纖入屋？3HK 5G 家居寬頻低至 $88／月免拉線插電即用，另有網上行、HKBN 及 HGC 村屋 1000M／2000M／2500M 光纖入屋方案。',
    img: 'img-village.jpg',
    alt: '香港村屋光纖及 5G Router 家居寬頻方案',
    cta: '查看村屋／5G 寬頻計劃 →',
    href: '5g-village.html',
  },
  {
    badge: '企業專線',
    title: '商業寬頻及公司上網',
    desc: '專為香港寫字樓、地舖、工廈及網店而設的商業光纖寬頻。比較 HGC（$118 起）、HKBN 企業（$138 起）及 HKT 商業光纖的固定 IP、電話套餐及 SLA 保障。',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    alt: '香港寫字樓商舖工廈商業光纖寬頻報價',
    cta: '查看商業寬頻計劃 →',
    href: 'business.html',
  },
  {
    badge: '新盤限定',
    title: '新建屋苑入伙寬頻優惠',
    desc: '新落成公屋、居屋、簡約公屋及私樓入伙（包括裕興苑、雋東邨、啟盈苑、錦柏苑、麗玥苑等），各大電訊商均推出「新樓專享價」。HGC 新入伙 2000M 光纖低至 $75／月送 Wi-Fi 7 路由器。',
    img: 'img-new-estate.jpg',
    alt: '香港新建公屋居屋起樓及新入伙屋苑寬頻優惠',
    cta: '查看新建屋苑入伙優惠 →',
    href: 'new-estates.html',
  },
  {
    badge: '實用指南',
    title: '寬頻格價及轉台攻略文章',
    desc: '合約就快到期點樣續約最著數？1000M 同 2500M 實際差幾遠？Wi-Fi 7 路由器點揀先唔會浪費網速？精選香港人最關心的寬頻避伏貼士及轉台教學。',
    img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
    alt: '香港家居寬頻格價續約轉台及路由器攻略文章',
    cta: '閱讀寬頻攻略文章 →',
    href: 'guides.html',
  },
  {
    badge: '5G 流動數據',
    title: '手機 PLAN 上台／轉台比較',
    desc: '整合全港主要流動網絡商 5G 月費計劃，由高性價比入門 Plan 到大數據及中港澳大灣區漫遊 Plan 一目了然，助你輕鬆攜號轉台。',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    alt: '香港 5G 手機上台及攜號轉台月費計劃比較',
    cta: '查看手機 PLAN 計劃 →',
    href: 'mobile.html',
  },
];

// ---------- 新建屋苑入伙優惠 ----------
const newEstates = {
  estatesList: [
    '裕興苑',
    '雋東邨',
    '啟盈苑',
    '啟德世運道簡約公屋',
    '錦柏苑',
    '宏緻苑',
    '盛緻苑',
    '滿田邨',
    '鴻鵠台',
    '古雋邨',
    '鳳凰嶺邨',
    '馬鞍山恆光街簡約公屋',
    '駱啟都會（樂啟樓／樂真樓／樂啟軒）',
    '長沙灣麗玥苑',
  ],
  featured: [
    { name: '啟德新發展區屋苑', district: '九龍東', type: '私樓／新居屋', offer: '多台已鋪設 2000M／2500M 光纖，享新樓豁免安裝費及路由器優惠', status: '接受預約' },
    { name: '日出康城最新期數', district: '將軍澳', type: '私人屋苑', offer: '入伙專享月費折扣，最快 3–5 個工作天完成光纖拉線', status: '熱烈登記' },
    { name: '北部都會區／粉嶺北新盤', district: '新界北', type: '公屋／居屋／私樓', offer: '新入伙特惠價，可提早鎖定早鳥優惠', status: '接受預約' },
    { name: '屯門／元朗新落成屋苑', district: '新界西', type: '私樓／新居屋', offer: '2000M 入伙限定價，合約期內豁免搬遷費一次', status: '接受預約' },
  ],
  plans: [
    { provider: '香港寬頻 HKBN', title: '新建屋苑入伙優惠：2×1000M 雙連接光纖（36個月）', type: '新建屋苑', speed: '2×1000M (雙連接)', price: 75, contract: '36 個月', install: '豁免（價值 $680）', router: '送 TP-Link Archer BE220 Wi-Fi 7 + 12個月 myTV SUPER + 家居電話', note: '包主線＋1000M雙連接副線（共2×1000M）、TP-Link BE220 Wi-Fi 7 路由器、12個月 myTV SUPER 基本版（智能電視版）、36個月家居電話及最多 365 日延遲生效日', tag: 'HKBN入伙$75' },
    { provider: '網上行 Netvigator', title: '新建屋苑入伙優惠：1000M 獨享光纖連路由器（36個月）', type: '新建屋苑', speed: '1000M', price: 78, contract: '36 個月', install: '免安裝費', router: '送 Wi-Fi 路由器', note: '新建屋苑新入伙專屬 1000M 獨享光纖優惠，豁免安裝費並包 Wi-Fi 路由器', tag: '網上行入伙$78' },
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（36個月）', type: '新建屋苑', speed: '2000M (2G)', price: 75, contract: '36 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: 'HGC入伙$75' },
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（24個月）', type: '新建屋苑', speed: '2000M (2G)', price: 99, contract: '24 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: '短約入伙' },
  ],
};

// ---------- 寬頻攻略文章索引（共 28 篇獨立 SEO 專頁） ----------
const guideArticles = [
  {
    "slug": "article-hkbn-vs-hkt-business-2026",
    "legacyId": "hkbn-vs-hkt-business-2026",
    "category": "娛樂組合、商業與手機",
    "tag": "商業寬頻大比拼",
    "date": "2026年12月8日",
    "readTime": "約 7 分鐘閱讀",
    "title": "香港寬頻 HKBN vs 網上行 HKT 商業寬頻 2026 大比拼｜最新月費詳情、固定 IP 及 Wi-Fi 7 AI 防火牆全解析",
    "summary": "2026 年香港寬頻（HKBN）與網上行（HKT）商業寬頻各有鮮明優勢：HKBN 24 個月企業方案性價比極高，500M 平均 $138、1000M 平均 $168、2500M 平均 $228 包 Wi-Fi 7 Router ×1、5000M 平均 $439 免安裝費兼送 $500 麥當勞現金券；HKT 網上行 1000M $238 起、2500M $268 起（24／36 個月），覆蓋全港舊式工廈及商舖，並可加 $50 升級 Fixed IP 或加 $60 配 Wi-Fi 7 AI Firewall Router。"
  },
  {
    "slug": "article-5g-vs-fiber-gaming-2026",
    "legacyId": "5g-vs-fiber-gaming-2026",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "5G打機與實測",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "5G 家居寬頻好唔好？2026 5G Wi-Fi 打機延遲（Ping/Jitter）、優缺點與光纖入屋對比全解析",
    "summary": "5G 家居寬頻（5G Wi-Fi）最大優點係免拉線、插電即用、搬屋可帶走及打破村屋／唐樓光纖限制（月費低至 $88 起）；但由於經無線電波傳送，室內速度（約 100–500Mbps）及打機延遲（Ping 值約 20–50ms）會受牆壁阻隔、天氣及基站繁忙度影響。手遊及日常煲劇完全勝任，硬核 PC 射擊競技玩家則建議優先選光纖入屋。"
  },
  {
    "slug": "article-hkbn-vs-hgc-2026",
    "legacyId": "hkbn-vs-hgc-2026",
    "category": "格價避伏與合約條款",
    "tag": "HKBN vs HGC",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "香港寬頻 HKBN vs HGC 環電 2026 大比拼：月費、平均價、Wi-Fi 7 路由器及合約彈性全面對比",
    "summary": "2026 年香港寬頻（HKBN）與 HGC 環電各有鮮明優勢：追求最低公居屋入門價（1000M $75）、12 個月超短約（$109–$179）或新建屋苑 2000M $75 連華為 Wi-Fi 7 一體機首選 HGC；重視八成速度保證、送月費平均 $89.8（1000M）／平均 $129（2500M）、$1,000 惠康券或 Disney+／Netflix／myTV SUPER 娛樂組合則首選 HKBN。"
  },
  {
    "slug": "article-fiber-isp-comparison-2026",
    "legacyId": "fiber-isp-comparison-2026",
    "category": "格價避伏與合約條款",
    "tag": "四大電訊商比較",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "2026 光纖寬頻上網邊間好？HKBN、HGC、網上行 Netvigator 及有線寬頻 i-CABLE 四大供應商全面比較",
    "summary": "2026 年香港四大固網光纖供應商各有清晰定位：公居屋追求全場最低月費首選有線寬頻 i-CABLE（1000M $68 起）或 HGC 環電（1000M $75 起）；追求平均月費抵玩兼送 Wi-Fi 7／娛樂組合選香港寬頻 HKBN（1000M 平均 $89.8／2500M 平均 $129）；重視海外打機低延遲及全港最高覆蓋選網上行 Netvigator（1000M $108 連 Huawei Wi-Fi 7／2500M $149 起）。"
  },
  {
    "slug": "article-hkbn-review-2026",
    "legacyId": "hkbn-review-2026",
    "category": "格價避伏與合約條款",
    "tag": "供應商實評",
    "date": "2026年12月8日",
    "readTime": "約 5 分鐘閱讀",
    "title": "香港寬頻好唔好？2026 HKBN 服務評價、八成速度保證、優缺點分析與最新計劃全覽",
    "summary": "香港寬頻（HKBN）擁有覆蓋全港逾 230 萬住戶嘅自建光纖入屋（FTTH）網絡，2026 年最大賣點係送月費後平均月費極具競爭力（1000M 平均 $89.8、2500M 短約平均 $129）、全線豁免安裝費、設有「八成速度保證」及 365 天彈性生效日期；缺點則是優惠僅限指定屋苑，以及舊客合約到期前須主動格價避免續約加價。"
  },
  {
    "slug": "article-5g-4-providers-2026",
    "legacyId": "5g-4-providers-2026",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "2026 5G全比較",
    "date": "2026年12月8日",
    "readTime": "約 8 分鐘閱讀",
    "title": "2026 香港 5G 家居寬頻（5G Wi-Fi）四大供應商終極比較｜3HK vs CSL vs SmarTone vs CMHK 最新月費表",
    "summary": "2026 年香港 5G 家居寬頻（5G Wi-Fi）由 3HK、CSL、SmarTone 及 CMHK 四大電訊商提供，全部免拉線插電即用。追求最低月費、Router 完約免還及無限轉地址首選 3HK（$88 起＋7 日試用）；需要 12 個月超短約或淨 SIM 選 SmarTone（$98／$188 起）；入門租用 Wi-Fi 7 選 CMHK（$88 起）；重視市區穩定及門市自取優惠選 CSL（$108 起）。"
  },
  {
    "slug": "article-2500m-showdown-2026",
    "legacyId": "2500m-showdown-2026",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "2500M大比拼",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "2026 香港 2500M 光纖寬頻大比拼：HKBN 平均 $129、HGC $139、網上行 $149 邊間最抵？",
    "summary": "2026 年 2500M 極速光纖月費已大幅回落至貼近傳統 1000M 水平：香港寬頻 HKBN 24 個月短約豁免 3 個月後平均只需 $129／月（送 TP-Link BE230 Wi-Fi 7）；HGC 環電 36 個月 $139／月（送 TP-Link Deco BE25 Wi-Fi 7 Mesh 系統）；網上行 Netvigator 36 個月 $149／月起（包 Now TV 組合及免搬遷費）。"
  },
  {
    "slug": "article-hgc-review-2026",
    "legacyId": "hgc-review-2026",
    "category": "格價避伏與合約條款",
    "tag": "供應商實評",
    "date": "2026年12月8日",
    "readTime": "約 5 分鐘閱讀",
    "title": "HGC 寬頻好唔好？2026 HGC 環電寬頻真實評價、優缺點分析與最新計劃全覽",
    "summary": "HGC 環電寬頻（前稱和記寬頻）擁有獨立自家光纖入屋網絡，2026 年最大優勢係性價比極高（公居屋 1000M $75 起、私樓包機 $89、2500M 連 Wi-Fi 7 Mesh $139、新建屋苑 2000M $75）兼設罕見 12 個月短約，熱線接通及維修效率亦顯著提升；缺點係不設實體門市及部分包機合約期為 39 個月。"
  },
  {
    "slug": "article-2026-new-estate-guide",
    "legacyId": "2026-new-estate-guide",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "2026新入伙攻略",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "2026 新入伙寬頻指南：HKBN $75 2×1000M、網上行 $78、HGC $75 三大新樓優惠與「先安裝、後生效」全攻略",
    "summary": "2026 年三大電訊商齊推新建屋苑入伙破底價：香港寬頻 HKBN $75／月（36 個月 2×1000M 雙連接＋TP-Link BE220 Wi-Fi 7＋12 個月 myTV SUPER＋家居電話＋最多 365 日延遲生效）、網上行 Netvigator $78／月（36 個月 1000M＋Wi-Fi Router）、HGC 環電 $75／月（36 個月 2000M＋Wi-Fi 7 一體機），全部免 $680 安裝費並支援「先安裝、後生效」。"
  },
  {
    "slug": "article-hgc-huawei-wifi7-all-in-one",
    "legacyId": "hgc-huawei-wifi7-all-in-one",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "設備實測",
    "date": "2026年12月8日",
    "readTime": "約 6 分鐘閱讀",
    "title": "HGC 新入伙 2000M 寬頻送華為 Wi-Fi 7 一體機評測：光貓路由二合一 5 大優勢與弱電箱實測",
    "summary": "HGC 新建屋苑 2000M 光纖計劃（$75／月免安裝費）配備華為新一代「光纖數據機（ONT）＋ Wi-Fi 7 路由器」二合一網關，將傳統兩部機簡化為一部機、只需一個電插座，極度適合空間緊絀嘅新居屋及公屋弱電箱。連接機身 2.5GE 網口有線實測下載可達 ~1,900+ Mbps、Ping 值僅 3–5ms。"
  },
  {
    "slug": "article-hkbn-renewal",
    "legacyId": "hkbn-renewal-price-hike",
    "category": "續約與 Cut 台攻略",
    "tag": "HKBN續約攻略",
    "date": "2026年12月8日",
    "readTime": "約 5 分鐘閱讀",
    "title": "HKBN 續約加價點算？2026 香港寬頻續約加價原因、挽留部談判及轉台慳錢實戰",
    "summary": "香港寬頻（HKBN）舊客續約首輪報價通常較新客貴 $40–$60／月。最有效做法係喺合約到期前 45 至 60 日先查詢同屋苑轉台底價（例如 i-CABLE 公居屋 $68 起、HGC $75 起或網上行 $108 連 Wi-Fi 7），再於到期前至少 30 日正式提交終止服務通知觸發挽留部（Retention）跟進，否則直接預約新台零斷網轉台。"
  },
  {
    "slug": "article-netvigator-cut",
    "legacyId": "netvigator-termination-guide",
    "category": "續約與 Cut 台攻略",
    "tag": "Cut台流程",
    "date": "2026年12月7日",
    "readTime": "約 5 分鐘閱讀",
    "title": "網上行 Cut 台流程全攻略 2026：終止合約步驟、30 日通知期計算及還機地址",
    "summary": "辦理網上行（Netvigator）Cut 台必須於合約到期日前至少 30 日提交申請（例如 6 月 30 日到期，最遲 5 月 31 日通知），否則會按無合約正價收費。可經 My HKT 網上表格、致電 1000 熱線或親臨門市辦理，完約後 14 至 30 日內交還 Modem 並保留收據。"
  },
  {
    "slug": "article-hgc-renewal-cut",
    "legacyId": "hgc-renewal-cut",
    "category": "續約與 Cut 台攻略",
    "tag": "HGC續約Cut台",
    "date": "2026年12月6日",
    "readTime": "約 4 分鐘閱讀",
    "title": "HGC 環電寬頻續約及 Cut 台指南 2026：通知期、還機程序與 12 個月短約比較",
    "summary": "HGC 環電寬頻終止服務同樣設有 30 日通知期，建議於合約期滿前 35 日致電客戶服務熱線或透過網上表格申請。若屬短期租客，HGC 提供市場罕見嘅 12 個月短約寬頻（1000M $149／2000M $179），比長約提前解約罰款更划算。"
  },
  {
    "slug": "article-switch-timeline",
    "legacyId": "switch-isp-timeline",
    "category": "續約與 Cut 台攻略",
    "tag": "轉台時間表",
    "date": "2026年12月5日",
    "readTime": "約 4 分鐘閱讀",
    "title": "寬頻轉台唔斷網時間表 2026：合約到期前幾耐申請最安全？新舊線無縫交接教學",
    "summary": "寬頻轉台做到「零斷網」嘅核心原則係「新線安裝並測試暢通後，先正式停舊線」。建議合約到期前 60–90 日先鎖定新台轉台優惠，到期前 30–35 日向舊台提交終止通知，到期前 5–7 日安排新台師傅上門拉線，新舊線重疊幾日即可無縫交接。"
  },
  {
    "slug": "article-hidden-terms",
    "legacyId": "compare-hidden-terms",
    "category": "格價避伏與合約條款",
    "tag": "格價必讀",
    "date": "2026年12月4日",
    "readTime": "約 5 分鐘閱讀",
    "title": "香港家居寬頻點揀最抵？比較月費以外必睇 4 大隱藏條款與平均月費計法",
    "summary": "計算寬頻真實成本嘅標準公式為：（月費 × 實付月數 ＋ 安裝費 － 現金券／回贈）÷ 總合約月數。例如 $98／月簽 36 個月送 3 個月，平均月費為 $89.8；若一個 $85 計劃要收 $680 安裝費，攤分 24 個月實際月費高達 $113.3。"
  },
  {
    "slug": "article-router-loan-vs-gift",
    "legacyId": "router-loan-vs-gift",
    "category": "格價避伏與合約條款",
    "tag": "設備條款",
    "date": "2026年12月3日",
    "readTime": "約 4 分鐘閱讀",
    "title": "寬頻送路由器係「送斷」定「免費借用」？完約還機規則與遺失賠償避伏指南",
    "summary": "電訊商附送路由器分為「永久送贈（Gift）」與「合約期內免費借用／租用（Loan）」兩種。屬「永久送贈」者完約後無需歸還；屬「免費借用」者終止服務時必須連同原廠火牛及配件一併交還，否則會被收取設備賠償費。"
  },
  {
    "slug": "article-relocation-clause",
    "legacyId": "relocation-clause",
    "category": "格價避伏與合約條款",
    "tag": "租客必讀",
    "date": "2026年12月2日",
    "readTime": "約 4 分鐘閱讀",
    "title": "寬頻搬遷費及「新址無覆蓋」解約條款全解析（香港租客簽約必讀）",
    "summary": "租客申請寬頻最怕中途搬屋被罰剩餘月份月費。簽約時應優先揀選「合約期內豁免搬遷費一次」或「12 個月短約」計劃；若新搬入地址（如偏遠村屋或舊唐樓）證實該電訊商完全無光纖覆蓋，一般可憑新租約及住址證明申請豁免提前解約罰款。"
  },
  {
    "slug": "article-street-booth-vs-online",
    "legacyId": "street-booth-vs-online",
    "category": "格價避伏與合約條款",
    "tag": "報價渠道",
    "date": "2026年12月1日",
    "readTime": "約 4 分鐘閱讀",
    "title": "寬頻街站、官網定格價平台報價更平？點樣核實真實優惠唔被誤導",
    "summary": "香港電訊商官網多數只列「標準零售價」，而針對特定屋苑嘅促銷折扣、額外送月費或超市禮券回贈，通常會下放予街站及授權格價平台。透過格價平台可一次過並排比較 HGC、HKBN、網上行及 i-CABLE 底價，並保留文字報價紀錄作保障。"
  },
  {
    "slug": "article-1000m-vs-2500m",
    "legacyId": "speed-1000m-vs-2500m",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "速度實測",
    "date": "2026年11月30日",
    "readTime": "約 6 分鐘閱讀",
    "title": "1000M、2000M 定 2500M 夠用？2026 香港家庭網速實測與 2.5G 硬件配搭攻略",
    "summary": "1–3 人一般家庭睇 4K 影片及視像會議，1000M 光纖已非常充裕；4 人以上家庭、經常下載 PS5／PC 大型遊戲或使用 NAS 雲端備份則適合 2000M／2500M。要發揮 2500M 實力，必須同時配備 Cat 6 以上網線及設 2.5G WAN 接口嘅 Wi-Fi 7 路由器。"
  },
  {
    "slug": "article-wifi6-vs-wifi7",
    "legacyId": "wifi6-vs-wifi7",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "路由器攻略",
    "date": "2026年11月28日",
    "readTime": "約 5 分鐘閱讀",
    "title": "Wi-Fi 6 vs Wi-Fi 7 路由器分別大唔大？2026 香港高密度屋苑 Router 選購指南",
    "summary": "喺香港高密度屋苑（上下左右幾十個 Wi-Fi 訊號互相干擾），Wi-Fi 7 路由器憑藉 MLO（多重連接模式）可同時結合 5GHz 與 6GHz 頻段傳輸，即使使用 1000M 寬頻，打機 Ping 值穩定度同抗干擾能力亦明顯勝過傳統 Wi-Fi 6。"
  },
  {
    "slug": "article-dual-1000m-vs-2000m",
    "legacyId": "dual-1000m-vs-2000m",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "雙線技術",
    "date": "2026年11月25日",
    "readTime": "約 4 分鐘閱讀",
    "title": "2×1000M 雙線寬頻同單線 2000M／2500M 有咩分別？打機、WFH 雙線分流實測",
    "summary": "「2×1000M 雙線寬頻」係由光纖 Modem 輸出兩條獨立 1000M 寬頻線路（各自擁有獨立 IP），一條專供打機／WFH 電腦、另一條供全家睇片及手機使用，物理隔離互不搶頻寬；而「單線 2500M」則單一裝置最高可達 2.5Gbps 下載速度。"
  },
  {
    "slug": "article-mesh-wall-fix",
    "legacyId": "mesh-wall-fix",
    "category": "網速實測與 Wi-Fi 7 設備",
    "tag": "穿牆改善",
    "date": "2026年11月22日",
    "readTime": "約 4 分鐘閱讀",
    "title": "屋企 Wi-Fi 成日斷線／尾房收唔到？香港主力牆穿牆解決方案及 Mesh 擺位教學",
    "summary": "香港住宅普遍採用鋼筋混凝土主力牆（尤其廚廁及走廊位置），5GHz 高速 Wi-Fi 訊號穿過兩幅主力牆後會衰減超過 70%。解決方法唔係買「穿牆王」高功率單機，而係使用 2 部 Mesh Wi-Fi 系統，將副機放喺走廊口或房間視線可及位置作中繼。"
  },
  {
    "slug": "article-public-housing-transfer",
    "legacyId": "public-housing-broadband-transfer",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "公屋寬頻攻略",
    "date": "2026年12月5日",
    "readTime": "約 4 分鐘閱讀",
    "title": "公屋寬頻轉名及調遷全攻略：戶主轉名手續、轉名定重新申請更著數？",
    "summary": "如果現有公屋寬頻合約已到期或剩餘不足 2 個月，直接 Cut 舊約再用同住家人名義「新登記」通常最著數，可享公居屋 1000M 低至 $68–$75／月免安裝費優惠；若合約仍剩大半年以上，則應辦理「服務轉名（Transfer of Ownership）」避免提前解約罰款。"
  },
  {
    "slug": "article-new-estate-guide",
    "legacyId": "new-estate-broadband-guide",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "新樓入伙",
    "date": "2026年11月26日",
    "readTime": "約 4 分鐘閱讀",
    "title": "新建屋苑及簡約公屋收樓寬頻全攻略：提早鎖定早鳥價及裝修藏線貼士",
    "summary": "新建屋苑及簡約公屋入伙初期，電訊商為搶佔市佔率往往推出全場最平「新入伙限定價」（例如 HGC 新建屋苑專屬 2000M 光纖低至 $75／月連 Wi-Fi 7 路由器及免安裝費）。收樓裝修前應於大門弱電箱預留雙電源插座及全屋 Cat 6 暗線。"
  },
  {
    "slug": "article-village-fiber-guide",
    "legacyId": "village-house-fiber-installation",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "村屋光纖工程",
    "date": "2026年12月8日",
    "readTime": "約 7 分鐘閱讀",
    "title": "村屋光纖寬頻覆蓋全攻略 2026｜光纖分線箱距離、地底暗喉／飛線／滿 Port 工程做法詳解",
    "summary": "即使同一條村已有電訊商光纖主幹（「有網絡」），亦唔代表每間村屋都能直接安裝（「有覆蓋」）。關鍵取決於村屋與戶外光纖分線箱（DP Box）嘅距離（50米內通常免額外費、50–100米視乎環境、超過100米或須數百至數千元工程報價），以及地底暗喉是否淤塞、經過他人土地或私家路路權、光纖箱有冇「滿 Port」四大工程條件。"
  },
  {
    "slug": "article-5g-broadband-review",
    "legacyId": "5g-home-broadband-review",
    "category": "公居屋、新樓與村屋 5G",
    "tag": "5G寬頻評測",
    "date": "2026年12月3日",
    "readTime": "約 5 分鐘閱讀",
    "title": "5G 家居寬頻深度評測 2026：3HK 5G 免拉線速度實測、FUP 限制及 7 日試用技巧",
    "summary": "3HK 5G 家居寬頻月費低至 $88／月（免拉線插電即用），接收良好位置下載速度普遍達 150–500Mbps。用爆首 300GB／500GB 全速數據後仍享 4.5G 最高 100Mbps 無限上網，另設 $168 Wi-Fi 7 真無限不降速版及 7 日試用保障。"
  },
  {
    "slug": "article-entertainment-bundles",
    "legacyId": "entertainment-bundles",
    "category": "娛樂組合、商業與手機",
    "tag": "娛樂組合比較",
    "date": "2026年12月8日",
    "readTime": "約 5 分鐘閱讀",
    "title": "寬頻連 Disney+、Netflix、HBO Max 定 myTV SUPER 邊款最抵？2026 娛樂組合逐個計",
    "summary": "如果你本身有訂閱 Disney+、Netflix、HBO Max、愛奇藝或 KKBOX，直接揀「寬頻＋娛樂平台組合套餐」通常比單獨訂閱慳 $30–$60／月。例如 HKBN 組合二（$128 × 36 個月送 3 個月，平均 $118／月）同時包 1000M 光纖、Wi-Fi 7 Router、36 個月 myTV SUPER 及 12 個月 Disney+。"
  },
  {
    "slug": "article-business-broadband-guide",
    "legacyId": "business-broadband-guide",
    "category": "娛樂組合、商業與手機",
    "tag": "商業寬頻攻略",
    "date": "2026年12月8日",
    "readTime": "約 7 分鐘閱讀",
    "title": "2026 香港商業寬頻終極指南：寫字樓、商舖 POS 及工廈拉線、固定 IP 與 SLA 專線全解析",
    "summary": "商業地址（寫字樓、商舖、餐廳 POS、工廈）必須申請商業寬頻，核心優勢在於支援固定 IP（Fixed IP）作 VPN／CCTV／伺服器連線、企業級路由優先權、商業固網電話整合及 SLA 優先搶修保障。2026 入門首選 HGC（$118 起免基本安裝）或 HKBN（500M $138／1000M $168／2500M $228 包 Wi-Fi 7），重視工廈覆蓋及防火牆選 HKT（1000M $238 起／2500M $268 起）。"
  }
];

// ---------- 3HK 5G／4.5G 手機上台 PLAN ----------
const threehkMobilePlans = [
  {
    provider: '3HK 5G',
    title: '3HK 5G 100GB 本地＋10GB 內地澳門＋社交媒體組合（36個月）',
    type: '中港澳計劃',
    data: '100GB 本地 5G（其後無限 1Mbps）',
    price: 105,
    contract: '36 個月',
    admin: '免行政費',
    roam: '10GB 內地澳門數據・送 50 分鐘內地通話・送內地號碼',
    note: '免行政費・送 50 分鐘內地通話及內地號碼・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）',
    tag: '100GB+內地號碼',
  },
  {
    provider: '3HK 5G',
    title: '3HK 5G 中港澳三地共用 70GB 計劃（24個月）',
    type: '中港澳計劃',
    data: '70GB 中港澳共用 5G（其後無限 1Mbps）',
    price: 158,
    contract: '24 個月',
    admin: '免行政費',
    roam: '中港澳 70GB 共用・包 50 分鐘內地澳門通話',
    note: '中港澳三地共用 70GB 5G 數據（其後無限 1Mbps）・包 50 分鐘內地澳門通話・免行政費',
    tag: '中港澳70GB',
  },
  {
    provider: '3HK 5G',
    title: '3HK 4.5G 20GB 本地計劃（24個月）',
    type: '4.5G計劃',
    data: '20GB 本地（其後無限 128Mbps）',
    price: 58,
    contract: '24 個月',
    admin: '免行政費',
    roam: '本地 4.5G 計劃',
    note: '24 個月合約・本地 20GB 數據其後 128Mbps 任用・免行政費',
    tag: '4.5G 20GB',
  },
  {
    provider: '3HK 5G',
    title: '3HK 4.5G 10GB 本地計劃（24個月）',
    type: '4.5G計劃',
    data: '10GB 本地（其後無限 128Mbps）',
    price: 48,
    contract: '24 個月',
    admin: '免行政費',
    roam: '本地 4.5G 計劃',
    note: '24 個月合約・本地 10GB 數據其後 128Mbps 任用・免行政費',
    tag: '4.5G 入門$48',
  },
  {
    provider: '3HK 5G',
    title: '3HK 5G 30GB 本地＋3GB 內地澳門＋社交媒體組合（24個月）',
    type: '中港澳計劃',
    data: '30GB 本地 5G（其後無限 1Mbps）',
    price: 78,
    contract: '24 個月',
    admin: '免行政費',
    roam: '3GB 內地澳門數據・包社交媒體組合',
    note: '24 個月合約・免行政費・包 3GB 內地澳門數據・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）',
    tag: '30GB+15大App免扣',
  },
  {
    provider: '3HK 5G',
    title: '3HK 5G 120GB 本地＋6GB 內地澳門＋社交媒體組合（36個月）',
    type: '中港澳計劃',
    data: '120GB 本地 5G（其後無限 1Mbps）',
    price: 118,
    contract: '36 個月',
    admin: '免行政費',
    roam: '6GB 內地澳門數據・送 40 分鐘內地通話・送內地號碼',
    note: '36 個月合約・免行政費・送 40 分鐘內地通話及內地號碼・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）',
    tag: '120GB+內地號碼',
  },
  {
    provider: '3HK 5G',
    title: '3HK 5G 60GB 本地＋4GB 內地澳門＋社交媒體組合（36個月）',
    type: '中港澳計劃',
    data: '60GB 本地 5G（其後無限 1Mbps）',
    price: 88,
    contract: '36 個月',
    admin: '免行政費',
    roam: '4GB 內地澳門數據・送 20 分鐘內地通話',
    note: '36 個月合約・免行政費・送 20 分鐘內地通話・包社交媒體組合（15大熱門 App 任用數據不扣本身數據：YouTube、Netflix、Disney+、Apple TV、HMVOD、myTV SUPER、Facebook、Instagram、WhatsApp、抖音、WeChat、Signal、LINE 等）',
    tag: '60GB+15大App免扣',
  },
];

// ---------- HGC Mobile 5G 手機上台 PLAN ----------
const hgcMobilePlans = [
  {
    provider: 'HGC Mobile',
    title: 'HGC Mobile 5G 30GB 本地＋4GB 內地澳門＋任用社交組合（30個月・免 6 個月）',
    type: '中港澳計劃',
    data: '30GB 本地 5G（其後 1M 無限上網）',
    avgPrice: 78.4,
    price: 98,
    origLabel: '原價 HK$98／月 × 30個月（免第10, 12, 14, 16, 18, 20個月共 6 個月月費）',
    contract: '30 個月',
    admin: '免 $28 行政費',
    roam: '每月 4GB 內地／澳門數據 + 每月 10 分鐘內地／澳門通話',
    note: '簽約 30 個月免 6 個月月費（第 10, 12, 14, 16, 18, 20 個月），平均月費 $78.4・免 $28 行政費・每月 3,000 分鐘本地通話＋額外每月 10 分鐘內地通話・送每月 4GB 內地／澳門數據及 10 分鐘內地／澳門通話・送任用社交組合*（YouTube、Netflix、Disney+、Apple TV、hmvod、myTV SUPER、Facebook、Instagram、WhatsApp、WeChat、Signal、LINE、Zoom、Teams、抖音共 15 個 Apps，不包括下載）',
    tag: '免6個月・平均$78.4',
  },
];

// ---------- SmarTone 5G／4.5G 手機上台 PLAN ----------
const smartoneMobilePlans = [
  {
    provider: 'SmarTone',
    title: 'SmarTone 5G 30GB 轉台計劃（30個月・平均 $99）',
    type: '中港澳計劃',
    data: '5G 30GB（其後 1Mbps 任用）',
    avgPrice: 99,
    price: 119,
    origLabel: '原價 HK$119／月（已計推薦人／受薦人回贈後平均 $99）',
    contract: '30 個月',
    admin: '按計劃條款核實',
    roam: '送 2GB 中澳數據',
    note: '指定網絡商轉台優惠・送 2GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1（20,000 The Point 積分／每月額外 1GB 中澳數據／4日亞太漫遊數據／每月額外 10GB 5G 本地數據）',
    tag: '平均$99・5G 30GB',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 5G 60GB 轉台計劃（30個月・平均 $139）',
    type: '中港澳計劃',
    data: '5G 60GB（其後 1Mbps 任用）',
    avgPrice: 139,
    price: 159,
    origLabel: '原價 HK$159／月（已計推薦人／受薦人回贈後平均 $139）',
    contract: '30 個月',
    admin: '按計劃條款核實',
    roam: '送 4GB 中澳數據',
    note: '指定網絡商轉台優惠・送 4GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1',
    tag: '平均$139・5G 60GB',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 5G 110GB 轉台計劃（36個月・平均 $187）',
    type: '中港澳計劃',
    data: '5G 110GB（其後 1Mbps 任用）',
    avgPrice: 187,
    price: 204,
    origLabel: '原價 HK$204／月（已計推薦人／受薦人回贈後平均 $187）',
    contract: '36 個月',
    admin: '按計劃條款核實',
    roam: '每月 4GB 中澳數據',
    note: '指定網絡商轉台優惠・每月 4GB 中澳數據・一田會員另享 5G 主 SIM 額外禮遇 4 選 1',
    tag: '平均$187・5G 110GB',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 5G 110GB 中澳通話轉台計劃（36個月・平均 $234）',
    type: '中港澳計劃',
    data: '5G 110GB（其後 1Mbps 任用）',
    avgPrice: 234,
    price: 251,
    origLabel: '原價 HK$251／月（已計推薦人／受薦人回贈後平均 $234）',
    contract: '36 個月',
    admin: '按計劃條款核實',
    roam: '每月 10GB 中國／澳門數據 + 200 分鐘中澳漫遊通話',
    note: '指定網絡商轉台優惠・每月 10GB 中國／澳門數據・200 分鐘中國／澳門漫遊通話・無限本地通話・一田會員另享 5G 主 SIM 額外禮遇 4 選 1',
    tag: '平均$234・中澳10GB',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 4.5G 全速 20GB 月費計劃（24個月）',
    type: '4.5G計劃',
    data: '4.5G 全速 20GB（其後 FUP 任用）',
    price: 158,
    contract: '24 個月',
    admin: '另加 $18／月行政費（合資格現有客戶減 $18）',
    roam: '4,000 分鐘本地通話',
    note: '4.5G 全速數據 20GB（其後 FUP 任用）・4,000 分鐘通話・24 個月合約（另加 $18／月行政費，合資格現有客戶開新線減 $18／月）',
    tag: '4.5G 全速20GB',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 4.5G 最高 42Mbps 14GB 月費計劃（30個月）',
    type: '4.5G計劃',
    data: '最高 42Mbps・14GB（其後 FUP 任用）',
    price: 100,
    contract: '30 個月',
    admin: '免 $18 行政費',
    roam: '1GB 中澳數據・無限通話',
    note: '最高 42Mbps・14GB（其後 FUP 任用）・1GB 中澳數據・無限通話・免 $18 行政費・30 個月合約',
    tag: '42Mbps 14GB・免行政費',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 4.5G 最高 42Mbps 15GB 月費計劃（30個月）',
    type: '4.5G計劃',
    data: '最高 42Mbps・15GB（其後 2Mbps 任用）',
    price: 79,
    contract: '30 個月',
    admin: '免 $18 行政費',
    roam: '1GB 中澳數據・無限通話',
    note: '最高 42Mbps・15GB（其後 2Mbps 任用）・1GB 中澳數據・無限通話・免 $18 行政費・30 個月合約',
    tag: '42Mbps 15GB・免行政費',
  },
  {
    provider: 'SmarTone',
    title: 'SmarTone 4.5G 最高 42Mbps 10GB 月費計劃（24個月）',
    type: '4.5G計劃',
    data: '最高 42Mbps・10GB（其後 128kbps 任用）',
    price: 79,
    contract: '24 個月',
    admin: '免 $18 行政費',
    roam: '無限通話',
    note: '最高 42Mbps・10GB（其後 128kbps 任用）・無限通話・免 $18 行政費・24 個月合約',
    tag: '42Mbps 10GB・免行政費',
  },
];

// ---------- 手機上台 PLAN（SmarTone ＋ HGC Mobile ＋ 3HK 5G/4.5G ＋ CMHK 5G 優惠） ----------
const mobilePlans = [
  ...threehkMobilePlans,
  {
    provider: '中國移動香港 CMHK',
    title: '5G 本地 30GB 計劃（24個月）',
    type: '5G計劃',
    data: '30GB（其後無限 1Mbps）',
    price: 98,
    contract: '24 個月',
    admin: '豁免 $18 行政費',
    roam: '2GB 中國／澳門數據',
    note: '24 個月合約・無限本地通話・包 2GB 中國／澳門漫遊數據・豁免 $18 行政費',
    tag: '本地入門$98',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 本地 50GB 計劃（36個月・免 6 個月）',
    type: '5G計劃',
    data: '50GB（其後無限 5Mbps）',
    avgPrice: 107.5,
    price: 129,
    origLabel: '原價 HK$129／月（豁免 6 個月月費）',
    contract: '36 個月',
    admin: '豁免 $18 行政費',
    roam: '9GB 中國／澳門數據',
    note: '簽 36 個月合約豁免 6 個月月費（平均 $107.5／月）・無限本地通話・包 9GB 中國／澳門數據・豁免 $18 行政費',
    tag: '免6個月・平均$107.5',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 本地 100GB 計劃（36個月・免 6 個月）',
    type: '5G計劃',
    data: '100GB（其後無限 5Mbps）',
    avgPrice: 124.2,
    price: 149,
    origLabel: '原價 HK$149／月（豁免 6 個月月費）',
    contract: '36 個月',
    admin: '豁免 $18 行政費',
    roam: '10GB 中國／澳門數據',
    note: '簽 36 個月合約豁免 6 個月月費（平均約 $124.2／月）・無限本地通話・包 10GB 中國／澳門數據・豁免 $18 行政費',
    tag: '免6個月・平均$124.2',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 本地 200GB 計劃（36個月・免 6 個月）',
    type: '5G計劃',
    data: '200GB（其後無限 5Mbps）',
    avgPrice: 165.8,
    price: 199,
    origLabel: '原價 HK$199／月（豁免 6 個月月費）',
    contract: '36 個月',
    admin: '豁免 $18 行政費',
    roam: '11GB 中國／澳門數據',
    note: '簽 36 個月合約豁免 6 個月月費（平均約 $165.8／月）・無限本地通話・包 11GB 中國／澳門數據・豁免 $18 行政費',
    tag: '免6個月・200GB',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 一卡兩地 30GB 中港共用計劃（24個月）',
    type: '中港澳計劃',
    data: '30GB 中港共用（其後本地無限 1Mbps）',
    price: 129,
    contract: '24 個月',
    admin: '豁免 $18 行政費',
    roam: '中港 30GB 共用 + 每月 200 分鐘內地通話',
    note: '24 個月合約・30GB 中港兩地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 $18 行政費',
    tag: '中港共用30GB',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 一卡兩地 50GB 中港共用計劃（24個月・免 1 個月）',
    type: '中港澳計劃',
    data: '50GB 中港共用（其後本地無限 1Mbps）',
    avgPrice: 142.8,
    price: 149,
    origLabel: '原價 HK$149／月（豁免 1 個月月費）',
    contract: '24 個月',
    admin: '豁免 $18 行政費',
    roam: '中港 50GB 共用 + 每月 200 分鐘內地通話',
    note: '24 個月合約豁免 1 個月月費（平均約 $142.8／月）・50GB 中港兩地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 $18 行政費',
    tag: '免1個月・中港50GB',
  },
  {
    provider: '中國移動香港 CMHK',
    title: '5G 大中華 50GB 中港澳台共用計劃（24個月・免 1 個月＋送一卡兩號）',
    type: '中港澳計劃',
    data: '50GB 中港澳台共用（其後本地無限 1Mbps）',
    avgPrice: 171.5,
    price: 179,
    origLabel: '原價 HK$179／月（豁免 1 個月月費）',
    contract: '24 個月',
    admin: '豁免 $18 行政費',
    roam: '中港澳台 50GB 共用 + 送一卡兩號 + 200 分鐘內地通話',
    note: '24 個月合約豁免 1 個月月費（平均約 $171.5／月）・免費送一卡兩號・50GB 中港澳台四地共用數據（其後本地無限 1Mbps）・每月 200 分鐘內地通話・無限本地通話・豁免 $18 行政費',
    tag: '送一卡兩號・四地共用',
  },
  ...hgcMobilePlans,
  ...smartoneMobilePlans,
];

const mobileFaqs = [
  { q: '攜號轉台（MNP）要幾耐？會唔會收唔到電話？', a: '一般攜號轉台需時約 3–5 個工作天。生效當日凌晨會自動切換訊號，只需換上新 SIM 卡即可使用，過程唔會影響號碼運作。' },
  { q: '行政費係咩？使唔使畀？', a: '部分電訊商會每月額外收取 $18 牌照及行政費，但經網上或特約渠道登記指定計劃通常可以合約期內全免，查詢時會為你核實。' },
  { q: 'FUP 降速係咩意思？', a: '用完計劃包含嘅全速 5G 數據後，速度會調整至指定上限並繼續無限任用，唔會額外收費。' },
];
