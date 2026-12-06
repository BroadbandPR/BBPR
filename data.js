// ============================================================
//  全站內容資料檔 —— 改呢個檔，5 個頁面同步更新
//  價錢一律標「參考價」，最終以供應商按地址核實為準
// ============================================================

const site = {
  name: 'BroadbandPriceRite',
  nameShort: 'PriceRite',
  domain: 'broadbandpricerite.com',
  phone: '6123 4567', // TODO: 換成你嘅 WhatsApp 報價號碼
  whatsapp: '85261234567', // TODO: 國際格式，唔好加空格同 +
  email: 'info@broadbandpricerite.com',
  updatedAt: '2026年11月',
};

// ---------- 主頁：四大台概覽 ----------
const providers = [
  {
    id: 'hkbn',
    name: '香港寬頻 HKBN',
    short: 'HKBN',
    desc: '香港其中一個最大型固網供應商，網絡覆蓋廣，附送 Wi-Fi 7 路由器，設有速度保證。',
    from: 98,
    speed: '1000M',
    contract: '24 / 36 個月',
    install: '豁免（原價 $680）',
    highlight: '送 Wi-Fi 7 路由器',
    href: 'hkbn',
    tone: 'navy',
  },
  {
    id: 'hgc',
    name: 'HGC 環電',
    short: 'HGC',
    desc: '前稱和記寬頻，自家光纖網絡，公居屋私樓同價，合約彈性係全場最強之一。',
    from: 75,
    speed: '1000M',
    contract: '24 / 36 / 39 個月',
    install: '全線豁免',
    highlight: '全場最低入場價',
    href: 'hgc',
    tone: 'green',
  },
  {
    id: 'netvigator',
    name: '網上行 Netvigator',
    short: 'Netvigator',
    desc: '香港電訊 HKT 旗下嘅固定寬頻品牌，海外及內地連線表現穩定，部分計劃安裝費較高。',
    from: 108,
    speed: '1000M',
    contract: '24 / 36 個月',
    install: '$0 – $680 不等',
    highlight: '海外連線穩定',
    href: 'broadband',
    tone: 'blue',
  },
  {
  id: 'others',
    name: '有線寬頻 i-CABLE',
    short: 'i-CABLE',
    desc: '前稱有線寬頻，自設網絡，屋苑覆蓋以舊有線 IP 區為主，月費定位貼近主流水平。',
    from: 88,
    speed: '1000M',
    contract: '24 / 36 個月',
    install: '$0 – $680 不等',
    highlight: '覆蓋須逐個地址核實',
    href: 'broadband',
    tone: 'grey',
  },
];

