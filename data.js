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
};

// ---------- 首頁搜尋框 4 大服務選項 ----------
const serviceTypes = [
  {
    id: 'home',
    label: '家居寬頻',
    icon: 'home',
    desc: '光纖入屋為主，整合 HGC、香港寬頻 HKBN 及網上行 Netvigator 最新計劃；覆蓋與月費須按地址核實。',
    href: '#plans',
    page: 'index.html#plans',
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
    desc: '自家光纖入屋網絡，提供公居屋、私樓、2500M Wi-Fi 7 Mesh 及 12 個月靈活短約。',
    from: 75,
    speed: '1000M',
    contract: '12 / 24 / 36 / 39 個月',
    install: '指定計劃豁免 $680',
    highlight: '15 個計劃已上架',
    tone: 'green',
  },
  {
    id: 'hkbn',
    name: '香港寬頻 HKBN',
    short: 'HKBN',
    desc: '指定屋苑計劃送 2–3 個月月費（平均低至 $89.8）、送 Wi-Fi 7 Router 或 $1000 惠康券，全線豁免安裝費。',
    from: 98,
    speed: '1000M',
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

// ---------- 家居寬頻計劃（按公司分類） ----------
const companyPlans = {
  hgc: {
    name: 'HGC 環電',
    note: '所有 HGC 指定公居屋及私樓優惠計劃均免除 $680 安裝費（2000M 私樓計劃安裝費為 $180）。實際覆蓋及優惠以按地址核實為準。',
    plans: [
      { provider: 'HGC 環電', title: '1000M 光纖入屋計劃', type: '公居屋優惠', speed: '1000M', price: 75, contract: '36 個月', install: '免費', router: '—', note: '公居屋 1000M 光纖入屋，豁免 $680 安裝費', tag: '最平' },
      { provider: 'HGC 環電', title: '1000M 光纖入屋 + Wi-Fi 6', type: '公居屋／私樓', speed: '1000M', price: 89, contract: '39 個月', install: '免費', router: '送 TP-Link EX141 Wi-Fi 6', note: '豁免 $680 安裝費，長約包機之選', tag: '包機之選' },
      { provider: 'HGC 環電', title: '1000M 光纖入屋短約', type: '公居屋／私樓', speed: '1000M', price: 99, contract: '24 個月', install: '免費', router: '無附加路由器', note: '24 個月短約，豁免 $680 安裝費', tag: '' },
      { provider: 'HGC 環電', title: '1000M 光纖 + BE22 Router', type: '公居屋專屬', speed: '1000M', price: 99, contract: '36 個月', install: '免費', router: '1部 BE22 Router', note: '免安裝費，可加 $10 加配家居電話', tag: 'Wi-Fi 7' },
      { provider: 'HGC 環電', title: '1000M 光纖 + BE22 Router (短約)', type: '公居屋專屬', speed: '1000M', price: 109, contract: '24 個月', install: '免費', router: '1部 BE22 Router', note: '免安裝費，可加 $10 加配家居電話', tag: '' },
      { provider: 'HGC 環電', title: '1000M 光纖 + 2部 BE22 Mesh', type: '公居屋專屬', speed: '1000M', price: 119, contract: '36 個月', install: '免費', router: '2部 BE22 (Mesh 組合)', note: '支援 Mesh 全屋無縫覆蓋，可加 $10 加配家居電話', tag: 'Mesh 雙機' },
      { provider: 'HGC 環電', title: '1000M 光纖 + 2部 BE22 Mesh (短約)', type: '公居屋專屬', speed: '1000M', price: 139, contract: '24 個月', install: '免費', router: '2部 BE22 (Mesh 組合)', note: '支援 Mesh 全屋無縫覆蓋，可加 $10 加配家居電話', tag: '' },
      { provider: 'HGC 環電', title: '2000M 光纖入屋（公居屋）', type: '公居屋', speed: '2000M', price: 119, contract: '36 個月', install: '豁免', router: '每月 +$10 包 TP-Link AX55 Pro Wi-Fi 6', note: '2000M 高速光纖入屋', tag: '' },
      { provider: 'HGC 環電', title: '2000M 光纖入屋（私樓）', type: '私樓', speed: '2000M', price: 129, contract: '36 個月', install: '$180', router: '每月 +$10 包 TP-Link AX55 Pro Wi-Fi 6', note: '2000M 高速光纖入屋', tag: '' },
      { provider: 'HGC 環電', title: '2500M 極速光纖 + Wi-Fi 7 Mesh', type: '公居屋／私樓', speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: '送 TP-Link Deco BE25 Wi-Fi 7 Mesh', note: '極速 2500M＋最新 Wi-Fi 7 Mesh 系統', tag: '極速推薦' },
      { provider: 'HGC 環電', title: '2500M 極速光纖 + Wi-Fi 7 Mesh (短約)', type: '公居屋／私樓', speed: '2500M', price: 159, contract: '24 個月', install: '豁免', router: '送 TP-Link Deco BE25 Wi-Fi 7 Mesh', note: '24 個月短約版 2500M＋Wi-Fi 7 Mesh', tag: '' },
      { provider: 'HGC 環電', title: '100M 入門組合（12個月短約）', type: '12個月短約', speed: '100M', price: 109, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約', tag: '短約' },
      { provider: 'HGC 環電', title: '1000M 皇牌光纖（12個月短約）', type: '12個月短約', speed: '1000M', price: 149, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約', tag: '短約' },
      { provider: 'HGC 環電', title: '2.2G 專利分流（12個月短約）', type: '12個月短約', speed: '2.2G', price: 159, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約 2.2G 專利分流', tag: '短約' },
      { provider: 'HGC 環電', title: '2000M 光纖專線（12個月短約）', type: '12個月短約', speed: '2000M', price: 179, contract: '12 個月', install: '按地址核實', router: '不包路由器', note: '12 個月靈活短約 2000M 光纖專線', tag: '短約' },
    ],
  },
  hkbn: {
    name: '香港寬頻 HKBN',
    note: '適用於指定屋苑，全線豁免安裝費。指定 1000M 計劃享「八成速度保證」（否則賠雙倍月費）及 365 天彈性生效日期。',
    plans: [
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 3 個月 + Wi-Fi 7', type: '指定屋苑', speed: '1000M', price: 98, contract: '36 個月', install: '豁免安裝費', router: '送 TP-Link Wi-Fi 7 BE220', note: '送 3 個月月費，平均月費 $89.8', tag: '平均$89.8' },
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 2 個月（短約）', type: '指定屋苑', speed: '1000M', price: 98, contract: '24 個月', install: '豁免安裝費', router: '—', note: '送 2 個月月費，平均月費 $89.8', tag: '短約平均$89.8' },
      { provider: '香港寬頻 HKBN', title: '2500M 極速光纖豁免 3 個月', type: '指定屋苑', speed: '2500M', price: 148, contract: '24 個月', install: '豁免安裝費', router: '送 TP-Link BE230 Wi-Fi 7 + 家居電話', note: '豁免 3 個月月費，平均月費 $129.5', tag: '平均$129.5' },
      { provider: '香港寬頻 HKBN', title: '1000M 光纖送 $1000 惠康券', type: '指定屋苑', speed: '1000M', price: 123, contract: '36 個月', install: '豁免安裝費', router: '送 $1000 惠康券 + Wi-Fi 7 BE220', note: '扣除 $1000 惠康券後平均約 $95', tag: '送$1000券' },
      { provider: '香港寬頻 HKBN', title: '1000M Mesh Wi-Fi 7 組合', type: '指定屋苑', speed: '1000M', price: 128, contract: '36 個月', install: '豁免安裝費', router: '送 TP-Link BE25 × 2 (Wi-Fi 7 Mesh)', note: '覆蓋逾 1000 呎，解決大單位死角', tag: 'Mesh 兩件裝' },
      { provider: '香港寬頻 HKBN', title: '1000M 娛樂組合（Disney+／愛奇藝）', type: '指定屋苑', speed: '1000M', price: 129, contract: '24 個月', install: '豁免安裝費', router: '送 12個月 Disney+ 或 24個月愛奇藝', note: '追劇家庭首選，兩大平台二選一', tag: '影視組合' },
    ],
  },
  netvigator: {
    name: '網上行 Netvigator',
    note: '網上行獨享光纖入屋計劃全線免安裝費，成功登記時一般需預繳首月月費；實際覆蓋及家電換購資格以按地址核實為準。',
    plans: [
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連路由器（公屋/居屋）', type: '公屋/居屋', speed: '1000M', price: 108, contract: '36 個月', install: '免安裝費', router: 'Huawei BE3 Wi-Fi 7 路由器', note: '包 Now TV 探索或國際新聞組合（智能電視版）、豁免搬遷費、可加購每月 $68 換購指定家電', tag: '送Wi-Fi 7' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連路由器（私樓）', type: '私樓', speed: '1000M', price: 108, contract: '36 個月', install: '免安裝費', router: 'Huawei BE3 Wi-Fi 7 路由器', note: '包 Now TV 探索或國際新聞組合、豁免搬遷費、家居電話線服務、可加購每月 $68 換購指定家電', tag: '送Wi-Fi 7' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連 Disney+（公屋/居屋）', type: '公屋/居屋', speed: '1000M', price: 128, contract: '36 個月', install: '免安裝費', router: '租用 Linksys EA9350 Wi-Fi 6', note: '包 12 個月 Disney+、搬遷費津貼 $1,000、Now TV 探索或國際新聞組合、可加 $38 升級機頂盒', tag: '連Disney+' },
      { provider: '網上行 Netvigator', title: '1000M 獨享光纖入屋連 Disney+（私樓）', type: '私樓', speed: '1000M', price: 128, contract: '36 個月', install: '免安裝費', router: '租用 Linksys EA9350 Wi-Fi 6', note: '包 12 個月 Disney+、免搬遷費、Now TV 探索或國際新聞組合、可加 $38 升級機頂盒', tag: '連Disney+' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（公屋/居屋）', type: '公屋/居屋', speed: '2500M', price: 156, contract: '36 個月', install: '免安裝費', router: '按電訊商安排', note: '包 Now TV 基本台及二選一組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（公屋/居屋）', type: '公屋/居屋', speed: '2500M', price: 158, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、家居固網電話、搬遷費津貼 $1,000、Now TV 組合、可加 $38 升級機頂盒', tag: '2500M+Disney+' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋（私樓）', type: '私樓', speed: '2500M', price: 176, contract: '36 個月', install: '免安裝費', router: '按供應商安排', note: '包 Now TV 探索或國際新聞組合、家居電話線服務、免搬遷費、+$68 換購精美家電', tag: '高速2500M' },
      { provider: '網上行 Netvigator', title: '2500M 獨享光纖入屋連 Disney+（私樓）', type: '私樓', speed: '2500M', price: 178, contract: '36 個月', install: '免安裝費', router: '租用 Huawei V281S Wi-Fi 7', note: '包 12 個月 Disney+、Now TV 探索或國際新聞組合、豁免搬遷費、可加購每月 $68 換購指定家電', tag: '2500M+Disney+' },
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
      { provider: '香港寬頻 HKBN', title: '指定村屋 2500M 超快光纖特價', type: '村屋光纖', speed: '2500M', price: 258, contract: '24 個月', install: '全免', router: '可加配 Wi-Fi 7 (+$46 BE230 / +$66 RT-BE58U / +$86 BE25一對)', note: '指定村屋專屬優惠，加配機完約無需歸還', tag: '特價推薦' },
      { provider: '香港寬頻 HKBN', title: '村屋 200M 極速光纖入屋', type: '村屋光纖', speed: '200M', price: 298, contract: '27 個月', install: '全免', router: '—', note: '免 3 個月月費，平均月費 $264', tag: '平均$264' },
      { provider: '香港寬頻 HKBN', title: '村屋 500M 極速光纖入屋', type: '村屋光纖', speed: '500M', price: 328, contract: '27 個月', install: '全免', router: '—', note: '免 3 個月月費，平均月費 $292', tag: '平均$292' },
      { provider: '香港寬頻 HKBN', title: '村屋 1000M 極速光纖入屋', type: '村屋光纖', speed: '1000M', price: 378, contract: '27 個月', install: '全免', router: '—', note: '免 3 個月月費，平均月費 $336', tag: '平均$336' },
      { provider: '香港寬頻 HKBN', title: '村屋 2500M 超快光纖 + Wi-Fi 7', type: '村屋光纖', speed: '2500M', price: 382, contract: '27 個月', install: '全免', router: '送 Wi-Fi 7 BE230 路由器（完約無需歸還）', note: '八成速度保證，豁免 $680 安裝費', tag: '送Wi-Fi 7' },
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
    cta: '查看家居寬頻計劃 →',
    href: '#plans',
  },
  {
    badge: '村屋／免拉線',
    title: '村屋／5G 家居寬頻',
    desc: '住村屋、唐樓或者舊樓冇光纖入屋？3HK 5G 家居寬頻低至 $88／月免拉線插電即用，另有網上行、HKBN 及 HGC 村屋 1000M／2000M／2500M 光纖入屋方案。',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    alt: '香港村屋光纖及 5G 家居寬頻方案',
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
    desc: '新落成私樓、新居屋及公屋入伙，各大電訊商均會推出限時「新樓專享價」及免安裝費禮遇。現時 HGC 新入伙 2000M 光纖低至 $75／月並送 Wi-Fi 7 路由器。',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
    alt: '香港新建屋苑及新入伙公居屋私樓寬頻優惠',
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
  featured: [
    { name: '啟德新發展區屋苑', district: '九龍東', type: '私樓／新居屋', offer: '多台已鋪設 2000M／2500M 光纖，享新樓豁免安裝費及路由器優惠', status: '接受預約' },
    { name: '日出康城最新期數', district: '將軍澳', type: '私人屋苑', offer: '入伙專享月費折扣，最快 3–5 個工作天完成光纖拉線', status: '熱烈登記' },
    { name: '北部都會區／粉嶺北新盤', district: '新界北', type: '公屋／居屋／私樓', offer: '新入伙特惠價，可提早鎖定早鳥優惠', status: '接受預約' },
    { name: '屯門／元朗新落成屋苑', district: '新界西', type: '私樓／新居屋', offer: '2000M 入伙限定價，合約期內豁免搬遷費一次', status: '接受預約' },
  ],
  plans: [
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（36個月）', type: '新建屋苑專屬', speed: '2000M (2G)', price: 75, contract: '36 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: '入伙限定' },
    { provider: 'HGC 環電', title: '新建屋苑專屬 2000M 光纖（24個月）', type: '新建屋苑專屬', speed: '2000M (2G)', price: 99, contract: '24 個月', install: '豁免', router: '送 Wi-Fi 7 路由器', note: '合約期內豁免搬遷費一次', tag: '短約入伙' },
  ],
};

// ---------- 攻略文章 ----------
const guideArticles = [
  {
    tag: '格價必讀',
    date: '2026年12月',
    title: '香港家居寬頻點揀最抵？比較月費以外必睇 4 大隱藏條款',
    summary: '好多人只係睇每個月幾多錢，結果簽完先知要畀 $680 安裝費或者無得免費搬屋。呢篇教你點樣計「真實平均月費」，同埋簽約前必問 4 條問題。',
    points: [
      '將安裝費、預繳金額同免月費期數計入總合約支出，先睇到真正平均月費',
      '確認路由器係「免費送贈」定「合約期內借用」（完約要還機）',
      '租樓人士必問：合約期內搬屋收唔收搬遷費？新屋無覆蓋點解約？',
      '續約通常比新客轉台貴，建議合約到期前 2–3 個月開始格價',
    ],
  },
  {
    tag: '速度實測',
    date: '2026年12月',
    title: '1000M 定 2500M 夠用？香港家庭網速與 Wi-Fi 7 路由器配搭教學',
    summary: '升咗 2500M 但手機測速仲係得幾百 Mbps？問題往往出喺路由器同 LAN 線！一文睇清邊類家庭真係需要 2500M，同埋硬件要點配合。',
    points: [
      '1–3 人家庭睇 4K 影片及日常 WFH，1000M 光纖已經非常充裕',
      '屋企有 4 部以上裝置同時打機、下載大檔案或串流，升 2500M 體驗更明顯',
      '用 2500M 必須配合支援 2.5G WAN 接口嘅 Wi-Fi 6E / Wi-Fi 7 路由器及 Cat 6 或以上網線',
    ],
  },
  {
    tag: '村屋攻略',
    date: '2026年12月',
    title: '村屋／唐樓上網指南：5G 家居寬頻 vs 村屋光纖優缺點全分析',
    summary: '住村屋動輒畀成三百蚊拉光纖？比較 3HK 5G 寬頻（$88 起）同網上行、HKBN、HGC 村屋光纖嘅月費、安裝時間、穩定性同搬遷彈性。',
    points: [
      '5G 家居寬頻月費平一半以上，插電即用，唔使等師傅拉線',
      '擺放 5G 路由器時盡量貼近面向開揚景觀嘅窗邊，網速可提升 30%–50%',
      '如果屋企需要極低延遲（Ping 值）打競技遊戲，先考慮鋪設村屋光纖入屋',
    ],
  },
  {
    tag: '轉台教學',
    date: '2026年11月',
    title: '寬頻轉台唔斷網時間表：合約到期前幾耐申請最安全？',
    summary: '怕轉台期間屋企斷網影響返工？跟足呢個時間表，由格價、預約新台安裝到通知舊台截線，零縫隙無痛轉台。',
    points: [
      '到期前 60–90 日：向格價平台查詢地址最新轉台優惠，鎖定價錢',
      '到期前 30 日：正式向舊台提交終止服務通知（大部分供應商須 30 日前通知）',
      '到期前 7–10 日：預約新台師傅上門拉線安裝，確保新線暢通先正式停舊線',
    ],
  },
];

// ---------- 手機上台 PLAN（待更新真實價目） ----------
const mobilePlans = [];

const mobileFaqs = [
  { q: '攜號轉台（MNP）要幾耐？會唔會收唔到電話？', a: '一般攜號轉台需時約 3–5 個工作天。生效當日凌晨會自動切換訊號，只需換上新 SIM 卡即可使用，過程唔會影響號碼運作。' },
  { q: '行政費係咩？使唔使畀？', a: '部分電訊商會每月額外收取 $18 牌照及行政費，但經網上或特約渠道登記指定計劃通常可以合約期內全免，查詢時會為你核實。' },
  { q: 'FUP 降速係咩意思？', a: '用完計劃包含嘅全速 5G 數據後，速度會調整至指定上限並繼續無限任用，唔會額外收費。' },
];
