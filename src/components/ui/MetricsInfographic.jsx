import React from 'react';

const INK = '#243442';
const CORAL = '#E06340';
const CORAL_SOFT = '#F3C7B8';
const TEAL = '#1D7D72';
const TEAL_SOFT = '#A9D2CC';
const AMBER = '#D5922E';
const AMBER_SOFT = '#F3DFB8';
const SLATE = '#5C7287';
const SLATE_SOFT = '#CFD8E1';

const HeaderSwatchArt = () => (
  <svg
    viewBox="0 0 210 105"
    fill="none"
    aria-hidden="true"
    className="hidden sm:block pointer-events-none select-none w-44 md:w-52 shrink-0"
  >
    {/* Subtle wireframe grid lines */}
    <path d="M8 38H205M52 4V98M122 4V98M168 4V98" stroke="#CBD2D9" strokeWidth="1" />
    {/* Toggle wireframe */}
    <rect x="14" y="14" width="28" height="14" rx="7" fill="none" stroke="#B6BEC7" strokeWidth="1.2" />
    <circle cx="21" cy="21" r="4.5" fill="#CBD2D9" />
    {/* Soft amber dot */}
    <circle cx="70" cy="20" r="9.5" fill={AMBER_SOFT} />
    {/* Wireframe X box */}
    <rect x="92" y="10" width="22" height="22" rx="2" stroke="#B6BEC7" strokeWidth="1" />
    <path d="M92 10L114 32M114 10L92 32" stroke="#CBD2D9" strokeWidth="1" />
    {/* Mini bar glyph */}
    <rect x="134" y="21" width="6" height="8" rx="1" fill="#CFD6DD" />
    <rect x="142" y="14" width="6" height="15" rx="1" fill="#CFD6DD" />
    <rect x="150" y="24" width="6" height="5" rx="1" fill="#CFD6DD" />
    {/* Image wireframe card */}
    <rect x="174" y="12" width="30" height="22" rx="3" fill="#F4F2EC" stroke="#B6BEC7" strokeWidth="1" />
    <circle cx="182" cy="19" r="2.2" fill="#CBD2D9" />
    <path d="M177 30L185 23L190 27L196 21L202 30H177Z" fill="#DCE1E6" />
    {/* Small grid square */}
    <rect x="65" y="48" width="12" height="12" rx="2" fill="#DCE1E6" />
    <rect x="146" y="72" width="13" height="13" rx="2" fill={AMBER_SOFT} />
    {/* Soft blue arc */}
    <path d="M148 34C148 52 162 66 180 66" stroke="#D5DCE4" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

    {/* Pantone / color swatch fan */}
    <g transform="translate(106 36)">
      {/* Back warm amber swatch */}
      <g transform="rotate(34 6 48)">
        <rect x="0" y="0" width="16" height="52" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
        <rect x="2.5" y="3" width="11" height="11" rx="1" fill={AMBER} />
        <rect x="2.5" y="16" width="11" height="11" rx="1" fill="#E6B664" />
        <rect x="2.5" y="29" width="11" height="10" rx="1" fill={AMBER_SOFT} />
        <circle cx="8" cy="45.5" r="2.2" fill="none" stroke={INK} strokeWidth="1.1" />
      </g>
      {/* Middle coral swatch */}
      <g transform="rotate(14 6 48)">
        <rect x="0" y="0" width="16" height="52" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
        <rect x="2.5" y="3" width="11" height="11" rx="1" fill={CORAL} />
        <rect x="2.5" y="16" width="11" height="11" rx="1" fill="#EB8F73" />
        <rect x="2.5" y="29" width="11" height="10" rx="1" fill={CORAL_SOFT} />
        <circle cx="8" cy="45.5" r="2.2" fill="none" stroke={INK} strokeWidth="1.1" />
      </g>
      {/* Front teal swatch */}
      <g transform="rotate(-6 6 48)">
        <rect x="0" y="0" width="16" height="52" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
        <rect x="2.5" y="3" width="11" height="11" rx="1" fill={TEAL} />
        <rect x="2.5" y="16" width="11" height="11" rx="1" fill="#4BA095" />
        <rect x="2.5" y="29" width="11" height="10" rx="1" fill={TEAL_SOFT} />
        <circle cx="8" cy="45.5" r="2.2" fill="none" stroke={INK} strokeWidth="1.1" />
      </g>
    </g>
  </svg>
);

