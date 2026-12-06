// ============================================================
//  全站內容資料檔 —— 改呢個檔，全站頁面同步更新
//  價錢目前為佔位參考價，稍後可一次過換成最新真實報價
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
    desc: '光纖入屋為主，適合公屋、居屋及私人屋苑；覆蓋與最新月費須按地址核實。',
    href: '#plans',
    page: 'index.html#plans',
  },
  {
    id: '5g',
    label: '村屋/5G寬頻',
    icon: 'wifi5g',
    desc: '免拉線即插即用，適合村屋、唐樓及無光纖覆蓋單位；先查 5G 接收表現更穩陣。',
    href: '5g-village.html',
    page: '5g-village.html',
  },
  {
    id: 'business',
    label: '商業寬頻',
    icon: 'office',
    desc: '適合寫字樓、商舖、工廈及網店，支援固定 IP、對稱上下載及商業級 SLA 保障。',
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

// ---------- 主頁：四大台概覽 ----------
const providers = [
  {
    id: 'hkbn',
    name: '香港寬頻 HKBN',
    short: 'HKBN',
    filterName: '香港寬頻 HKBN',
    desc: '香港主要固網供應商之一，光纖覆蓋廣泛，部分計劃附送 Wi-Fi 7 路由器及速度保證。',
    from: 98,
    speed: '1000M',
    contract: '24 / 36 個月',
    install: '豁免（參考）',
    highlight: '送 Wi-Fi 7 路由器',
    tone: 'navy',
  },
  {
    id: 'hgc',
    name: 'HGC 環電',
    short: 'HGC',
    filterName: 'HGC 環電',
    desc: '自家光纖入屋網絡，公居屋及私樓定價具競爭力，合約期彈性高。',
    from: 75,
    speed: '1000M',
    contract: '24 / 36 / 39 個月',
    install: '全線豁免（參考）',
    highlight: '高性價比入門',
    tone: 'green',
  },
  {
    id: 'netvigator',
    name: '網上行 Netvigator',
    short: 'Netvigator',
    filterName: 'Netvigator 網上行',
    desc: 'HKT 旗下光纖寬頻，全港覆蓋率極高，海外及內地連線穩定，適合打機及在家工作。',
    from: 108,
    speed: '1000M',
    contract: '24 / 30 / 36 個月',
    install: '按屋苑核實',
    highlight: '海外連線穩定',
    tone: 'blue',
  },
  {
    id: 'icable',
    name: '有線寬頻 i-CABLE',
    short: 'i-CABLE',
    filterName: 'i-CABLE 有線',
    desc: '於傳統大型屋苑部署成熟，提供多款入門光纖月費選擇，覆蓋須按座數核實。',
    from: 88,
    speed: '1000M',
    contract: '24 / 36 個月',
    install: '按計劃核實',
    highlight: '大屋苑穩定覆蓋',
    tone: 'grey',
  },
];

// ---------- 首頁 SEO 六大主題圖文卡片 ----------
const seoCategories = [
  {
    badge: '家居光纖',
    title: '公屋／居屋／私樓寬頻比較',
    desc: '香港公屋、居屋及私人屋苑的寬頻安裝費、公眾機房覆蓋及優惠價錢各有不同。一次過對比 1000M、2500M 及 10G 光纖入屋月費，避開隱藏條款，幫你搵出最抵新裝或轉台方案。',
    img: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=900&q=80',
    alt: '香港公屋居屋及私人屋苑家居光纖寬頻比較',
    cta: '查看家居寬頻計劃 →',
    href: '#plans',
  },
  {
    badge: '免拉線方案',
    title: '村屋／5G 家居寬頻',
    desc: '住村屋、唐樓或者舊樓冇光纖入屋？5G 家居寬頻插電即用，毋須鑽牆拉線，最高下載速度媲美固網寬頻。支援 7 日試用及全港多區覆蓋查詢，幫你避開收訊盲點。',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    alt: '香港村屋及唐樓 5G 家居寬頻免拉線方案',
    cta: '查看村屋／5G 寬頻計劃 →',
    href: '5g-village.html',
  },
  {
    badge: '企業專線',
    title: '商業寬頻及公司上網',
    desc: '專為香港寫字樓、地舖、工廈及網店而設的商業光纖寬頻。比較不同電訊商的對稱上下載頻寬、固定 IP（Static IP）配置、POS 系統穩定性及商業級 SLA 故障修復保障。',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    alt: '香港寫字樓商舖工廈商業光纖寬頻報價',
    cta: '查看商業寬頻計劃 →',
    href: 'business.html',
  },
  {
    badge: '新盤限定',
    title: '新建屋苑入伙寬頻優惠',
    desc: '新落成私樓、新居屋及過渡性房屋入伙，各大電訊商均會推出限時「新樓專享價」及免安裝費回贈。提早預約拉線安裝，收樓當日即可上網，快人一步鎖定早鳥優惠。',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
    alt: '香港新建屋苑及新入伙公居屋私樓寬頻優惠',
    cta: '查看新建屋苑入伙優惠 →',
    href: 'new-estates.html',
  },
  {
    badge: '實用指南',
    title: '寬頻格價及轉台攻略文章',
    desc: '合約就快到期點樣續約最著數？1000M 同 2500M 實際差幾遠？Wi-Fi 7 路由器點揀先唔會浪費網速？精選香港人最關心的寬頻避伏貼士、搬屋轉台教學及實測心得。',
    img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
    alt: '香港家居寬頻格價續約轉台及路由器攻略文章',
    cta: '閱讀寬頻攻略文章 →',
    href: 'guides.html',
  },
  {
    badge: '5G 流動數據',
    title: '手機 PLAN 上台／轉台比較',
    desc: '整合全港主要流動網絡商 5G 月費計劃，由高性價比學生／入門 Plan 到 100GB 以上大數據及中港澳大灣區漫遊 Plan 一目了然，助你豁免 $18 行政費，輕鬆攜號轉台。',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    alt: '香港 5G 手機上台及攜號轉台月費計劃比較',
    cta: '查看手機 PLAN 計劃 →',
    href: 'mobile.html',
  },
];

// ---------- 家居寬頻計劃（稍後可替換最新價錢） ----------
const homePlans = [
  { provider: 'HGC 環電', speed: '1000M', price: 75, contract: '36 個月', install: '豁免', router: '—', note: '淨寬頻入門參考價，適合已有路由器', tag: '熱門' },
  { provider: 'HGC 環電', speed: '1000M', price: 89, contract: '39 個月', install: '豁免', router: 'Wi-Fi 6', note: '長約包路由器參考價', tag: '' },
  { provider: 'HGC 環電', speed: '1000M', price: 99, contract: '24 個月', install: '豁免', router: '可加配', note: '短約之選，適合租客', tag: '' },
  { provider: 'HGC 環電', speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '2.5G 極速方案參考價', tag: '極速之選' },
  { provider: '香港寬頻 HKBN', speed: '1000M', price: 98, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '附送路由器參考價', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '2500M', price: 139, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '多裝置家庭、打機之選', tag: '' },
  { provider: '香港寬頻 HKBN', speed: '10G', price: 299, contract: '36 個月', install: '豁免', router: 'Wi-Fi 7', note: '旗艦 10G，需大廈支援', tag: '' },
  { provider: 'Netvigator 網上行', speed: '1000M', price: 108, contract: '30 個月', install: '按屋苑核實', router: '—', note: '海外及內地連線穩定', tag: '' },
  { provider: 'i-CABLE 有線', speed: '1000M', price: 88, contract: '36 個月', install: '按計劃核實', router: '—', note: '舊式大型屋苑部署成熟', tag: '' },
];

// ---------- 村屋 / 5G 寬頻計劃（稍後可替換最新價錢） ----------
const village5g = {
  plans: [
    { provider: 'SmarTone 5G', speed: '5G 無限數據', price: 148, contract: '24 個月', router: '包 5G Wi-Fi 6 路由器', install: '免拉線', note: '7 日免費試用保證（參考）', tag: '熱門' },
    { provider: '3HK 5G', speed: '5G 無限數據', price: 138, contract: '24 個月', router: '包 5G 路由器', install: '免拉線', note: '適合村屋及唐樓（參考）', tag: '' },
    { provider: 'CMHK 5G', speed: '5G 無限數據', price: 128, contract: '24 個月', router: '可租用／自備', install: '免拉線', note: '入門平價 5G 寬頻（參考）', tag: '平價之選' },
    { provider: '網上行 村屋光纖', speed: '1000M 光纖', price: 298, contract: '24 個月', router: '—', install: '須現場報價', note: '只限已鋪設光纖之村屋', tag: '' },
  ],
  points: [
    '免預約師傅上門鑽牆拉線，收機插電 5 分鐘即刻全屋上網',
    '特別適合新界村屋、舊式唐樓、無固網覆蓋單位或短期租客',
    '搬屋只需拔走插頭帶去新屋，零搬遷費、唔怕新址無覆蓋',
    '申請前可經 WhatsApp 免費查詢所屬村落或大廈嘅 5G 接收表現',
  ],
  faqs: [
    { q: '村屋用 5G 寬頻打機同睇 4K 影片順唔順？', a: '只要屋內窗邊收到良好 5G 訊號，一般下載速度可達 150Mbps – 500Mbps 以上，睇 4K Netflix、YouTube 同視像會議都十分流暢。建議申請前先由專員查清附近發射站覆蓋。' },
    { q: '5G 家居寬頻有冇數據上限（FUP）？', a: '不同電訊商條款略有不同，部分為全速無限，部分於每月用量達 200GB–300GB 後會於繁忙時間調整網絡優次。我哋會喺報價時講清楚每間條款。' },
  ],
};

// ---------- 商業寬頻（稍後可替換最新價錢） ----------
const business = {
  plans: [
    { provider: 'HGC 環電商業', speed: '100M', price: 118, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '微型團隊、POS 系統入門（參考）', tag: '' },
    { provider: 'HKBN 企業', speed: '500M', price: 128, contract: '24 個月', ip: '動態 IP ×1', install: '按地址核實', note: '中小企高性價比（參考）', tag: '' },
    { provider: 'HGC 環電商業', speed: '1000M', price: 198, contract: '24 個月', ip: '動態 IP ×1', install: '豁免', note: '中小企寫字樓主流（參考）', tag: '熱賣' },
    { provider: 'HKBN 企業', speed: '2500M', price: 215, contract: '24 個月', ip: '動態 IP ×1', install: '按地址核實', note: '上下載高頻寬（參考）', tag: '' },
    { provider: 'HKT 商業光纖', speed: '1000M', price: 368, contract: '24 個月', ip: '可升級固定 IP', install: '豁免', note: '全港商廈覆蓋最廣（參考）', tag: '穩陣之選' },
  ],
  tips: [
    { t: '點樣估計公司需要幾多頻寬？', d: '一般建議每位員工預留 20–50Mbps。10 人辦公室用 500M 已足夠；如果成日開視像會議或上載設計檔，建議揀 1000M 或以上。' },
    { t: '固定 IP（Static IP）使唔使加錢？', d: '要架設公司伺服器、CCTV 遠端監控或 VPN 連線先需要固定 IP，大部分計劃加配一個固定 IP 每月約加 $40–$50。' },
    { t: '商舖、工廈同甲級寫字樓價錢一樣嗎？', d: '唔一樣。商場、工廈同街舖會因應大廈機房及拉線難度有不同報價，提供實際商業地址即可免費核實。' },
    { t: '需唔需要備援線路（Backup Line）？', d: '如果餐廳 POS、金融或網店直播唔可以斷線，建議加一條平價 5G 商業寬頻或另一間電訊商嘅光纖作後備線。' },
  ],
};

// ---------- 新建屋苑入伙優惠（稍後可替換最新價錢） ----------
const newEstates = {
  featured: [
    { name: '啟德新發展區屋苑', district: '九龍東', type: '私樓／新居屋', offer: '多台已鋪設 2500M／10G 光纖，享新樓豁免安裝費及路由器優惠', status: '接受預約' },
    { name: '日出康城最新期數', district: '將軍澳', type: '私人屋苑', offer: '入伙專享月費折扣，最快 3–5 個工作天完成光纖拉線', status: '熱烈登記' },
    { name: '北部都會區／粉嶺北新盤', district: '新界北', type: '公屋／居屋／私樓', offer: '新入伙特惠價，同步申請寬頻＋手機 PLAN 額外回贈', status: '接受預約' },
    { name: '屯門／元朗新落成屋苑', district: '新界西', type: '私樓／新居屋', offer: '1000M 及 2500M 入伙限定價，合約期內免費搬遷一次', status: '接受預約' },
  ],
  plans: [
    { provider: 'HGC 環電', speed: '1000M', price: 75, contract: '36 個月', install: '新樓豁免', router: '可加配', note: '新入伙公居屋／私樓參考價', tag: '入伙限定' },
    { provider: '香港寬頻 HKBN', speed: '2500M', price: 139, contract: '36 個月', install: '新樓豁免', router: '送 Wi-Fi 7', note: '新樓高網速首選參考價', tag: '熱門' },
    { provider: 'Netvigator 網上行', speed: '1000M', price: 108, contract: '30 個月', install: '新樓優惠', router: '可加租', note: '需核實大廈最新覆蓋進度', tag: '' },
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
    date: '2026年11月',
    title: '村屋／唐樓上網指南：5G 家居寬頻 vs 村屋光纖優缺點全分析',
    summary: '住村屋動輒畀成三百蚊拉舊線？比較 5G 寬頻同村屋光纖嘅月費、安裝時間、穩定性同搬遷彈性，幫你決定邊種最適合你間屋。',
    points: [
      '5G 家居寬頻月費平一半以上，插電即用，唔使等師傅拉線',
      '擺放 5G 路由器時盡量貼近面向開揚景觀嘅窗邊，網速可提升 30%–50%',
      '如果屋企需要極低延遲（Ping 值）打競技遊戲，先考慮鋪設光纖入屋',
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

// ---------- 手機上台 PLAN（稍後可替換最新價錢） ----------
const mobilePlans = [
  { provider: '中國移動 CMHK', name: '5G 本地大數據', data: '100GB', price: 149, contract: '24 個月', admin: '豁免', roam: '中澳數據可加配', note: '平均每 GB 性價比高（參考）', tag: '熱門' },
  { provider: '3HK', name: '5G SIM 月費計劃', data: '100GB', price: 197, contract: '36 個月', admin: '豁免', roam: '中澳數據另計', note: '攜號轉台參考月費', tag: '' },
  { provider: 'csl', name: '5G 服務計劃', data: '100GB', price: 198, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '覆蓋穩定（參考）', tag: '' },
  { provider: 'SmarTone', name: '5G Starter', data: '30GB', price: 139, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '入門 5G（參考）', tag: '' },
  { provider: 'SmarTone', name: '5G Premier', data: '60GB', price: 179, contract: '24 個月', admin: '豁免', roam: '中澳數據另計', note: '中階之選（參考）', tag: '' },
  { provider: '香港寬頻流動', name: '流動通訊 30GB', data: '30GB', price: 78, contract: '24 個月', admin: '豁免', roam: '包 3GB 中澳', note: '入門平價參考', tag: '最平' },
];

const mobileFaqs = [
  { q: '攜號轉台（MNP）要幾耐？會唔會收唔到電話？', a: '一般攜號轉台需時約 3–5 個工作天。生效當日凌晨會自動切換訊號，只需換上新 SIM 卡即可使用，過程唔會影響號碼運作。' },
  { q: '行政費係咩？使唔使畀？', a: '部分電訊商會每月額外收取 $18 牌照及行政費，但經網上或特約渠道登記指定計劃通常可以合約期內全免，查詢時會為你核實。' },
  { q: 'FUP 降速係咩意思？', a: '用完計劃包含嘅全速 5G 數據後，速度會調整至指定上限（例如 1Mbps 或 5Mbps）並繼續無限任用，唔會額外收費。' },
];