// ---------- 供應商索引（首頁搜尋、公司頁共用） ----------
const PROVIDERS = [
  { id: 'hkbn', name: '香港寬頻 HKBN', short: 'HKBN', tone: 'navy', from: 98, speed: '1000M',
    href: 'hkbn', install: '普遍豁免（原價 $680）',
    desc: '香港其中一個最大型固網供應商，覆蓋廣，附送較高階 Wi-Fi 7 路由器，設有速度保證。',
    intro: '香港寬頻（HKBN）係香港其中一個最大型嘅固網寬頻供應商，網絡覆蓋全港大部分私人屋苑同公共屋邨。佢哋嘅計劃特色係附送較高階嘅 Wi-Fi 7 路由器、設有速度保證，並提供「一戶兩線」等彈性組合。',
    points: ['送 Wi-Fi 7 路由器，唔使自己額外買', '部分計劃設 8 成速度保證', '可加「一戶兩線」，兩條線獨立使用', '標準安裝費原價 $680，目前普遍豁免'] },
  { id: 'hgc', name: 'HGC 環電', short: 'HGC', tone: 'green', from: 75, speed: '1000M',
    href: 'hgc', install: '全線豁免',
    desc: '前稱和記寬頻，自家光纖網絡，公居屋私樓大致同價，合約彈性係全場最強之一。',
    intro: 'HGC 環電（前稱和記寬頻）係香港主要固網供應商之一，以「價格實惠、合約靈活」見稱。HGC 提供真正嘅光纖入屋（FTTH）服務，公屋、居屋同私樓大致同價，係目前香港固網市場入面定價最進取、合約選擇最多嘅供應商之一。',
    points: ['公屋、居屋、私樓大致同價', '全線計劃豁免原價 $180–$680 嘅安裝費', '合約期內免一次搬遷費', '新址冇覆蓋一般可無罰金解約', '合約期選擇多：24 / 36 / 39 個月'] },
  { id: 'netvigator', name: '網上行 Netvigator', short: 'Netvigator', tone: 'blue', from: 108, speed: '1000M',
    href: 'netvigator', install: '$480 – $680 不等',
    desc: '香港電訊 HKT 旗下嘅固定寬頻品牌，海外及內地連線表現穩定，部分計劃安裝費較高。',
    intro: '網上行（Netvigator）係香港電訊 HKT 旗下嘅固定寬頻品牌，係香港歷史最悠久嘅 ISP 之一，骨幹網絡同海外、內地連線資源都相當充足。計劃定價屬中高檔，安裝費按屋苑身分而異。',
    points: ['HKT 骨幹網絡，海外及內地連線穩定', '可與 now TV、流動服務組合成優惠', '公屋與私樓安裝費不同', '特色增值服務選擇較多', '覆蓋以舊有電話線及光纖區為主'] },
  { id: 'others', name: '有線寬頻 i-CABLE', short: 'i-CABLE', tone: 'grey', from: 88, speed: '1000M',
    href: 'icable', install: '預繳 $300 分期回贈',
    desc: '前稱有線寬頻，自設網絡，屋苑覆蓋以舊有線 IP 區為主，月費定位貼近主流水平。',
    intro: '有線寬頻 i-CABLE（前稱香港有線寬頻）自設光纖同同軸網絡，喺舊式大型私人屋苑同部分新界地區有穩固嘅用戶基礎。計劃定價貼近主流，常與電視服務捆綁。',
    points: ['自設網絡，舊式大型屋苑部署成熟', '可與有線電視服務捆綁', '月費定位貼近主流水平', '覆蓋須逐個地址核實'] },
];