/* Card 1 — Isometric UI Layers */
const LayersIllustration = () => (
  <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
    {/* Back browser panel */}
    <g transform="translate(56 8)">
      <path d="M0 10L56 32V74L0 52V10Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M0 10L56 32V39L0 17V10Z" fill={CORAL} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M7 28L25 35M7 35L42 49M7 42L34 53" stroke={SLATE} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    </g>
    {/* Stacked isometric cards */}
    <g transform="translate(18 48)">
      <path d="M24 0L58 14L34 28L0 14L24 0Z" fill={SLATE_SOFT} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M0 14L34 28V35L0 21V14Z" fill="#9EB0C0" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M34 28L58 14V21L34 35V28Z" fill="#7D90A3" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
    </g>
    <g transform="translate(18 35)">
      <path d="M24 0L58 14L34 28L0 14L24 0Z" fill={AMBER_SOFT} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M0 14L34 28V34L0 20V14Z" fill={CORAL_SOFT} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M34 28L58 14V20L34 34V28Z" fill={CORAL} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
    </g>
    <g transform="translate(18 22)">
      <path d="M24 0L58 14L34 28L0 14L24 0Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M18 9L40 18" stroke={CORAL} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M13 13L30 20" stroke={SLATE} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    </g>
    {/* Floating button pills */}
    <rect x="4" y="64" width="24" height="12" rx="6" transform="rotate(22 4 64)" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
    <rect x="42" y="84" width="28" height="13" rx="6.5" transform="rotate(-24 42 84)" fill={TEAL_SOFT} stroke={INK} strokeWidth="1.3" />
    <rect x="74" y="74" width="26" height="12" rx="6" transform="rotate(-24 74 74)" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
    <circle cx="80" cy="83" r="2.8" fill={CORAL} stroke={INK} strokeWidth="1.1" />
    {/* Mini floating chip */}
    <rect x="6" y="18" width="24" height="16" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
    <circle cx="13" cy="26" r="3" fill={CORAL} stroke={INK} strokeWidth="1.1" />
    <path d="M19 26H26" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/* Card 2 — Clock, Sprint Calendar & Hourglass */
const SprintIllustration = () => (
  <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
    {/* Clock */}
    <circle cx="34" cy="34" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <circle cx="34" cy="34" r="18" fill="#E8EEF3" stroke={SLATE} strokeWidth="1" />
    <path d="M34 20V23M34 45V48M20 34H23M45 34H48" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M34 34L34 24M34 34L42 38" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="34" cy="34" r="2.4" fill={CORAL} stroke={INK} strokeWidth="1.2" />

    {/* Sprint Calendar */}
    <g transform="translate(62 12)">
      <rect x="0" y="6" width="60" height="46" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <path d="M0 11C0 8.2 2.2 6 5 6H55C57.8 6 60 8.2 60 11V17H0V11Z" fill={CORAL} stroke={INK} strokeWidth="1.4" />
      <rect x="13" y="1" width="5" height="9" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
      <rect x="42" y="1" width="5" height="9" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
      {/* Mini task bars */}
      <rect x="7" y="23" width="22" height="5" rx="1.5" fill={TEAL} />
      <rect x="33" y="23" width="19" height="5" rx="1.5" fill={SLATE_SOFT} />
      <rect x="7" y="32" width="14" height="5" rx="1.5" fill={SLATE_SOFT} />
      <rect x="25" y="32" width="27" height="5" rx="1.5" fill={AMBER} />
      <rect x="7" y="41" width="32" height="5" rx="1.5" fill={CORAL_SOFT} />
      <rect x="43" y="41" width="9" height="5" rx="1.5" fill={TEAL_SOFT} />
    </g>

    {/* Hourglass */}
    <g transform="translate(10 66)">
      <rect x="2" y="0" width="26" height="4.5" rx="2" fill={SLATE} stroke={INK} strokeWidth="1.3" />
      <rect x="2" y="35" width="26" height="4.5" rx="2" fill={SLATE} stroke={INK} strokeWidth="1.3" />
      <path d="M6 4.5H24C24 14 16 18 15 20C14 18 6 14 6 4.5Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M15 20C16 22 24 26 24 35H6C6 26 14 22 15 20Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9.5 10H20.5C19.5 13 17 15 15 16.5C13 15 10.5 13 9.5 10Z" fill={AMBER} />
      <path d="M9.5 34.5C10.5 30 13 28 15 27C17 28 19.5 30 20.5 34.5H9.5Z" fill={AMBER} />
    </g>

    {/* Mini UI window cards */}
    <g transform="translate(48 64)">
      <rect x="0" y="0" width="42" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <path d="M6 9H24M6 15H18" stroke={SLATE} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 17C30 17 32 19 32 22M32 22L29.5 19.5M32 22L34.5 19.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g transform="translate(78 78)">
      <rect x="0" y="0" width="44" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <rect x="0" y="0" width="44" height="7" rx="3" fill={TEAL_SOFT} stroke={INK} strokeWidth="1.3" />
      <rect x="6" y="13" width="18" height="4" rx="1.5" fill={TEAL} />
      <path d="M6 21H30" stroke={SLATE_SOFT} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);

/* Card 3 — Team Adoption Network Hub */
const AdoptionIllustration = () => {
  const nodes = [
    { cx: 66, cy: 17, fill: '#4A637B' },
    { cx: 106, cy: 36, fill: CORAL },
    { cx: 106, cy: 76, fill: TEAL },
    { cx: 66, cy: 95, fill: AMBER },
    { cx: 26, cy: 76, fill: '#3B947E' },
    { cx: 26, cy: 36, fill: '#5C7287' },
  ];

  return (
    <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
      {/* Connector spokes */}
      {nodes.map((n) => (
        <line
          key={`${n.cx}-${n.cy}`}
          x1="66"
          y1="56"
          x2={n.cx}
          y2={n.cy}
          stroke={INK}
          strokeWidth="1.3"
          opacity="0.55"
        />
      ))}

      {/* Central design-system hub */}
      <rect x="46" y="38" width="40" height="36" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <rect x="51" y="43" width="12" height="10" rx="2" fill={CORAL} stroke={INK} strokeWidth="1" />
      <rect x="67" y="43" width="14" height="4" rx="1.5" fill={SLATE_SOFT} />
      <rect x="67" y="49" width="10" height="4" rx="1.5" fill={SLATE_SOFT} />
      <rect x="51" y="57" width="17" height="11" rx="2" fill={TEAL} stroke={INK} strokeWidth="1" />
      <rect x="72" y="57" width="9" height="11" rx="2" fill={AMBER_SOFT} stroke={INK} strokeWidth="1" />

      {/* Outer team squad badges */}
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.cx} ${n.cy})`}>
          <circle r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
          <circle cx="0" cy="-2.6" r="3.4" fill={n.fill} />
          <path d="M-6.8 6.8C-6.2 2.8 -3.6 1 0 1C3.6 1 6.2 2.8 6.8 6.8" fill={n.fill} />
        </g>
      ))}
    </svg>
  );
};

/* Card 4 — WCAG 2.2 AA Accessibility Badge */
const AccessibilityIllustration = () => (
  <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
    {/* Scalloped teal seal */}
    <path
      d="M66 10L78 16L91 15L98 26L110 33L109 46L115 58L109 70L110 83L98 90L91 101L78 100L66 106L54 100L41 101L34 90L22 83L23 70L17 58L23 46L22 33L34 26L41 15L54 16L66 10Z"
      fill={TEAL}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Checklist sheet */}
    <rect x="38" y="25" width="56" height="62" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    {[39, 51, 63].map((y) => (
      <g key={y}>
        <rect x="46" y={y - 4} width="9" height="9" rx="2" fill={TEAL_SOFT} stroke={INK} strokeWidth="1.2" />
        <path d={`M48 ${y + 0.5}L50.3 ${y + 2.7}L53.5 ${y - 1.5}`} stroke={TEAL} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M61 ${y}H86`} stroke={SLATE_SOFT} strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    <rect x="46" y="71" width="9" height="9" rx="2" fill="#F1F5F9" stroke={SLATE} strokeWidth="1.1" />
    <path d="M61 75.5H78" stroke={SLATE_SOFT} strokeWidth="3" strokeLinecap="round" />

    {/* Accessibility figure badge (left) */}
    <g transform="translate(22 32)">
      <circle r="13" fill={TEAL} stroke={INK} strokeWidth="1.5" />
      <circle cx="0" cy="-5" r="2.2" fill="#FFFFFF" />
      <path d="M-6 -1.2H6M0 -1.2V3.5M-3.6 7.5L0 3.5L3.6 7.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Mini monitor (right) */}
    <g transform="translate(91 26)">
      <rect x="0" y="0" width="28" height="20" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <rect x="3" y="3" width="22" height="12" rx="1.5" fill={SLATE_SOFT} />
      <path d="M10 20L8 25H20L18 20" fill="#CFD8E1" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </g>

    {/* Keyboard (bottom-left) */}
    <g transform="translate(8 80)">
      <rect x="0" y="0" width="38" height="20" rx="3" fill="#E8EEF3" stroke={INK} strokeWidth="1.4" />
      {[5, 11, 17, 23, 29].map((x) => (
        <rect key={x} x={x} y="4.5" width="4" height="3.5" rx="0.8" fill="#FFFFFF" stroke={SLATE} strokeWidth="0.7" />
      ))}
      <rect x="8" y="11" width="22" height="3.5" rx="0.8" fill="#FFFFFF" stroke={SLATE} strokeWidth="0.7" />
    </g>

    {/* Verified ribbon medal (bottom-right) */}
    <g transform="translate(99 81)">
      <path d="M-5 8L-9 22L-2 18L0 23" fill={TEAL} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M5 8L9 22L2 18L0 23" fill={TEAL} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <circle r="11.5" fill={AMBER} stroke={INK} strokeWidth="1.5" />
      <circle r="8" fill={AMBER_SOFT} stroke={INK} strokeWidth="1" />
      <path d="M-4 0.5L-1.2 3.2L4.2 -2.8" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

