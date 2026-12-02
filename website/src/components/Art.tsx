/**
 * Hand-built SVG artwork: the nest mark, the meadowlark (Oregon's state bird),
 * a hanko seal, and Japanese textile motifs (seigaiha waves, pine islands,
 * bamboo mist, spiral clouds). All drawn in code so they stay crisp and tiny.
 */

import type { CSSProperties } from "react";

/** Deterministic pseudo-random numbers so server and client render identically. */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* ------------------------------------------------------------------ */
/* Nest mark — copper disc with woven strands (redrawn from the logo)  */
/* ------------------------------------------------------------------ */
export function NestMark({ size = 40, title = "Nestwell" }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <circle cx="50" cy="50" r="50" fill="var(--copper)" />
      <g fill="none" stroke="#FBF6EE" strokeWidth="2.6" strokeLinecap="round">
        <path d="M13 31 C 16 52, 32 68, 54 68 C 72 68, 84 55, 87 37" />
        <path d="M19 36 C 30 44, 50 48, 66 44 C 74 42, 80 38, 83 34" />
        <path d="M26 30 C 30 40, 38 47, 52 49" />
        <path d="M41 40 C 52 36, 64 36, 76 42" />
        <path d="M20 41 C 24 54, 36 62, 52 63 C 64 64, 74 58, 78 47" />
        <path d="M35 54 C 44 58, 58 58, 70 53" />
        <path d="M38 69 C 46 70, 52 70, 56 69" />
        <path d="M40 58 C 46 61, 52 61, 58 60" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Western meadowlark — loose ink line over a watercolor wash          */
/* ------------------------------------------------------------------ */
export function Meadowlark({ className, style }: { className?: string; style?: CSSProperties }) {
  const body =
    "M141 57 C 134 43, 114 40, 104 52 C 90 66, 72 96, 64 128 L 36 168 L 48 171 L 74 150 C 86 156, 104 156, 118 148 C 142 136, 152 104, 146 76 C 145 70, 144 66, 142 62";
  return (
    <svg viewBox="0 0 200 230" className={className} style={style} role="img" aria-label="A western meadowlark, Oregon's state bird">
      <defs>
        <filter id="wash" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="14" />
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <filter id="inky">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
        </filter>
      </defs>

      {/* bamboo perch */}
      <g stroke="var(--ink)" strokeLinecap="round" fill="none" filter="url(#inky)">
        <path d="M4 203 L 196 199" strokeWidth="2.2" />
        <path d="M18 209 L 150 206" strokeWidth="1.2" opacity=".7" />
        <path d="M150 196 L 151 207" strokeWidth="2.4" />
      </g>

      {/* washes */}
      <g filter="url(#wash)">
        <path d={body + " Z"} fill="#8E9A8F" opacity=".38" />
        <ellipse cx="130" cy="102" rx="16" ry="28" fill="var(--gold)" opacity=".55" />
        <path d="M150 56 L 172 62 L 148 66 Z" fill="#E7C489" opacity=".9" />
      </g>

      {/* ink line, drawn twice for a hand-sketched feel */}
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round" filter="url(#inky)">
        <path d={body} strokeWidth="2" />
        <path d={body} strokeWidth="1" opacity=".55" transform="translate(1.6 -1.2) rotate(.6 100 100)" />
        {/* beak */}
        <path d="M141 58 L 172 62 L 143 66" strokeWidth="1.6" />
        <path d="M143 62 L 170 62" strokeWidth=".8" />
        {/* wing */}
        <path d="M101 74 C 86 92, 78 118, 78 146" strokeWidth="1.6" />
        <path d="M96 96 C 92 108, 92 122, 96 136" strokeWidth="1" opacity=".7" />
        <path d="M112 66 C 106 72, 104 80, 106 86" strokeWidth="1" opacity=".7" />
        {/* black V on the breast */}
        <path d="M120 86 L 131 104 L 143 82" strokeWidth="3.4" opacity=".9" />
        {/* legs + feet */}
        <path d="M100 152 L 96 201 M 96 201 L 84 205 M 96 201 L 108 204" strokeWidth="1.5" />
        <path d="M113 150 L 118 199 M 118 199 L 106 203 M 118 199 L 129 202" strokeWidth="1.5" />
      </g>
      <circle cx="126" cy="56" r="2.6" fill="var(--ink)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hanko seal — 巣 (su), "nest"                                         */
/* ------------------------------------------------------------------ */
export function Hanko({ size = 54, className }: { size?: number; className?: string }) {
  return (
    <span className={`hanko ${className ?? ""}`} style={{ width: size, height: size, fontSize: size * 0.58 }} title="巣 (su): Japanese for “nest”" aria-hidden="true">
      巣
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Seigaiha — overlapping wave scales                                   */
/* ------------------------------------------------------------------ */
export function Seigaiha({
  cols = 18,
  rows = 6,
  r = 20,
  stroke = "var(--indigo)",
  fill = "var(--paper)",
  className,
}: {
  cols?: number;
  rows?: number;
  r?: number;
  stroke?: string;
  fill?: string;
  className?: string;
}) {
  const w = cols * r * 2;
  const h = rows * (r / 2) + r;
  const scales = [];
  for (let row = 0; row < rows + 1; row++) {
    const y = row * (r / 2) + r / 2;
    const offset = row % 2 ? r : 0;
    for (let c = -1; c < cols + 1; c++) {
      const x = c * r * 2 + offset;
      scales.push(
        <g key={`${row}-${c}`}>
          {[1, 0.76, 0.52, 0.28].map((k, i) => (
            <circle key={i} cx={x} cy={y + r / 2} r={r * k} fill={i === 0 ? fill : "none"} stroke={stroke} strokeWidth={1} />
          ))}
        </g>,
      );
    }
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {scales}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Pine islands — rows of rounded canopy with copper trunks            */
/* ------------------------------------------------------------------ */
export function PineIslands({ seed = 4, className }: { seed?: number; className?: string }) {
  const rand = rng(seed);
  const items: React.ReactNode[] = [];
  // three staggered rows sloping down to the right, like the woodblock print
  for (let row = 0; row < 4; row++) {
    const count = 11 - row * 2;
    for (let i = 0; i < count; i++) {
      const x = 20 + row * 46 + i * 38 + rand() * 6;
      const y = 40 + row * 17 + i * 5.5 + rand() * 3;
      const w = 34 + rand() * 10;
      const k = `${row}-${i}`;
      items.push(
        <g key={k}>
          {row === 3 &&
            Array.from({ length: 6 }).map((_, t) => (
              <line key={t} x1={x - w / 2 + 6 + t * (w - 12) / 5} y1={y + 2} x2={x - w / 2 + 6 + t * (w - 12) / 5 + rand() * 1.5} y2={y + 15 + rand() * 4} stroke="var(--copper)" strokeWidth="2.2" strokeLinecap="round" />
            ))}
          <path
            d={`M${x - w / 2} ${y} C ${x - w / 2} ${y - 16}, ${x + w / 2} ${y - 16}, ${x + w / 2} ${y} Z`}
            fill="#F6F0E3"
            stroke="var(--ink)"
            strokeWidth=".9"
          />
          <path d={`M${x - w / 2 + 4} ${y} C ${x - w / 2 + 6} ${y - 11}, ${x + w / 2 - 6} ${y - 11}, ${x + w / 2 - 4} ${y} Z`} fill="var(--sage)" />
        </g>,
      );
    }
  }
  return (
    <svg viewBox="0 0 520 150" className={className} aria-hidden="true">
      <path d="M0 132 C 120 126, 300 128, 520 120" fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" />
      {items}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bamboo mist — salmon brush bands crossed by inked bamboo poles      */
/* ------------------------------------------------------------------ */
export function BambooMist({ seed = 9, className, poles = 9 }: { seed?: number; className?: string; poles?: number }) {
  const rand = rng(seed);
  const bands = Array.from({ length: 14 }).map((_, i) => {
    const y = 20 + i * 16 + rand() * 8;
    const x = rand() * 260;
    const len = 220 + rand() * 380;
    return <rect key={i} x={x} y={y} width={len} height={5 + rand() * 9} rx={6} fill="var(--persimmon-wash)" opacity={0.35 + rand() * 0.4} />;
  });
  const sticks = Array.from({ length: poles }).map((_, i) => {
    const y = 30 + i * 26 + rand() * 6;
    const x = 30 + rand() * 300;
    const len = 160 + rand() * 260;
    const node = x + len * (0.3 + rand() * 0.4);
    return (
      <g key={i} stroke="var(--ink)" strokeLinecap="round" fill="none">
        <path d={`M${x} ${y} L ${x + len} ${y - 1}`} strokeWidth="1.6" />
        <path d={`M${node} ${y - 5} L ${node + 0.5} ${y + 5}`} strokeWidth="2.6" />
        <path d={`M${node - 6} ${y + 1.5} L ${node + 6} ${y + 1}`} strokeWidth="1" opacity=".6" />
      </g>
    );
  });
  return (
    <svg viewBox="0 0 700 270" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <filter id={`brush-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.6" numOctaves="2" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="10" />
        </filter>
      </defs>
      <g filter={`url(#brush-${seed})`}>{bands}</g>
      {sticks}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Spiral clouds — concentric indigo whorls                            */
/* ------------------------------------------------------------------ */
function spiralPath(cx: number, cy: number, r: number, turns = 6) {
  const steps = turns * 40;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const rr = r * t;
    d += `${i ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)} `;
  }
  return d;
}

export function SpiralClouds({ className, seed = 2 }: { className?: string; seed?: number }) {
  const rand = rng(seed);
  const discs = Array.from({ length: 9 }).map((_, i) => {
    const r = 34 + rand() * 22;
    const cx = 40 + i * 62 + rand() * 10;
    const cy = 60 + (i % 2 ? 22 : -4) + rand() * 10;
    return (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill="var(--indigo)" stroke="var(--ink)" strokeWidth="1" />
        <path d={spiralPath(cx, cy, r - 3, 7)} fill="none" stroke="var(--ink)" strokeWidth=".9" opacity=".7" />
      </g>
    );
  });
  return (
    <svg viewBox="0 0 600 140" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {discs}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Illustrated cover used for a home until its photos are added        */
/* ------------------------------------------------------------------ */
export function SpaceArt({ art, seed = 1 }: { art: "pine" | "bamboo" | "wave" | "spiral"; seed?: number }) {
  return (
    <div className={`space-art space-art--${art}`} aria-hidden="true">
      {art === "pine" && <PineIslands seed={seed + 3} className="space-art__svg space-art__svg--bottom" />}
      {art === "bamboo" && <BambooMist seed={seed + 11} className="space-art__svg" poles={7} />}
      {art === "wave" && <Seigaiha cols={10} rows={10} r={18} stroke="var(--indigo)" fill="var(--mist)" className="space-art__svg" />}
      {art === "spiral" && <SpiralClouds seed={seed} className="space-art__svg" />}
    </div>
  );
}
