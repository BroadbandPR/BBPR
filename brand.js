/* 品牌圖標：款式 A（深藍圓底＋白環 Wi-Fi 波紋＋翠綠剔號，SVG 無損縮放） */
const LOGO_ICON = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="19.5" fill="#0B2A5B"/>
  <circle cx="20" cy="20" r="15.8" fill="none" stroke="#FFFFFF" stroke-width="2.1"/>
  <g fill="none" stroke="#FFFFFF" stroke-width="2.15" stroke-linecap="butt">
    <path d="M10.7 15.3a13.2 13.2 0 0 1 16.9-.6"/>
    <path d="M13.2 18.0a9.5 9.5 0 0 1 12.1-.4"/>
    <path d="M15.7 20.7a5.8 5.8 0 0 1 7.4-.2"/>
  </g>
  <polygon points="14.2,22.4 19.8,25.4 31.4,12.2 31.8,12.6 20.0,29.0" fill="#12A150"/>
</svg>`;

/* 完整橫向 Logo（圖標 + 文字 + 中文副標），用於頂欄及頁尾 */
const LOGO_FULL = `<span class="logo-full">
  ${LOGO_ICON}
  <span class="logo-txt">
    <span class="logo-name"><b>Broadband</b><span class="g">PriceRite</span></span>
    <span class="logo-sub">香港至抵寬頻報價網</span>
  </span>
</span>`;

/* 各電訊公司識別 Logo（無損 SVG，永不破圖） */
const COMPANY_BRANDS = {
  hgc: {
    color: '#C8102E',
    bg: '#FDF2F4',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#C8102E"/><text x="18" y="22.5" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800" font-family="Arial,sans-serif">HGC</text></svg>`,
  },
  hkbn: {
    color: '#0047BA',
    bg: '#EFF4FF',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#0047BA"/><rect x="5" y="6" width="26" height="4" rx="2" fill="#4ADE80"/><text x="18" y="25.5" text-anchor="middle" fill="#fff" font-size="10" font-weight="800" font-family="Arial,sans-serif">HKBN</text></svg>`,
  },
  netvigator: {
    color: '#F26522',
    bg: '#FFF5EF',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#F26522"/><path d="M18 7l8 11-8 11-8-11 8-11z" fill="#fff" opacity=".95"/><circle cx="18" cy="18" r="3.2" fill="#F26522"/></svg>`,
  },
  threehk: {
    color: '#00A859',
    bg: '#ECFDF5',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#111827"/><text x="18" y="25" text-anchor="middle" fill="#4ADE80" font-size="19" font-weight="900" font-family="Arial,sans-serif">3</text></svg>`,
  },
  icable: {
    color: '#0284C7',
    bg: '#F0F9FF',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#0284C7"/><text x="18" y="22.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800" font-family="Arial,sans-serif">i-CABLE</text></svg>`,
  },
  default: {
    color: '#0B2A5B',
    bg: '#F1F5F9',
    logo: `<svg class="co-logo" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#0B2A5B"/><circle cx="18" cy="18" r="7" fill="none" stroke="#4ADE80" stroke-width="2.5"/></svg>`,
  },
};

function getBrandKey(providerText) {
  const s = String(providerText || '').toLowerCase();
  if (s.includes('hgc') || s.includes('環電')) return 'hgc';
  if (s.includes('hkbn') || s.includes('香港寬頻')) return 'hkbn';
  if (s.includes('netvigator') || s.includes('網上行') || s.includes('hkt')) return 'netvigator';
  if (s.includes('3hk') || s.includes('3香港')) return 'threehk';
  if (s.includes('cable') || s.includes('有線')) return 'icable';
  return 'default';
}

function getBrand(providerText) {
  return COMPANY_BRANDS[getBrandKey(providerText)] || COMPANY_BRANDS.default;
}