/* Card 5 — Shared Library Browser & Drawer */
const LibraryIllustration = () => (
  <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
    {/* Browser shell */}
    <rect x="26" y="10" width="98" height="92" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <path d="M26 16C26 12.7 28.7 10 32 10H118C121.3 10 124 12.7 124 16V21H26V16Z" fill={CORAL} stroke={INK} strokeWidth="1.4" />
    <circle cx="33" cy="15.5" r="1.8" fill="#FFFFFF" />
    <circle cx="39" cy="15.5" r="1.8" fill="#FFFFFF" opacity="0.7" />
    <circle cx="45" cy="15.5" r="1.8" fill="#FFFFFF" opacity="0.5" />

    {/* Left sidebar */}
    <rect x="26" y="21" width="28" height="81" fill="#F1F4F7" stroke={INK} strokeWidth="1.2" />
    {[70, 79, 88].map((y, i) => (
      <g key={y}>
        <circle cx="33" cy={y} r="1.8" fill={i === 1 ? CORAL : SLATE} />
        <path d={`M38 ${y}H48`} stroke={SLATE} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </g>
    ))}

    {/* Open filing drawer overflowing left */}
    <g transform="translate(8 30)">
      <path d="M8 22H42L48 11H14L8 22Z" fill={CORAL_SOFT} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="14" y="5" width="24" height="17" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
      <rect x="17" y="1" width="22" height="16" rx="2" fill={TEAL_SOFT} stroke={INK} strokeWidth="1.3" />
      <rect x="8" y="22" width="34" height="18" rx="2" fill={CORAL_SOFT} stroke={INK} strokeWidth="1.4" />
      <rect x="19" y="28" width="12" height="4" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
    </g>

    {/* Component matrix cells */}
    <rect x="61" y="29" width="26" height="12" rx="6" fill={CORAL} stroke={INK} strokeWidth="1.2" />
    <rect x="66" y="34" width="16" height="2" rx="1" fill="#FFFFFF" />
    <rect x="92" y="29" width="24" height="12" rx="6" fill="#E8EEF3" stroke={INK} strokeWidth="1.2" />
    <circle cx="98" cy="35" r="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.1" />

    <rect x="61" y="48" width="55" height="22" rx="4" fill="#F8FAFC" stroke={SLATE} strokeWidth="1.1" />
    <rect x="66" y="53" width="20" height="4" rx="1.5" fill={SLATE_SOFT} />
    <rect x="66" y="60" width="44" height="3" rx="1.5" fill={SLATE_SOFT} />
    <rect x="92" y="52" width="18" height="6" rx="3" fill={TEAL} />

    <rect x="61" y="76" width="25" height="19" rx="4" fill="#F8FAFC" stroke={SLATE} strokeWidth="1.1" />
    <rect x="65" y="81" width="17" height="9" rx="2" fill={TEAL_SOFT} />
    <rect x="91" y="76" width="25" height="19" rx="4" fill="#F8FAFC" stroke={SLATE} strokeWidth="1.1" />
    <rect x="96" y="83" width="15" height="6" rx="3" fill={CORAL} />
  </svg>
);

