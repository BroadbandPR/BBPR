/* 品牌圖標：以實際 Logo 圖形繪製（SVG，可無損縮放） */
const LOGO_ICON = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="18.5" cy="20" r="12.5" fill="none" stroke="#0B2A5B" stroke-width="2.6" stroke-dasharray="62 16" stroke-dashoffset="14" transform="rotate(-40 18.5 20)"/>
  <g fill="none" stroke="#0B2A5B" stroke-width="2.1" stroke-linecap="round">
    <path d="M12.6 15.4a4.6 4.6 0 0 1 4.4 0"/>
    <path d="M20.2 15.4a4.6 4.6 0 0 1 4.4 0"/>
    <path d="M14.4 18.3a2.4 2.4 0 0 1 1.9 0"/>
    <path d="M21.4 18.3a2.4 2.4 0 0 1 1.9 0"/>
  </g>
  <rect x="12.4" y="20.4" width="11.6" height="4.6" rx="2.3" fill="#0B2A5B"/>
  <circle cx="14.4" cy="22.7" r="0.95" fill="#fff"/>
  <circle cx="28.6" cy="28.6" r="7.6" fill="#fff"/>
  <circle cx="28.6" cy="28.6" r="6.1" fill="#12A150"/>
  <path d="M25.6 28.7l2.1 2.2 3.9-4.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

/* 完整橫向 Logo（圖標 + 文字 + 中文副標），用於頂欄及頁尾 */
const LOGO_FULL = `<span class="logo-full">
  ${LOGO_ICON}
  <span class="logo-txt">
    <span class="logo-name"><b>Broadband</b><span class="g">PriceRite</span></span>
    <span class="logo-sub">香港寬頻報價比較平台</span>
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
