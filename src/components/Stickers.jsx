// Hand-drawn die-cut stickers. Every sticker is wrapped in the #diecut filter
// (defined once in App) which adds the white cut edge and drop shadow.

const INK = "#141218";
const PAPER = "#FBF9F4";
const line = { stroke: INK, strokeLinejoin: "round", strokeLinecap: "round" };

function Wheel({ cx, cy, r }) {
  const hub = r * 0.45;
  return (
    <g className="wheel">
      <circle cx={cx} cy={cy} r={r} fill={INK} />
      <circle cx={cx} cy={cy} r={hub} fill="#d9d3c6" />
      <path d={`M${cx - hub} ${cy} H${cx + hub} M${cx} ${cy - hub} V${cy + hub}`} stroke={INK} strokeWidth="2.5" />
    </g>
  );
}

export function Angkot() {
  return (
    <svg viewBox="-10 -8 200 140">
      <g filter="url(#diecut)">
        <g className="bob">
          {/* roof rack */}
          <rect x="38" y="4" width="92" height="10" rx="3" fill="#FFC21A" strokeWidth="4" {...line} />
          <path d="M52 14 V20 M84 14 V20 M116 14 V20" strokeWidth="4" {...line} />
          {/* body */}
          <path d="M10 34 C10 24 18 20 28 20 H140 C152 20 160 26 166 38 L176 62 V86 C176 92 172 94 166 94 H18 C12 94 10 90 10 84 Z" fill="#2F55E0" strokeWidth="5" {...line} />
          {/* windows */}
          <rect x="20" y="30" width="22" height="22" rx="4" fill="#BFE0FF" strokeWidth="4" {...line} />
          <rect x="48" y="30" width="22" height="22" rx="4" fill="#BFE0FF" strokeWidth="4" {...line} />
          <rect x="76" y="30" width="22" height="22" rx="4" fill="#BFE0FF" strokeWidth="4" {...line} />
          {/* the always-open side door */}
          <rect x="104" y="28" width="24" height="50" rx="3" fill={INK} />
          <path d="M138 30 H150 C156 30 160 34 162 40 L168 56 H138 Z" fill="#BFE0FF" strokeWidth="4" {...line} />
          {/* stripe + route */}
          <rect x="12" y="62" width="92" height="8" fill="#FFC21A" />
          <rect x="128" y="62" width="46" height="8" fill="#FFC21A" />
          <text x="94" y="89" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="1" fill={PAPER} fontFamily="var(--font-display), sans-serif">
            JKT · M09
          </text>
          <circle cx="170" cy="76" r="4" fill="#FFC21A" stroke={INK} strokeWidth="3" />
        </g>
        <Wheel cx={44} cy={96} r={15} />
        <Wheel cx={144} cy={96} r={15} />
      </g>
    </svg>
  );
}

export function Scooter() {
  return (
    <svg viewBox="-12 -10 200 150">
      <g filter="url(#diecut)">
        <path d="M-6 74 h16 M-2 88 h12" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
        <g className="bob">
          {/* scooter body */}
          <path d="M26 100 C24 76 50 66 82 72 L120 84 L126 58 H138 L132 96 C128 106 116 108 104 106 H40 C32 106 26 106 26 100 Z" fill="#9BE3BF" strokeWidth="5" {...line} />
          <path d="M132 58 L142 26" strokeWidth="6" fill="none" {...line} />
          <path d="M134 26 L154 24" strokeWidth="6" fill="none" {...line} />
          <circle cx="144" cy="40" r="6" fill="#FFC21A" stroke={INK} strokeWidth="3.5" />
          <rect x="40" y="62" width="50" height="11" rx="5.5" fill={INK} />
          {/* rider */}
          <path d="M70 64 L100 80 L108 100" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="62" y="16" width="28" height="48" rx="13" fill="#FFC21A" strokeWidth="5" {...line} transform="rotate(14 76 40)" />
          <path d="M86 32 L138 28" stroke={INK} strokeWidth="11" strokeLinecap="round" />
          <path d="M86 32 L138 28" stroke="#FFC21A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="84" cy="4" r="13" fill="#B9714A" strokeWidth="4" {...line} />
          {/* SNI helmet with visor */}
          <path d="M69 4 A15 15 0 0 1 99 2 L100 8 H69 Z" fill="#FF6F3C" strokeWidth="4" {...line} />
          <path d="M92 6 H104" strokeWidth="4" {...line} />
        </g>
        <Wheel cx={46} cy={108} r={18} />
        <Wheel cx={128} cy={108} r={18} />
      </g>
    </svg>
  );
}

function Cursor() {
  return (
    <svg viewBox="-6 -6 160 100">
      <g filter="url(#diecut)">
        <path d="M10 6 L56 28 L34 35 L25 58 Z" fill="#0D99FF" strokeWidth="4.5" {...line} />
        <rect x="40" y="50" width="104" height="36" rx="12" fill="#0D99FF" strokeWidth="4.5" {...line} />
        <text x="92" y="76" textAnchor="middle" fontSize="25" fontWeight="700" fill={PAPER} fontFamily="var(--font-hand), cursive">
          Afrizal
        </text>
      </g>
    </svg>
  );
}