/* Card 6 — Icon Categories Grid & Storybook Controls */
const IconsControlsIllustration = () => {
  const tiles = [
    { fill: '#FFFFFF', glyph: 'chart' },
    { fill: AMBER_SOFT, glyph: 'gear' },
    { fill: '#FFFFFF', glyph: 'folder' },
    { fill: TEAL_SOFT, glyph: 'chat' },
    { fill: '#FFFFFF', glyph: 'user' },
    { fill: AMBER_SOFT, glyph: 'list' },
    { fill: '#FFFFFF', glyph: 'sliders' },
    { fill: TEAL_SOFT, glyph: 'doc' },
    { fill: '#FFFFFF', glyph: 'screen' },
  ];

  const renderGlyph = (glyph) => {
    switch (glyph) {
      case 'chart':
        return <path d="M5 14V11M9 14V8M13 14V5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />;
      case 'gear':
        return <circle cx="9" cy="9" r="3.5" fill={AMBER} stroke={INK} strokeWidth="1.3" />;
      case 'folder':
        return <path d="M4 6H7.5L9 7.5H14V13.5H4V6Z" fill={SLATE_SOFT} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />;
      case 'chat':
        return <path d="M4 6H14V11.5H8L5.5 14V11.5H4V6Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />;
      case 'user':
        return (
          <>
            <circle cx="9" cy="6.8" r="2.2" fill={AMBER} stroke={INK} strokeWidth="1.1" />
            <path d="M5 13.5C5.4 10.8 7 9.8 9 9.8C11 9.8 12.6 10.8 13 13.5" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
          </>
        );
      case 'list':
        return <path d="M5 6H13M5 9H13M5 12H10" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />;
      case 'sliders':
        return (
          <>
            <path d="M4 6.5H14M4 11.5H14" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="7" cy="6.5" r="1.8" fill={CORAL} stroke={INK} strokeWidth="1" />
            <circle cx="11" cy="11.5" r="1.8" fill={TEAL} stroke={INK} strokeWidth="1" />
          </>
        );
      case 'doc':
        return (
          <>
            <rect x="5" y="4" width="8" height="10" rx="1.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
            <path d="M7 7.5H11M7 10.5H10" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <rect x="4" y="5" width="10" height="7" rx="1.2" fill={SLATE_SOFT} stroke={INK} strokeWidth="1.2" />
            <path d="M7 14H11" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 132 112" fill="none" aria-hidden="true" className="w-full h-full">
      {/* 3×3 Icon Categories grid */}
      <g transform="translate(8 20)">
        {tiles.map((t, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          return (
            <g key={idx} transform={`translate(${col * 23} ${row * 24})`}>
              <rect width="18" height="18" rx="4" fill={t.fill} stroke={INK} strokeWidth="1.2" />
              {renderGlyph(t.glyph)}
            </g>
          );
        })}
      </g>

      {/* Right Storybook Controls mini-panel */}
      <g transform="translate(82 22)">
        <text x="0" y="5" fontSize="6.5" fontWeight="700" fill={INK} fontFamily="monospace">
          Controls
        </text>
        {/* Sliders */}
        <path d="M0 14H40" stroke={SLATE_SOFT} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="14" cy="14" r="3.2" fill={SLATE} stroke={INK} strokeWidth="1" />
        <path d="M0 24H40" stroke={SLATE_SOFT} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="28" cy="24" r="3.2" fill={AMBER} stroke={INK} strokeWidth="1" />

        {/* Storybook Dials */}
        <text x="0" y="38" fontSize="6.5" fontWeight="700" fill={INK} fontFamily="monospace">
          Theme
        </text>
        <circle cx="9" cy="49" r="7" fill={AMBER_SOFT} stroke={INK} strokeWidth="1.2" />
        <path d="M9 49L13 45" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="30" cy="49" r="7" fill={TEAL_SOFT} stroke={INK} strokeWidth="1.2" />
        <path d="M30 49L30 43.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />

        {/* Toggles */}
        <rect x="0" y="64" width="17" height="9" rx="4.5" fill={SLATE_SOFT} stroke={INK} strokeWidth="1.1" />
        <circle cx="4.5" cy="68.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <rect x="22" y="64" width="17" height="9" rx="4.5" fill={TEAL} stroke={INK} strokeWidth="1.1" />
        <circle cx="34.5" cy="68.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
      </g>
    </svg>
  );
};

const EFFICIENCY_CARDS = [
  {
    value: '35–45%',
    title: 'UI Time\nReduction',
    desc: 'Accelerated creation of common UI components.',
    bg: 'light-dark(#FBEAE6, #2A1D1B)',
    valueColor: 'light-dark(#E06340, #F48A6C)',
    Illustration: LayersIllustration,
  },
  {
    value: '6–10',
    title: 'Sprint Hours\nSaved',
    desc: 'Engineering time saved per feature team.',
    bg: 'light-dark(#E7EDF2, #19222B)',
    valueColor: 'light-dark(#243647, #C9DAE8)',
    Illustration: SprintIllustration,
  },
  {
    value: '8–12+',
    title: 'Product Teams\nAdopted',
    desc: 'Successfully integrated across enterprise product squads.',
    bg: 'light-dark(#E2F1EE, #162724)',
    valueColor: 'light-dark(#1D7D72, #5DC2B5)',
    Illustration: AdoptionIllustration,
  },
];

const LIBRARY_CARDS = [
  {
    value: '100%',
    title: 'WCAG 2.2 AA\nCompliance',
    desc: 'Achieved across 27 core GA patterns.',
    bg: 'light-dark(#E2F1EE, #162724)',
    valueColor: 'light-dark(#1D7D72, #5DC2B5)',
    Illustration: AccessibilityIllustration,
  },
  {
    value: '44',
    title: 'Shared Design\nPatterns',
    desc: 'Includes 27 GA and 17 RC components.',
    bg: 'light-dark(#FBEAE6, #2A1D1B)',
    valueColor: 'light-dark(#E06340, #F48A6C)',
    Illustration: LibraryIllustration,
  },
  {
    value: '18',
    title: 'Icon Categories\nAvailable',
    desc: 'Paired with 16 typed Storybook controls.',
    bg: 'light-dark(#F9EEDB, #2A2316)',
    valueColor: 'light-dark(#C9851E, #F2BE63)',
    Illustration: IconsControlsIllustration,
  },
];

const MetricCard = ({ value, title, desc, bg, valueColor, Illustration }) => (
  <div
    style={{
      backgroundColor: bg,
      borderColor: 'light-dark(rgba(17, 24, 39, 0.05), rgba(255, 255, 255, 0.08))',
    }}
    className="rounded-2xl p-4 flex flex-col justify-between gap-2 border"
  >
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p
          style={{ color: valueColor }}
          className="text-[28px] font-bold tracking-[-0.03em] leading-none mb-2"
        >
          {value}
        </p>
        <h4
          style={{ color: 'light-dark(#141C24, #F1F5F9)' }}
          className="text-[14px] font-bold leading-tight whitespace-pre-line"
        >
          {title}
        </h4>
      </div>
      <div className="w-[96px] h-[82px] shrink-0 -mr-1 -mt-1">
        <Illustration />
      </div>
    </div>
    <p
      style={{ color: 'light-dark(#334155, #CBD5E1)' }}
      className="text-[11.5px] leading-snug"
    >
      {desc}
    </p>
  </div>
);

const MetricsInfographic = () => {
  return (
    <figure
      aria-label="Forge Design System key metrics and impact infographic"
      style={{
        backgroundColor: 'light-dark(#FAF9F5, #0D1119)',
        borderColor: 'light-dark(rgba(15, 23, 42, 0.09), rgba(255, 255, 255, 0.1))',
      }}
      className="relative overflow-hidden rounded-2xl border p-5 sm:p-6 md:p-7 shadow-sm"
    >
      {/* Header row with top-right swatch illustration */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="pt-1">
          <h3
            style={{ color: 'light-dark(#111827, #F8FAFC)' }}
            className="text-xl sm:text-[23px] font-extrabold tracking-[-0.02em] uppercase leading-tight"
          >
            Forge Design System: Key Metrics &amp; Impact
          </h3>
          <p
            style={{ color: 'light-dark(#334155, #CBD5E1)' }}
            className="text-xs sm:text-sm mt-1"
          >
            Operational efficiency, cross-team adoption, and digital accessibility at dunnhumby
          </p>
        </div>
        <HeaderSwatchArt />
      </div>

      {/* Section 1: Efficiency & Team Adoption */}
      <div className="mb-5">
        <h4
          style={{ color: 'light-dark(#111827, #E2E8F0)' }}
          className="text-[11px] font-extrabold uppercase tracking-[0.06em] mb-2.5"
        >
          Efficiency &amp; Team Adoption
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {EFFICIENCY_CARDS.map((card) => (
            <MetricCard key={card.title} {...card} />
          ))}
        </div>
      </div>

      {/* Section 2: System Library & Compliance */}
      <div>
        <h4
          style={{ color: 'light-dark(#111827, #E2E8F0)' }}
          className="text-[11px] font-extrabold uppercase tracking-[0.06em] mb-2.5"
        >
          System Library &amp; Compliance
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LIBRARY_CARDS.map((card) => (
            <MetricCard key={card.title} {...card} />
          ))}
        </div>
      </div>

      <figcaption
        style={{
          color: 'light-dark(#475569, #94A3B8)',
          borderColor: 'light-dark(rgba(15, 23, 42, 0.08), rgba(255, 255, 255, 0.08))',
        }}
        className="mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-[11px]"
      >
        <span>dunnhumby Enterprise Product Engineering • Forge Design System Impact Report</span>
        <span className="font-mono text-[10px]">Indicative estimates · 27 GA · 17 RC inventory</span>
      </figcaption>
    </figure>
  );
};

export default MetricsInfographic;
