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

/* 完整橫向 Logo（圖標 + 文字 + 中文副標），用於頁尾及手機版頂欄 */
const LOGO_FULL = `<span class="logo-full">
  ${LOGO_ICON}
  <span class="logo-txt">
    <span class="logo-name"><b>Broadband</b><span class="g">PriceRite</span></span>
    <span class="logo-sub">香港寬頻報價比較平台</span>
  </span>
</span>`;