function Coin() {
  return (
    <svg viewBox="0 0 120 120">
      <g filter="url(#diecut)">
        <circle cx="60" cy="60" r="48" fill="#FFC21A" strokeWidth="5" {...line} />
        <circle cx="60" cy="60" r="36" fill="none" stroke={INK} strokeWidth="3" opacity="0.25" />
        <text x="60" y="74" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK} fontFamily="var(--font-display), sans-serif">
          Rp
        </text>
      </g>
    </svg>
  );
}

function Terminal() {
  return (
    <svg viewBox="0 0 170 116">
      <g filter="url(#diecut)">
        <rect x="6" y="6" width="158" height="104" rx="14" fill={INK} />
        <rect x="6" y="6" width="158" height="24" rx="12" fill="#3a3640" />
        <circle cx="24" cy="18" r="5" fill="#FF6F3C" />
        <circle cx="40" cy="18" r="5" fill="#FFC21A" />
        <circle cx="56" cy="18" r="5" fill="#22B35E" />
        <text x="20" y="60" fontSize="17" fill="#9BE3BF" fontFamily="var(--font-mono), monospace">
          $ go run .
        </text>
        <text x="20" y="86" fontSize="15" fill="#8FC8FF" fontFamily="var(--font-mono), monospace">
          200 OK
        </text>
        <rect x="88" y="73" width="10" height="16" fill={PAPER} />
      </g>
    </svg>
  );
}

function Braces() {
  return (
    <svg viewBox="0 0 130 110">
      <g filter="url(#diecut)">
        <rect x="8" y="8" width="114" height="94" rx="20" fill="#C9B6FF" strokeWidth="5" {...line} />
        <text x="65" y="74" textAnchor="middle" fontSize="50" fontWeight="800" fill={INK} fontFamily="var(--font-mono), monospace">
          {"{}"}
        </text>
      </g>
    </svg>
  );
}

function Database() {
  return (
    <svg viewBox="0 0 120 140">
      <g filter="url(#diecut)">
        <path d="M14 26 V112 C14 126 106 126 106 112 V26" fill="#FFB4C8" strokeWidth="5" {...line} />
        <path d="M14 56 C14 70 106 70 106 56 M14 86 C14 100 106 100 106 86" fill="none" strokeWidth="4" {...line} />
        <ellipse cx="60" cy="26" rx="46" ry="14" fill="#FFD4E0" strokeWidth="5" {...line} />
        <circle cx="90" cy="76" r="4" fill={INK} />
        <circle cx="90" cy="106" r="4" fill={INK} />
      </g>
    </svg>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 120 120">
      <g filter="url(#diecut)">
        <path d="M60 8 C66 42 78 54 112 60 C78 66 66 78 60 112 C54 78 42 66 8 60 C42 54 54 42 60 8 Z" fill="#22B35E" strokeWidth="5" {...line} />
      </g>
    </svg>
  );
}

export function Mug({ label = "kopi dulu" }) {
  return (
    <svg viewBox="0 0 140 140">
      <g filter="url(#diecut)">
        <path d="M44 32 q-9 -10 0 -20 M66 32 q-9 -10 0 -20" fill="none" strokeWidth="4" {...line} />
        <path d="M96 60 C126 60 126 106 96 106" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M96 60 C126 60 126 106 96 106" fill="none" stroke="#FF6F3C" strokeWidth="4" strokeLinecap="round" />
        <rect x="20" y="42" width="80" height="86" rx="14" fill="#FF6F3C" strokeWidth="5" {...line} />
        <text x="60" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK} fontFamily="var(--font-hand), cursive">
          {label.split(" ")[0]}
        </text>
        <text x="60" y="106" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK} fontFamily="var(--font-hand), cursive">
          {label.split(" ").slice(1).join(" ")}
        </text>
      </g>
    </svg>
  );
}

const art = {
  angkot: Angkot,
  scooter: Scooter,
  cursor: Cursor,
  coin: Coin,
  terminal: Terminal,
  braces: Braces,
  database: Database,
  spark: Spark,
  mug: Mug,
};

export function Sticker({ name }) {
  const Art = art[name];
  return Art ? <Art /> : null;
}

export function DiecutFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter id="diecut" x="-25%" y="-25%" width="150%" height="150%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="grow" />
        <feFlood floodColor="#ffffff" />
        <feComposite in2="grow" operator="in" result="edge" />
        <feDropShadow in="edge" dx="2" dy="5" stdDeviation="4" floodColor={INK} floodOpacity="0.22" result="shadow" />
        <feMerge>
          <feMergeNode in="shadow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
  );
}
