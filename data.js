/* ============================================================
   全站內容資料檔（唯一一份，五頁共用；唔好喺 HTML 入面再寫一次）
   ⚠️ 以下月費係公開資料整理嘅參考價，未經供應商確認，必須自行核實。
   ============================================================ */
window.site = {
  name: 'BroadbandPriceRite',
  nameZh: '寬頻抵價通',
  tagline: '香港家居寬頻計劃比較',
  wa: '85261234567',           // ← 換成你嘅 WhatsApp 號碼（只輸數字，唔好加 + 或空格）
  updated: '2026-11-30',
  src: '差餉物業估價署《樓宇名稱》(2026年10月)'
};

window.PROVIDERS = [
  { id:'hkbn',  name:'HKBN',           zh:'香港寬頻',     blurb:'香港第二大固網供應商，覆蓋約 250 萬用戶，自家光纖網絡', accent:'#e4002b', plans:5 },
  { id:'hgc',   name:'HGC',            zh:'環電',         blurb:'全港覆蓋最廣嘅固定網絡營辦商之一，月費普遍低',        accent:'#00a0e9', plans:6 },
  { id:'netvigator', name:'Netvigator', zh:'網上行（HKT）', blurb:'HKT 旗下固定寬頻品牌，海外及內地連線穩定',            accent:'#00a3e0', plans:2 },
  { id:'icable',name:'i-CABLE',        zh:'有線寬頻',     blurb:'有線電視系，常捆綁電視及家居電話，細單位低月費選擇多',  accent:'#f5a400', plans:2 }
];

window.PLANS = [
  // HKBN
  { id:'hkbn-1000', p:'hkbn', n:'1000M 光纖寬頻', s:1000, m:98,  m2:118, c:36, router:'Wi-Fi 6 路由器', install:'免安裝費', gifts:['送 3 個月月費','免行政費'], admin:'', note:'36 個月合約期內平均月費約 $108' },
  { id:'hkbn-2500', p:'hkbn', n:'2500M 光纖寬頻', s:2500, m:148, m2:168, c:36, router:'Wi-Fi 6E 路由器', install:'免安裝費', gifts:['送 Netflix 基本方案','送 3 個月月費'], admin:'', note:'需大廈支援 2.5GbE 端口' },
  { id:'hkbn-1000-24', p:'hkbn', n:'1000M 光纖寬頻（短約）', s:1000, m:128, m2:128, c:24, router:'Wi-Fi 6 路由器', install:'免安裝費', gifts:['免行政費'], admin:'', note:'24 個月短約，月費較高但綁定期短' },
  { id:'hkbn-500',  p:'hkbn', n:'500M 光纖寬頻',   s:500,  m:88,  m2:108, c:36, router:'Wi-Fi 6 路由器', install:'免安裝費', gifts:['送 2 個月月費'], admin:'', note:'適合 1–2 人家庭' },
  { id:'hkbn-10000',p:'hkbn', n:'10G 光纖寬頻',    s:10000,m:398, m2:398, c:36, router:'Wi-Fi 7 路由器', install:'免安裝費', gifts:['送 6 個月月費','專屬技術支援'], admin:'', note:'旗艦方案，需大廈光纖到戶' },
  // HGC
  { id:'hgc-1000',  p:'hgc',  n:'1000M 家居光纖',  s:1000, m:75,  m2:99,  c:36, router:'送 Wi-Fi 路由器', install:'免安裝費', gifts:['免行政費'], admin:'', note:'36 個月承諾期' },
  { id:'hgc-500',   p:'hgc',  n:'500M 家居光纖',   s:500,  m:62,  m2:89,  c:36, router:'送 Wi-Fi 路由器', install:'免安裝費', gifts:['免行政費'], admin:'', note:'入門之選，網上追劇足夠' },
  { id:'hgc-1000s', p:'hgc',  n:'1000M 家居光纖（短約）', s:1000, m:99, m2:99, c:24, router:'送 Wi-Fi 路由器', install:'免安裝費', gifts:['免行政費'], admin:'', note:'24 個月短約' },
  { id:'hgc-2500',  p:'hgc',  n:'2500M 家居光纖',  s:2500, m:119, m2:139, c:36, router:'Wi-Fi 6E 路由器', install:'免安裝費', gifts:['送 3 個月月費'], admin:'', note:'多人家庭／多裝置同時使用' },
  { id:'hgc-10g',   p:'hgc',  n:'10G 家居光纖',    s:10000,m:239, m2:259, c:36, router:'Wi-Fi 7 路由器', install:'免安裝費', gifts:['送 6 個月月費'], admin:'', note:'需大廈 FTTH' },
  { id:'hgc-100',   p:'hgc',  n:'100M 經濟光纖',   s:100,  m:55,  m2:79,  c:36, router:'基本路由器', install:'免安裝費', gifts:[], admin:'', note:'只上網睇片夠用，適合長者或獨居' },
  // Netvigator
  { id:'net-1000',  p:'netvigator', n:'Netvigator 1000M 光纖', s:1000, m:108, m2:108, c:30, router:'Wi-Fi 6 路由器', install:'免安裝費', gifts:['送 now E 體驗'], admin:'', note:'30 個月合約期' },
  { id:'net-2500',  p:'netvigator', n:'Netvigator 2500M 光纖', s:2500, m:158, m2:158, c:30, router:'Wi-Fi 6E 路由器', install:'免安裝費', gifts:['送 1O1O 5G 數據'], admin:'', note:'需大廈支援 2.5GbE' },
  // i-CABLE
  { id:'icable-1000', p:'icable', n:'有線 1000M 光纖', s:1000, m:108, m2:128, c:36, router:'Wi-Fi 6 路由器', install:'免安裝費', gifts:['送有線電視基本台'], admin:'', note:'可捆綁電視及家居電話' },
  { id:'icable-200',  p:'icable', n:'有線 200M 光纖',  s:200,  m:88,  m2:108, c:36, router:'基本路由器', install:'免安裝費', gifts:['送有線電視基本台'], admin:'', note:'細單位經濟之選' }
];

/* 速度分組（篩選用） */
window.SPEED_GROUPS = [
  { k:'all',  label:'不限',       test:() => true },
  { k:'s1',   label:'100–500M',   test:s => s <= 500 },
  { k:'s2',   label:'1000M',      test:s => s > 500 && s <= 1000 },
  { k:'s3',   label:'2500M 或以內', test:s => s > 1000 && s <= 2500 },
  { k:'s4',   label:'10G',        test:s => s > 2500 }
];
window.CONTRACT_GROUPS = [
  { k:'all', label:'不限',   test:() => true },
  { k:'24',  label:'24 個月', test:c => c <= 24 },
  { k:'30',  label:'30 個月', test:c => c > 24 && c <= 30 },
  { k:'36',  label:'36 個月', test:c => c > 30 }
];
