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
const HOME_TYPE_OPTIONS = ['公屋/居屋', '私樓', '12個月短約', '新建屋苑'];

// ---------- 首頁搜尋框 4 大服務選項 ----------
const serviceTypes = [
  {
    id: 'home',
    label: '家居寬頻',
    icon: 'home',
    desc: '光纖入屋為主，整合 HGC、香港寬頻 HKBN 及網上行 Netvigator 最新計劃；覆蓋與月費須按地址核實。',
    href: 'plans.html',
    page: 'plans.html',
  },
  {
    id: '5g',
    label: '村屋/5G寬頻',
    icon: 'wifi5g',
    desc: '涵蓋 3HK 5G 免拉線寬頻（月費低至 $88）及網上行、HKBN、HGC 村屋光纖入屋計劃。',
    href: '5g-village.html',
    page: '5g-village.html',
  },
  {
    id: 'business',
    label: '商業寬頻',
    icon: 'office',
    desc: '比較 HGC、HKBN 企業及 HKT 商業光纖，支援固定 IP、對稱上下載及商業級 SLA 保障。',
    href: 'business.html',
    page: 'business.html',
  },
  {
    id: 'mobile',
    label: '手機PLAN',
    icon: 'phone',
    desc: '比較全港 5G 本地及大灣區上台／攜號轉台月費，豁免行政費及最新回贈一覽。',
    href: 'mobile.html',
    page: 'mobile.html',
  },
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
    desc: '於傳統大型屋苑部署成熟，提供多款入門光纖月費選擇。',
    from: null,
    speed: '1000M',
    contract: '按最新計劃核實',
    install: '按屋苑核實',
    highlight: '最新報價更新中',
    tone: 'grey',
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
      { provider: '香港寬頻 HKBN', title: '2500M 極速光纖豁免 3 個月', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '2500M', avgPrice: 129.5, price: 148, origLabel: '原價 HK$148／月（豁免 3 個月月費）', contract: '24 個月', install: '豁免安裝費', router: '送 TP-Link BE230 Wi-Fi 7 + 家居電話', note: '豁免 3 個月月費後平均 $129.5／月，多裝置及打機首選', tag: '平均$129.5' },
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 $1000 惠康券', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', avgPrice: 95, price: 123, origLabel: '原價 HK$123／月（扣 $1000 惠康券後平均）', contract: '36 個月', install: '豁免安裝費', router: '送 $1000 惠康券 + Wi-Fi 7 BE220', note: '扣除 $1000 惠康現金券後實際平均月費約 $95', tag: '送$1000券' },
      { provider: '香港寬頻 HKBN', title: '1000M Mesh Wi-Fi 7 組合', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', price: 128, contract: '36 個月', install: '豁免安裝費', router: '送 TP-Link BE25 × 2 (Wi-Fi 7 Mesh)', note: '兩件套裝覆蓋逾 1000 呎，解決大單位及多房死角', tag: 'Mesh 兩件裝' },
      { provider: '香港寬頻 HKBN', title: '1000M 娛樂組合（Disney+／愛奇藝）', type: '指定屋苑', types: ['公屋/居屋', '私樓'], speed: '1000M', price: 129, contract: '24 個月', install: '豁免安裝費', router: '送 12個月 Disney+ 或 24個月愛奇藝', note: '追劇家庭首選，兩大影視平台二選一', tag: '影視組合' },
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
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2500M', price: 156, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 基本台及二選一組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（公屋/居屋）', type: '公屋/居屋', types: ['公屋/居屋'], speed: '2500M', price: 158, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、家居固網電話、搬遷費津貼 $1,000、Now TV 組合、可加 $38 升級機頂盒', tag: '2500M+Disney+' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（私樓）', type: '私樓', types: ['私樓'], speed: '2500M', price: 176, contract: '36 個月', install: '免安裝費', router: '按供應商安排', note: '包 Now TV 探索或國際新聞組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（私樓）', type: '私樓', types: ['私樓'], speed: '2500M', price: 178, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、Now TV 探索或國際新聞組合、豁免搬遷費、可加購每月 $68 換購指定家電', tag: '2500M+Disney+' },
    ],
  },
  icable: {
    name: '有線寬頻 i-CABLE',
    note: '有線寬頻最新計劃報價整理中，歡迎直接 WhatsApp 提供地址即時查詢最新優惠。',
    plans: [],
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
    note: '全港唯一三重光纖網絡備援（HKBN + 新世界 + 滙港），設企業級 SLA。可加配商業直線 $40／月（包來電顯示及飛線）或 IP Phone $78／月。',
    plans: [
      { provider: '香港寬頻 HKBN', title: '商業 500M 企業光纖', type: '商業寬頻', speed: '500M', price: 138, contract: '24 個月', install: '$300', router: '流動 IP（可選固定 IP）', note: '500M 級別高性價比企業方案', tag: '' },
      { provider: '香港寬頻 HKBN', title: '商業 1000M 企業光纖', type: '商業寬頻', speed: '1000M', price: 186, contract: '24 個月', install: '$300', router: '流動 IP（可選固定 IP）', note: '1000M 企業光纖熱賣平均月費', tag: '熱賣' },
      { provider: '香港寬頻 HKBN', title: '商業 2500M 企業光纖', type: '商業寬頻', speed: '2500M', price: 261, contract: '24 個月', install: '$300', router: '流動 IP（可選固定 IP）', note: '適合設計公司、多員工視像及雲端上載', tag: '' },
      { provider: '香港寬頻 HKBN', title: '商業 5000M 企業光纖', type: '商業寬頻', speed: '5000M', price: 439, contract: '24 個月', install: '免費', router: '流動 IP（可選固定 IP）', note: '豁免安裝費，大型辦公室高速首選', tag: '免安裝費' },
      { provider: '香港寬頻 HKBN', title: '商業 10000M 企業光纖', type: '商業寬頻', speed: '10000M (10G)', price: 798, contract: '24 個月', install: '標準企業安裝', router: '固定 IP', note: '10G 旗艦企業專線，高併發傳輸適用', tag: '10G旗艦' },
    ],
  },
  hkt_biz: {
    name: 'HKT 網上行商業光纖',
    note: '覆蓋全港 99.9% 工商大廈及舊式工廈，設 SLA 99.99% 保障及企業支援熱線。每個固定 IP 地址每月 +$50。',
    plans: [
      { provider: '網上行 Netvigator', title: 'HKT 商業 300M 光纖', type: '商業寬頻', speed: '300M', price: 268, contract: '24 個月', install: '$0（基本安裝）', router: '可加 $50/月升級固定 IP', note: '覆蓋最廣，商舖及工廈穩陣之選', tag: '' },
      { provider: '網上行 Netvigator', title: 'HKT 商業 1000M 光纖', type: '商業寬頻', speed: '1000M', price: 368, contract: '24 個月', install: '$0（基本安裝）', router: '可加 $50/月升級固定 IP', note: '全港工商大廈高覆蓋 1000M 專線', tag: '穩陣之選' },
      { provider: '網上行 Netvigator', title: 'HKT 綜合業務套餐（1000M + 電話 + 傳真）', type: '商業套餐', speed: '1000M', price: 510, contract: '24 個月', install: '$0（基本安裝）', router: '包寬頻電話 ×2、固網直線 ×1、傳真線 ×1', note: '一站式辦公室上網連電話傳真方案', tag: '全包套餐' },
      { provider: '網上行 Netvigator', title: 'HKT 商業 2500M 光纖', type: '商業寬頻', speed: '2500M', price: 578, contract: '24 個月', install: '$0（基本安裝）', router: '可加 $50/月升級固定 IP', note: '企業高速 2.5G 光纖方案', tag: '' },
      { provider: '網上行 Netvigator', title: 'HKT 商業 10000M 光纖', type: '商業寬頻', speed: '10000M (10G)', price: 798, contract: '24 個月', install: '標準企業安裝', router: '固定 IP・企業支援熱線', note: '10G 極速商業光纖專線', tag: '10G旗艦' },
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
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（36個月）', type: '新建屋苑', speed: '2000M (2G)', price: 75, contract: '36 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: '入伙限定' },
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（24個月）', type: '新建屋苑', speed: '2000M (2G)', price: 99, contract: '24 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: '短約入伙' },
  ],
};