// 每間公司嘅計劃清單（日後換成你提供嘅真實報價，只需改呢段）
const PLANS_BY_PROVIDER = {
  hkbn: [
    { speed: '1000M', price: 109, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '單線標準價' },
    { speed: '1000M', price: 98, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '送 3 個月，平均約 $89.8', tag: '熱賣' },
    { speed: '1000M', price: 188, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版，適合租客' },
    { speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '多裝置家庭、打機首選' },
    { speed: '10G', price: 299, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '極速旗艦，需大廈光纖支援' },
  ],
  hgc: [
    { speed: '1000M', price: 75, contract: '36 個月', install: '豁免', router: '—', note: '淨寬頻最平，適合已有路由器', tag: '平價極限' },
    { speed: '1000M', price: 89, contract: '39 個月', install: '豁免', router: 'Wi-Fi 6', note: '長約包機，唔使額外買路由器', tag: '無腦包機' },
    { speed: '1000M', price: 99, contract: '24 個月', install: '豁免', router: '可加 $20/月', note: '短約最啱租客' },
    { speed: '2000M', price: 119, contract: '36 個月', install: '豁免', router: '—', note: '2×1000M 獨立 IP，雙路分流' },
    { speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '2.5G 極速＋Wi-Fi 7 路由器', tag: '極速機皇' },
    { speed: '2500M', price: 159, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版極速方案' },
  ],
  netvigator: [
    { speed: '1000M', price: 108, contract: '30 個月', install: '公屋 $480 / 私樓 $680', router: '—', note: '推廣價，海外及內地連線較穩' },
    { speed: '1000M', price: 128, contract: '24 個月', install: '公屋 $480 / 私樓 $680', router: '可加租', note: '短約版，安裝費須另外預算' },
  ],
  others: [
    { speed: '1000M', price: 88, contract: '36 個月', install: '預繳 $300 分期回贈', router: '—', note: '舊式大型屋苑部署成熟' },
    { speed: '1000M', price: 98, contract: '24 個月', install: '預繳 $300 分期回贈', router: '—', note: '短約版，合約期內免一次搬遷' },
  ],
};

// ---------- 計劃資料 ----------
// ---------- 全港寬頻計劃 ----------
const homePlans = [
  { provider: 'HGC 環電', speed: '1000M', price: 75, contract: '36 個月', install: '豁免', router: '—', note: '淨寬頻入門價，適合已有路由器', tag: '最平' },
  { provider: 'HGC 環電', speed: '1000M', price: 89, contract: '39 個月', install: '豁免', router: 'Wi-Fi 6', note: '長約包路由器，唔使另外買', tag: '' },
  { provider: 'HGC 環電', speed: '1000M', price: 99, contract: '24 個月', install: '豁免', router: '可加 $20/月', note: '短約之選，適合租客', tag: '' },
  { provider: 'HGC 環電', speed: '2000M', price: 119, contract: '36 個月', install: '豁免', router: '—', note: '2×1000M 雙線，打機睇片互不干擾', tag: '' },
  { provider: 'HGC 環電', speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '性價比最高嘅極速方案', tag: '極速之選' },
  { provider: 'HGC 環電', speed: '2500M', price: 159, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版極速，適合唔想綁長約', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '1000M', price: 98, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '送 3 個月，平均約 $89.8', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '1000M', price: 109, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '單線標準價，送 Wi-Fi 7 路由器', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '1000M', price: 188, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版，適合租客或短期居住', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '多裝置家庭、打機首選', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '10G', price: 299, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '極速旗艦，需大廈光纖支援', tag: '' },
  { provider: 'Netvigator 網上行', speed: '1000M', price: 108, contract: '30 個月', install: '公屋 $480 / 私樓 $680', router: '—', note: '推廣價，海外及內地連線較穩', tag: '' },
  { provider: 'Netvigator 網上行', speed: '1000M', price: 128, contract: '24 個月', install: '公屋 $480 / 私樓 $680', router: '可加租', note: '短約版，安裝費須另外預算', tag: '' },
  { provider: 'i-CABLE 有線', speed: '1000M', price: 88, contract: '36 個月', install: '預繳 $300 分期回贈', router: '—', note: '舊式大型屋苑部署成熟', tag: '' },
  { provider: 'i-CABLE 有線', speed: '1000M', price: 98, contract: '24 個月', install: '預繳 $300 分期回贈', router: '—', note: '短約版，合約期內免一次搬遷', tag: '' },
];

// ---------- HKBN ----------
const hkbn = {
  intro:
    '香港寬頻（HKBN）係香港其中一個最大型嘅固網寬頻供應商，網絡覆蓋全港大部分私人屋苑同屋邨。佢哋嘅計劃特色係附送較高階嘅 Wi-Fi 7 路由器、設有速度保證，並提供「一戶兩線」等彈性組合。2026 年中國移動完成收購香港寬頻後，前台品牌仍然獨立營運，計劃內容同報價維持分開。',
  points: [
    '送 Wi-Fi 7 路由器，唔使自己額外買',
    '部分計劃設 8 成速度保證',
    '可加「一戶兩線」，兩條線獨立使用',
    '標準安裝費原價 $680，目前普遍豁免',
  ],
  plans: [
    { speed: '1000M', price: 109, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '單線標準價' },
    { speed: '1000M', price: 98, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '送 3 個月，平均約 $89.8', tag: '熱賣' },
    { speed: '1000M', price: 188, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版，適合租客' },
    { speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '多裝置家庭、打機首選' },
    { speed: '10G', price: 299, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '極速旗艦，需大廈支援' },
  ],
  faqs: [
    { q: 'HKBN 寬頻最平幾多錢？', a: '2026 年 11 月參考價，1000M 計劃月費約 $98（36 個月合約，送 3 個月後平均約 $89.8），實際報價會按你嘅屋苑同地址覆蓋而變。' },
    { q: 'HKBN 安裝要幾耐？', a: '一般情況下，光纖入屋安裝約需 5–10 個工作天；如果大廈已經有 HKBN 機房，可以更快。標準安裝費原價 $680，目前大部分計劃都豁免。' },
    { q: '合約期未滿搬屋點算？', a: '大部分計劃合約期內可享一次免費搬遷，新址如果冇覆蓋，一般可以無罰金解約，但一定要喺簽約前向銷售員確認條款。' },
  ],
};

// ---------- HGC ----------
const hgc = {
  intro:
    'HGC 環電（前稱和記寬頻）係香港主要固網供應商之一，以「價格實惠、合約靈活」見稱。HGC 提供真正嘅光纖入屋（FTTH）服務，公屋、居屋同私樓同價，係目前香港固網市場入面定價最進取、合約選擇最多嘅供應商之一。',
  points: [
    '公屋、居屋、私樓同價，唔使擔心被分級',
    '全線計劃豁免原價 $180–$680 嘅安裝費',
    '合約期內免一次搬遷費',
    '新址冇覆蓋可以無罰金解約',
    '合約期選擇多：24 / 36 / 39 個月',
  ],
  plans: [
    { speed: '1000M', price: 75, contract: '36 個月', install: '豁免', router: '—', note: '淨寬頻最平，適合已有路由器', tag: '平價極限' },
    { speed: '1000M', price: 89, contract: '39 個月', install: '豁免', router: 'Wi-Fi 6', note: '長約包機，唔使額外買路由器', tag: '無腦包機' },
    { speed: '1000M', price: 99, contract: '24 個月', install: '豁免', router: '可加 $20/月', note: '短約最啱租客', tag: '靈活短約' },
    { speed: '2000M', price: 119, contract: '36 個月', install: '豁免', router: '—', note: '2×1000M 獨立 IP，雙路分流', tag: '雙路分流' },
    { speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '2.5G 極速＋免費 Wi-Fi 7 路由器', tag: '極速機皇' },
    { speed: '2500M', price: 159, contract: '24 個月', install: '豁免', router: 'Wi-Fi 7', note: '短約版極速方案' },
  ],
  faqs: [
    { q: 'HGC 寬頻穩定唔穩定？', a: 'HGC 用自家光纖網絡，喺舊式大型屋苑同商業區覆蓋率都高。實際穩定性會受大廈機房同屋內拉線影響，建議簽約前問清楚係咪真係光纖入屋（FTTH）。' },
    { q: 'HGC 有冇公屋優惠？', a: '有。HGC 向來公屋、居屋、私樓同價，指定新入伙公居屋更曾推出 2000M $75/月嘅限時優惠，實際以你嘅地址查詢為準。' },
    { q: 'HGC 合約期有邊幾種？', a: '目前有 24、36 同 39 個月三種。24 個月月費稍高但彈性大；39 個月通常包路由器，月費最低。' },
  ],
};

// ---------- 商業寬頻 ----------
const business = {
  plans: [
    { provider: 'HGC 環電', speed: '100M', price: 118, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '微型團隊、POS 系統入門之選' },
    { provider: 'HKBN 企業', speed: '500M', price: 128, contract: '24 個月', ip: '動態 IP ×1', install: '$300', note: '500M 級別性價比最高' },
    { provider: 'HGC 環電', speed: '500M', price: 148, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '升一級速度只加約 $20' },
    { provider: 'HKBN 企業', speed: '1000M', price: 186, contract: '24 個月', ip: '動態 IP ×1', install: '$300', note: '1000M 最平方案' },
    { provider: 'HGC 環電', speed: '1000M', price: 198, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '中小企主流之選', tag: '熱賣' },
    { provider: 'HKBN 企業', speed: '2500M', price: 215, contract: '24 個月', ip: '動態 IP ×1', install: '$300', note: '對稱速度，上載檔案快' },
    { provider: 'HKT 商業光纖', speed: '300M', price: 268, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '覆蓋最廣，穩陣之選' },
    { provider: 'HGC 環電', speed: '2000M', price: 248, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '下載 2000M／上載 1000M' },
    { provider: 'HKT 商業光纖', speed: '1000M', price: 368, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '簽 36 個月免一次搬遷' },
    { provider: 'HKBN 企業', speed: '5000M', price: 439, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '30 人以上大型辦公室' },
  ],
  tips: [
    { t: '點樣估計要幾多頻寬？', d: '一般建議每位員工預留 20–50Mbps。10 人辦公室用 500M 已經夠；如果成日開視像會議，就揀 1000M 或以上。' },
    { t: '固定 IP 使唔使加錢？', d: '大部分計劃升級一個固定 IP 大約每月加 $40–$50。要架設公司伺服器、監控系統或者遠端連線先需要，一般文書用動態 IP 就夠。' },
    { t: '商舖同寫字樓價錢一樣嗎？', d: '唔一樣。商場、工廈、街舖嘅報價會因為大廈機房同拉線難度而不同，一定要提供實際地址先有準確報價。' },
    { t: 'SLA 保障係咩？', d: '即係服務水平協議，寫明修復時限。如果斷線會直接影響收入（例如網店、金融），就值得揀有 SLA 嘅計劃，甚至加一條備援線路。' },
  ],
};

// ---------- 手機上台 ----------
const mobilePlans = [
  { provider: '中國移動', name: '本地上網首選', data: '100GB', price: 149, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '平均每 GB 最平' },
  { provider: '3HK', name: '5G SIM 月費計劃', data: '100GB', price: 197, contract: '36 個月', admin: '豁免', roam: '中澳數據另計', note: '攜號轉台平均月費' },
  { provider: 'csl', name: '5G 服務計劃', data: '100GB', price: 198, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '覆蓋穩定，門市多' },
  { provider: '中國聯通', name: '本地數據無憂計劃', data: '100GB', price: 198, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '網上申請送額外數據' },
  { provider: '香港寬頻', name: '流動通訊 30GB', data: '30GB', price: 78, contract: '24 個月', admin: '豁免', roam: '3GB 中澳', note: '學生／青年優惠價' },
  { provider: 'SmarTone', name: '5G Starter', data: '30GB', price: 139, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '入門層' },
  { provider: 'SmarTone', name: '5G Premier', data: '60GB', price: 179, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '中階之選' },
  { provider: '3HK', name: '5G 進階之選', data: '110GB', price: 239, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '大用量用家' },
  { provider: 'csl', name: '5G 大數據計劃', data: '250GB', price: 498, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '極高用量／熱點分享' },
];

const mobileFaqs = [
  { q: '上台同月費計劃有咩分別？', a: '「上台」即係開一個新嘅流動電話合約，通常綁定 24 或 36 個月；「月費計劃」就係你揀嘅收費組合。兩者喺日常講法入面基本上係同一件事。' },
  { q: '行政費係咩？使唔使畀？', a: '部分供應商會每月收約 $18 流動服務牌照及行政費。而家好多網上台計劃都會豁免，簽約前一定要問清楚係咪合約期內全免。' },
  { q: '上台之前要準備咩？', a: '身份證明文件、現有號碼（如果係攜號轉台）、以及確認你嘅身分係新客、轉台定續約——三種身分嘅優惠通常唔同。' },
  { q: 'FUP 降速係咩意思？', a: '即係公平使用政策。用完計劃嘅全速數據之後，速度會被降到某個上限（例如 1Mbps 或 5Mbps）。揀計劃時除咗睇 GB 數，都要留意降速之後仲夠唔夠用。' },
];