// ---------- 寬頻攻略文章（10 篇高搜尋量長尾字專文＋內部互連） ----------
const guideArticles = [
  {
    id: 'hkbn-renewal-price-hike',
    tag: 'HKBN續約攻略',
    date: '2026年12月7日',
    readTime: '約 5 分鐘閱讀',
    title: 'HKBN 續約加價點算？香港寬頻續約加價原因、談判挽留貼士與轉台慳錢實戰',
    intro: '唔少香港寬頻（HKBN）舊客喺合約到期前 2 至 3 個月收到續約通知，發現原本 $98 嘅 1000M 計劃突然加價到 $138 甚至 $158，仲要冇送路由器或現金券。點解 HKBN 續約會加價？應該留台定轉台？以下教你實戰應對方法。',
    sections: [
      {
        heading: '1. 點解香港寬頻 HKBN 續約通常比新客貴？',
        body: '電訊商嘅市場推廣預算主要用於搶新客，所以新登記／轉台客往往可以拎到「送 2 至 3 個月月費（平均 $89.8）」、送 Wi-Fi 7 路由器或者 $1,000 惠康券；相反系統自動發出嘅第一輪續約報價多數按「標準續約價」計算，如果客人唔格價直接續約，就會變相交貴幾十蚊月費。',
        bullets: [
          '現時 HKBN 指定屋苑新客 1000M 送 3 個月後平均只需 $89.8／月',
          '同屋苑轉用 HGC 環電（公居屋 $75 起）或網上行（$108 連 Wi-Fi 7）亦往往比舊台續約平一截',
        ],
      },
      {
        heading: '2. 收到 HKBN 續約加價通知後 3 步對策',
        body: '千祈唔好等到合約最後幾日先處理，建議喺到期前 45 至 60 日按以下步驟格價：',
        bullets: [
          '第一步：先查詢你屋苑最新轉台底價（HGC、網上行或同住家人名義新登記優惠）作為格價籌碼',
          '第二步：於合約到期前至少 30 日致電客戶服務部提出「預約終止服務」，通常正式交 Cut 台申請後 1 至 2 星期，挽留部（Retention）會致電提出較貼近市價嘅續約優惠',
          '第三步：如果挽留價依然貴過轉台，直接預約新台師傅上門拉線（新舊線重疊幾日零斷網），並按時歸還舊 Modem',
        ],
      },
      {
        heading: '3. 續約定轉台前必計「總成本」',
        body: '比較時記得計埋安裝費同贈品價值：如果轉台享有豁免 $680 安裝費，再加上送 Wi-Fi 7 路由器或超市現金券，兩年下來通常可慳 $1,000 至 $1,800。',
      },
    ],
    relatedLinks: [
      { label: '查看香港寬頻 HKBN 最新優惠計劃', href: 'hkbn.html' },
      { label: '跨台比較 HGC / HKBN / 網上行月費', href: 'plans.html' },
    ],
    relatedGuides: ['switch-isp-timeline', 'compare-hidden-terms'],
  },
  {
    id: 'netvigator-termination-guide',
    tag: 'Cut台流程',
    date: '2026年12月6日',
    readTime: '約 5 分鐘閱讀',
    title: '網上行 Cut 台流程全攻略 2026：終止合約步驟、30 日通知期計算及還機地址一覽',
    intro: '準備由網上行（Netvigator）轉台或者搬屋終止服務？網上行 Cut 台有嚴格嘅「30 日通知期」規定，遲一日通知都可能要多畀一個月昂貴正價月費。本文整理最新網上行終止合約步驟、注意事項及交還設備貼士。',
    sections: [
      {
        heading: '1. 網上行 Cut 台最重要規則：必須提早至少 30 日通知',
        body: '根據 HKT 網上行服務條款，客戶必須於合約到期日（或擬終止服務日）前至少 30 日提交終止服務申請。舉個例：如果你張約喺 6 月 30 日到期，最遲必須喺 5 月 31 日或之前完成申請；如果 6 月 5 日先通知，服務就會延至 7 月 5 日先正式終止，中間 5 日會按無合約正價（往往高達 $298–$398／月按比例）收費！',
        bullets: [
          '最安全做法：合約到期前 35 至 45 日辦理 Cut 台登記',
          '記得索取並保留「終止服務參考編號（Reference Number）」及短訊確認紀錄',
        ],
      },
      {
        heading: '2. 網上行終止合約 3 大辦理途徑',
        body: '辦理終止服務時須由登記人本人核對香港身份證號碼、登記地址及聯絡電話：',
        bullets: [
          '網上／App 申請：登入 My HKT 帳戶或網上行網站「終止服務申請表」遞交，專員會於數個工作天內致電核實',
          '電話熱線辦理：致電網上行客戶服務熱線 1000（接通後按指示轉接終止服務專線，繁忙時間可能需輪候 15–20 分鐘）',
          '親臨門市：帶同登記人身份證前往指定 HKT 專門店填寫終止服務表格',
        ],
      },
      {
        heading: '3. 交還光纖 Modem 及路由器注意事項',
        body: '服務正式終止後，一般須於 14 至 30 日內將光纖數據機（Modem）、火牛及（如屬租用性質）路由器交還指定 HKT 門市或還機中心。交還時務必領取印有設備編號嘅「還機收據」並拍照留底，避免日後產生遺失設備賠償爭議。',
      },
    ],
    relatedLinks: [
      { label: '查看網上行 Netvigator 2026 最新計劃', href: 'netvigator.html' },
      { label: '比較全港轉台優惠（HGC $75 / HKBN 平均 $89.8）', href: 'plans.html' },
    ],
    relatedGuides: ['switch-isp-timeline', 'hkbn-renewal-price-hike'],
  },
  {
    id: 'public-housing-broadband-transfer',
    tag: '公屋寬頻攻略',
    date: '2026年12月5日',
    readTime: '約 4 分鐘閱讀',
    title: '公屋寬頻轉名及調遷全攻略：戶主轉名手續、轉名定重新申請更著數？',
    intro: '住公屋遇到家庭成員結婚搬走、原登記人移民、或者獲房署批准公屋調遷，屋企條寬頻應該點處理？係咪一定要搞「寬頻轉名」？定係直接 Cut 舊約再用新住戶名義重新申請更平？一文幫你計清楚。',
    sections: [
      {
        heading: '1. 公屋寬頻「轉名」定「重新申請」更著數？',
        body: '好多公屋住戶以為一定要花時間搞戶口轉名，其實首先要睇現有合約係咪就快到期：',
        bullets: [
          '情況 A（合約已到期或剩餘不足 2 個月）：強烈建議直接 Cut 舊約，再用另一位同住家人名義「新登記」！因為公屋新客可享全場最平優惠（例如 HGC 公居屋 1000M 低至 $75／月免安裝費、HKBN 平均 $89.8 送 Wi-Fi 7），比轉名保留舊約平得多',
          '情況 B（合約仲有大半年以上）：先辦理「服務轉名（Transfer of Ownership）」，避免提前解約被罰剩餘月份月費',
        ],
      },
      {
        heading: '2. 辦理寬頻轉名需要準備咩文件？',
        body: '大部分電訊商辦理轉名時，會要求原登記人同新登記人一齊填寫轉名申請表，並提供以下資料（部分電訊商或收取約 $100–$200 行政費）：',
        bullets: [
          '原登記人及新登記人之香港身份證副本',
          '最近 3 個月內發出嘅公屋租約或水電煤住址證明',
          '新登記人之自動轉帳／信用卡付款授權（如需更改付款方式）',
        ],
      },
      {
        heading: '3. 公屋調遷／新入伙新邨（如雋東邨、滿田邨、簡約公屋）貼士',
        body: '如果獲派新落成公屋或簡約公屋，記得提前查詢新邨嘅「新入伙專屬優惠」——例如 HGC 新建屋苑專屬 2000M 光纖低至 $75／月並送 Wi-Fi 7 路由器及合約期內免費搬遷一次，性價比極高。',
      },
    ],
    relatedLinks: [
      { label: '查看公屋／居屋寬頻優惠比較', href: 'plans.html' },
      { label: '查看新建屋苑及簡約公屋入伙優惠', href: 'new-estates.html' },
    ],
    relatedGuides: ['new-estate-broadband-guide', 'switch-isp-timeline'],
  },
  {
    id: 'village-house-fiber-installation',
    tag: '村屋光纖攻略',
    date: '2026年12月4日',
    readTime: '約 5 分鐘閱讀',
    title: '村屋寬頻入屋覆蓋與拉線全攻略：新界村屋光纖拉線時間、入村費及三台計劃比較',
    intro: '新界村屋（元朗、錦田、大埔、西貢、屯門、沙田村屋等）裝光纖寬頻，同市區屋苑最大分別在於「拉線工程」同「覆蓋差異」。點解隔籬屋拉到光纖，自己間屋未必拉到？村屋光纖拉線要等幾耐？申請前必睇以下攻略。',
    sections: [
      {
        heading: '1. 點解同一條村，唔同屋號光纖覆蓋會唔同？',
        body: '村屋光纖主幹通常沿車路或村公所附近鋪設光纖分線箱（FDH）。如果距離分線箱超過指定米數、中間隔住私人地段唔批准掘路／搭線，或者舊式村屋無預留入屋喉管，工程師就要視察外牆明線走位先可以確認能否安裝。',
        bullets: [
          '申請前第一步：提供準確村名、屋號及門牌，我哋免費幫你同時核實網上行、HKBN 及 HGC 三台覆蓋',
          '如涉及外牆鑽孔入屋，租客記得預先徵得業主同意',
        ],
      },
      {
        heading: '2. 2026 三大電訊商村屋光纖計劃點揀好？',
        body: '現時有提供村屋獨享光纖嘅主要供應商各有優勢：',
        bullets: [
          '香港寬頻 HKBN 村屋光纖：指定村屋 2500M 特價低至 $258／月（免安裝費），另有 200M 至 1000M 豁免 3 個月月費方案，享八成速度保證',
          '網上行 Netvigator 村屋光纖：特選村屋 1000M 獨享光纖 $278／月（免安裝費），海外連線穩定，打機及在家工作首選',
          'HGC 環電村屋光纖：提供 1G 及 2G 村屋方案（$319 起），可配旗艦 Wi-Fi 7 或雙機 Mesh 系統，適合三層村屋全屋覆蓋',
        ],
      },
      {
        heading: '3. 如果村屋暫時無光纖覆蓋點算？',
        body: '如果村屋偏遠暫時未有光纖到戶，或者唔想等 2 至 3 星期拉線工程，可以直接選用 3HK 5G 家居寬頻（低至 $88／月免拉線插電即用），仲包 7 日試用保障。',
      },
    ],
    relatedLinks: [
      { label: '立即比較村屋光纖及 5G 寬頻計劃', href: '5g-village.html' },
      { label: '閱讀 5G 家居寬頻深度評測', href: 'guides.html#5g-home-broadband-review' },
    ],
    relatedGuides: ['5g-home-broadband-review', 'village-5g-vs-fiber'],
  },
  {
    id: '5g-home-broadband-review',
    tag: '5G寬頻評測',
    date: '2026年12月3日',
    readTime: '約 5 分鐘閱讀',
    title: '5G 家居寬頻深度評測 2026：3HK 5G 免拉線速度實測、FUP 限制及 7 日試用技巧',
    intro: '近年 5G 家居寬頻成為村屋、唐樓、劏房及短期租客嘅熱門選擇，最平低至 $88／月就免拉線插電上網。但 5G 寬頻究竟實測有幾快？FUP 數據用爆之後會唔會慢到睇唔到片？本文為你詳細拆解。',
    sections: [
      {
        heading: '1. 5G 家居寬頻實測網速與延遲表現',
        body: '喺一般市區及接收良好嘅村屋窗邊位置，5G 家居寬頻下載速度普遍可達 150Mbps 至 500Mbps，上載約 30Mbps 至 80Mbps，足夠同時支援 2 至 3 部裝置播放 4K YouTube／Netflix、視像開會及日常上網。不過因為透過無線電波傳輸，打 FPS 競技遊戲嘅 Ping 值（約 20–40ms）會比光纖入屋（約 2–5ms）略高。',
      },
      {
        heading: '2. 識揀「FUP 數據上限」定「真無限」計劃',
        body: '揀 5G 家居寬頻前，一定要留意計劃包含幾多全速 5G 數據（FUP）：',
        bullets: [
          '3HK 5G $88（48個月）／$118（30個月）：每月首 300GB 全速 5G 數據，其後 4.5G 最高 100Mbps 無限任用——100Mbps 其實依然夠睇高清影片，一般 1–2 人家庭好難用爆',
          '3HK 5G $118（48個月，500GB 版）：每月首 500GB 全速 5G，並免費送 Wi-Fi 6 Router（完約毋須歸還）',
          '3HK 5G Wi-Fi 7 真無限版（$168／$178）：完全無 FUP 數據上限、不降速，適合每日大量下載或 3–4 人家庭',
        ],
      },
      {
        heading: '3. 善用「7 日試用保障」黃金測試法',
        body: '3HK 5G 家居寬頻設有 7 日試用保障。拎部 5G Router 返屋企之後，第一日就要喺晚上 8 點至 11 點（全屋苑最多人上網嘅黃金時段）擺喺唔同窗台測速，確認接收穩定先保留使用；如果發現屋企位置處於訊號盲點，7 日內即可按條款退機取消，零風險試清楚。',
      },
    ],
    relatedLinks: [
      { label: '查看 3HK 5G 家居寬頻所有月費計劃', href: '5g-village.html' },
      { label: '比較村屋光纖入屋計劃', href: '5g-village.html' },
    ],
    relatedGuides: ['village-house-fiber-installation', 'village-5g-vs-fiber'],
  },
  {
    id: 'compare-hidden-terms',
    tag: '格價必讀',
    date: '2026年12月2日',
    readTime: '約 5 分鐘閱讀',
    title: '香港家居寬頻點揀最抵？比較月費以外必睇 4 大隱藏條款與計價教學',
    intro: '好多香港人揀寬頻時，第一眼只會睇廣告上最大隻字嘅「每月幾多錢」。但實際簽約之後，先發現原來要畀幾百蚊安裝費、路由器完約要還機、或者中途搬屋要罰錢。想真正揀到性價比最高嘅寬頻計劃，必須學會計「真實平均月費」同檢查以下四大條款。',
    sections: [
      {
        heading: '1. 點樣計算真正嘅「平均月費」？',
        body: '電訊商經常推出「送 2 至 3 個月月費」或者「送超市現金券」優惠。舉個例：一個 $98／月、簽 36 個月送 3 個月月費嘅計劃，實際只需要畀 33 個月錢，總支出係 $3,234，攤分 36 個月即係平均每月 $89.8；而另一個 $123／月送 $1,000 惠康券嘅計劃，扣除現金券後平均月費約 $95。相反，如果一個 $85 計劃要額外收 $680 安裝費，攤分 24 個月其實等於每月貴咗 $28.3，真實月費高達 $113.3！',
        bullets: [
          '公式：（月費 × 實付月數 ＋ 安裝費 － 現金券／回贈）÷ 總合約月數',
          '記得問清楚安裝費係「全數豁免」定「先預繳再分月回贈」',
          '留意合約期後嘅「正價續約費」，避免忘記續約被自動收貴價',
        ],
      },
      {
        heading: '2. 路由器係「送斷」定「免費借用」？',
        body: '現時唔少 1000M 或 2500M 計劃都會附送 Wi-Fi 6 或 Wi-Fi 7 路由器，但條款有好大分別：「送贈」代表合約完成後部機永久歸你所有；「免費租用／借用」則要求你終止服務時將路由器連火牛、包裝盒完整交還門市，否則可能被收取數百至過千元設備費。',
        bullets: [
          '申請前確認型號（例如 TP-Link BE220 / Deco BE25 / Huawei BE3）係咪支援你嘅目標網速',
          '大單位（600 呎以上）或主力牆多嘅屋苑，優先考慮 2 部 Mesh 組合，避免尾房收唔到 Wi-Fi',
        ],
      },
      {
        heading: '3. 租客最關鍵：搬遷費同「新址無覆蓋」解約條款',
        body: '如果你係租屋住，合約期一般為 24 或 36 個月，中途好大機會需要搬屋。簽約前一定要向專員確認兩件事：第一，合約期內搬遷係咪免費（或者有幾多搬遷津貼）；第二，萬一新屋完全冇該電訊商覆蓋，係咪可以憑新租約／住址證明免罰金終止合約。',
      },
      {
        heading: '4. 公屋、居屋同私樓點解價錢會唔同？',
        body: '由於大廈機房租金、拉線成本同屋苑競爭程度唔同，同一間電訊商喺公屋、居屋同私樓嘅定價往往有別。部分屋苑更屬於電訊商「特選推廣屋苑」，可以享有比官網更平嘅街站／專線優惠價，所以申請前一定要用實際地址核實。',
      },
    ],
    relatedLinks: [
      { label: '一頁跨台篩選全港家居寬頻計劃', href: 'plans.html' },
      { label: '進入 HGC 環電寬頻優惠專頁', href: 'hgc.html' },
    ],
    relatedGuides: ['hkbn-renewal-price-hike', 'speed-1000m-vs-2500m'],
  },
  {
    id: 'speed-1000m-vs-2500m',
    tag: '速度實測',
    date: '2026年11月30日',
    readTime: '約 6 分鐘閱讀',
    title: '1000M、2000M 定 2500M 夠用？香港家庭網速實測與 Wi-Fi 7 路由器配搭全攻略',
    intro: '近年香港 2000M 同 2500M 光纖寬頻月費越嚟越親民，同 1000M 差距好多時只係幾十蚊。但唔少用家升級 2500M 之後，用手機測速依然只有 500–800Mbps，究竟係寬頻慢，定係屋企硬件未配合？一文幫你徹底搞清。',
    sections: [
      {
        heading: '1. 唔同家庭人數適合咩速度？',
        body: '一條 4K Netflix 串流大約需要 25Mbps，視像會議（Zoom / Teams）大約需要 5–10Mbps。換句話講，速度越高嘅真正價值，在於「多部裝置同時全速運作時唔會互相拖慢」以及「下載大型遊戲／雲端備份快一倍以上」。',
        bullets: [
          '1000M 光纖：適合 1–3 人家庭、日常煲劇、WFH 開會及輕度打機，性價比最高',
          '2000M（2×1000M 雙線或單線）：適合有人打機、有人睇 4K 影片，想分流互不干擾嘅家庭',
          '2500M 光纖：適合 4 人以上家庭、PS5/PC 下載幾十 GB 遊戲、NAS 用家或經常上載剪片大檔',
        ],
      },
      {
        heading: '2. 點解裝咗 2500M 都測唔到 2000Mbps 以上？',
        body: '要發揮 2500M 真正實力，由牆身光纖 Modem、LAN 線、路由器到你部電腦／手機，每一環都要支援 2.5Gbps，只要中間有一條舊線或者舊 Router 係 1G 上限，成屋就會被鎖死喺 1000M 以下。',
        bullets: [
          'LAN 線：必須使用 Cat 6 或 Cat 6A 以上規格（舊款 Cat 5e 長距離容易跌速）',
          '路由器 WAN 接口：必須配備 2.5G WAN Port（例如 TP-Link Deco BE25、BE230 或 Huawei Wi-Fi 7）',
          'Wi-Fi 頻段：手機連 5GHz／6GHz（Wi-Fi 6E / Wi-Fi 7）先可以突破 1000Mbps，連 2.4GHz 通常只得 100–200Mbps',
        ],
      },
      {
        heading: '3. Wi-Fi 6 同 Wi-Fi 7 實際分別大唔大？',
        body: 'Wi-Fi 7 最大優勢係支援 MLO（多重連接模式），可以同時用兩個頻段傳送數據，不但速度更高，打機延遲（Ping 值）亦更低、更抗干擾。喺香港呢類高密度屋苑（隔籬左右幾十個 Wi-Fi 訊號互相干擾），換一部支援 Wi-Fi 7 嘅路由器，就算用緊 1000M 寬頻都會覺得連線穩定好多。',
      },
    ],
    relatedLinks: [
      { label: '查看 2500M + Wi-Fi 7 寬頻計劃比較', href: 'plans.html' },
      { label: '查看 HGC 2500M Wi-Fi 7 Mesh 組合', href: 'hgc.html' },
    ],
    relatedGuides: ['compare-hidden-terms', 'new-estate-broadband-guide'],
  },
  {
    id: 'village-5g-vs-fiber',
    tag: '村屋攻略',
    date: '2026年11月28日',
    readTime: '約 5 分鐘閱讀',
    title: '村屋／唐樓上網指南：5G 家居寬頻 vs 村屋光纖入屋優缺點全分析',
    intro: '住新界村屋或者市區舊唐樓，以前好多時只可以硬食昂貴嘅舊式銅線或者三百幾蚊光纖。隨住 5G 家居寬頻普及，而家低至 $88／月就可以免拉線上網。究竟村屋應該揀 5G 寬頻定光纖入屋？',
    sections: [
      {
        heading: '1. 月費與安裝門檻大比拼',
        body: '村屋光纖因為要由村口光纖箱拉線入屋，工程成本高，月費一般介乎 $258 至 $382／月，而且申請後通常要等 1 至 3 星期先有師傅上門拉線，如果涉及私人路權甚至未必拉到。相比之下，3HK 5G 家居寬頻月費低至 $88／月，收機插電 5 分鐘就用得，完全零工程門檻。',
        bullets: [
          '村屋光纖優點：線路獨享、延遲極低（Ping 值穩）、不受天氣或繁忙時段基地台影響',
          '5G 家居寬頻優點：月費平一半以上、免拉線免鑽牆、7 日試用保障、搬屋可成部機帶走',
        ],
      },
      {
        heading: '2. 村屋 5G 寬頻擺位貼士（提升 30%–50% 網速）',
        body: '5G 訊號穿牆能力比 4G 弱，如果將 5G Router 放喺屋企正中間或者電視櫃入面，網速可能會大打折扣。正確做法係先用手機喺屋企唔同窗邊測速，搵出訊號最滿嘅窗台擺放 5G Router，如果村屋有兩三層，再由 5G Router 拉 LAN 線或配 Mesh 延伸去其他樓層。',
      },
      {
        heading: '3. 邊類村屋住戶最應該點揀？',
        body: '如果你係租客、預計住 1–2 年、或者屋企只係普通睇片上網，揀 3HK 5G 寬頻（$88 300GB 或 $118 500GB）最慳錢；如果你係自住三層村屋、屋企多人打機或做剪片工作，就可以先經我哋免費核實你間屋有冇 HKBN（$258 起）、網上行（$278）或 HGC 村屋光纖覆蓋。',
      },
    ],
    relatedLinks: [
      { label: '比較所有村屋光纖及 5G 寬頻計劃', href: '5g-village.html' },
    ],
    relatedGuides: ['village-house-fiber-installation', '5g-home-broadband-review'],
  },
  {
    id: 'switch-isp-timeline',
    tag: '轉台教學',
    date: '2026年11月20日',
    readTime: '約 4 分鐘閱讀',
    title: '寬頻轉台唔斷網時間表：合約到期前幾耐申請最安全？續約定轉台著數？',
    intro: '好多家庭合約就快到期，怕轉台過程會斷網影響返工同小朋友上堂，結果無奈接受舊台貴幾十蚊嘅續約價。其實只要跟足以下時間表，轉台可以做到「零斷網」兼慳返一兩千蚊！',
    sections: [
      {
        heading: '1. 點解「轉台」通常比「續約」平一截？',
        body: '電訊商嘅推廣資源主要集中喺吸納新客，所以新裝／轉台客往往可以拎到送月費、送 Wi-Fi 7 路由器或者超市現金券；相反舊客續約好多時不但冇贈品，月費仲可能加價。除非舊台肯喺你提出終止服務後畀出貼近市價嘅挽留優惠，否則轉台幾乎次次都抵啲。',
      },
      {
        heading: '2. 零斷網轉台 4 步時間表',
        body: '記住一個大原則：「新線裝好並測試暢通，先正式停舊線」。大部分電訊商接受提早 60 至 90 日甚至 365 日預約生效日期，完全有充裕時間銜接。',
        bullets: [
          '到期前 60–90 日：向我哋查詢地址最新轉台優惠，先鎖定平價及贈品名額',
          '到期前 30–35 日：正式向舊台提交書面／電話終止服務通知（必須留意 30 日通知期規定，遲一日都可能被收多一個月正價）',
          '到期前 5–10 日：預約新台師傅上門安裝光纖（舊線同新線可以短暫重疊幾日，確保萬無一失）',
          '舊約到期後 7 日內：記得將舊台 Modem（同借用路由器）交還指定門市並保留收據',
        ],
      },
      {
        heading: '3. 轉台前必做小檢查',
        body: '如果屋企用緊舊台送嘅電郵信箱或者家居電話號碼，記得提早備份電郵，並喺申請新台時同時辦理「攜號轉台（固網電話轉台）」，唔好直接取消舊台，否則舊電話號碼會被收回。',
      },
    ],
    relatedLinks: [
      { label: '查看全港轉台優惠比較', href: 'plans.html' },
      { label: '閱讀網上行 Cut 台流程詳解', href: 'guides.html#netvigator-termination-guide' },
    ],
    relatedGuides: ['hkbn-renewal-price-hike', 'netvigator-termination-guide'],
  },
  {
    id: 'new-estate-broadband-guide',
    tag: '新樓入伙',
    date: '2026年11月12日',
    readTime: '約 4 分鐘閱讀',
    title: '新建屋苑收樓入伙寬頻全攻略：點解要提早登記？新樓裝修拉線必睇貼士',
    intro: '買咗新盤私樓或者抽中新居屋／新公屋準備收樓，除咗驗樓同裝修之外，寬頻係最容易被忽略但又最急用嘅一環。新入伙屋苑往往有全場最平嘅限定價，提早部署仲可以幫你裝修時藏好明線！',
    sections: [
      {
        heading: '1. 新建屋苑點解會有「破底價」入伙優惠？',
        body: '每逢大型新屋苑（例如啟德、日出康城、北部都會區或新居屋）落成，各大電訊商都會搶先鋪設大廈光纖主幹並推出「新樓入伙限定價」搶佔市佔率。例如 HGC 新建屋苑 2000M 光纖入屋低至 $75／月（36 個月）更送 Wi-Fi 7 路由器同免安裝費，比普通舊樓平一大截。',
      },
      {
        heading: '2. 裝修前點樣預留光纖位，令全屋唔見明線？',
        body: '收樓後如果需要裝修，建議喺「水電工程階段」就同裝修師傅溝通好光纖入屋位置（通常喺大門附近嘅弱電箱／電話掣面），並在客廳電視櫃及每個睡房預先鋪設 Cat 6 暗線連接返弱電箱。咁樣將來裝 2000M 或 2500M 光纖時，全屋每個房都可以直插滿速網線，又唔會見到一條條白色明線貼喺牆腳。',
        bullets: [
          '弱電箱內記得預留至少 2 個電源插座（畀光纖 Modem 同主 Router 用）',
          '收樓前 2–4 星期先查詢邊間電訊商已開通大廈機房，避免收樓後等排期等足一個月',
          '如果裝修期未正式入住，可向專員查詢「提早鎖定優惠、延後生效日期」安排',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看新建屋苑及簡約公屋入伙優惠', href: 'new-estates.html' },
      { label: '閱讀公屋寬頻轉名及調遷攻略', href: 'guides.html#public-housing-broadband-transfer' },
    ],
    relatedGuides: ['public-housing-broadband-transfer', 'speed-1000m-vs-2500m'],
  },
];

// ---------- 手機上台 PLAN（待更新真實價目） ----------
const mobilePlans = [];

const mobileFaqs = [
  { q: '攜號轉台（MNP）要幾耐？會唔會收唔到電話？', a: '一般攜號轉台需時約 3–5 個工作天。生效當日凌晨會自動切換訊號，只需換上新 SIM 卡即可使用，過程唔會影響號碼運作。' },
  { q: '行政費係咩？使唔使畀？', a: '部分電訊商會每月額外收取 $18 牌照及行政費，但經網上或特約渠道登記指定計劃通常可以合約期內全免，查詢時會為你核實。' },
  { q: 'FUP 降速係咩意思？', a: '用完計劃包含嘅全速 5G 數據後，速度會調整至指定上限並繼續無限任用，唔會額外收費。' },
];
