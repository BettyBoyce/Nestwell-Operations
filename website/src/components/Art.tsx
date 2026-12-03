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
/* Northern flicker (red-shafted, the Oregon form) — ink over wash      */
/* ------------------------------------------------------------------ */
const FLICKER_BODY =
  "M151 55 C 146 43, 130 41, 121 50 C 108 63, 90 86, 83 112 C 79 126, 81 138, 88 148 L 38 178 L 46 187 L 97 160 C 110 166, 128 162, 138 150 C 152 132, 156 106, 152 84 C 151 74, 153 64, 151 55";

function FlickerDefs() {
  return (
    <defs>
      <filter id="wash" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="12" />
        <feGaussianBlur stdDeviation="1.2" />
      </filter>
      <filter id="inky">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="1.6" />
      </filter>
    </defs>
  );
}

/** The bird itself, drawn in a 200x230 box, facing right. `flying` adds the raised wing. */
function FlickerBird({ withFold = true }: { withFold?: boolean }) {
  const r = rng(41);
  const spots = Array.from({ length: 30 }, () => {
    const t = r();
    const y = 100 + t * 50;
    const half = 17 - Math.abs(t - 0.45) * 12;
    return { x: 133 + (r() - 0.5) * 2 * half, y, rr: 1.5 + r() * 1.1 };
  });
  return (
    <>
      {/* washes */}
      <g filter="url(#wash)">
        <path d={FLICKER_BODY + " Z"} fill="#a88a6a" opacity=".42" />
        <ellipse cx="133" cy="122" rx="17" ry="32" fill="#efdcbc" opacity=".85" />
        <path d="M90 100 C 98 84, 110 70, 122 60 C 112 84, 104 112, 102 150 C 92 140, 86 120, 90 100 Z" fill="#8c6b4c" opacity=".55" />
        <ellipse cx="141" cy="65" rx="11" ry="9" fill="#b8b3ab" opacity=".9" />
        <path d="M122 52 C 130 42, 146 42, 151 54 C 142 50, 132 50, 122 56 Z" fill="#7a5a3c" opacity=".8" />
        <path d="M40 180 L 70 165 L 74 171 L 47 186 Z" fill="var(--ink)" opacity=".7" />
      </g>
      {/* ink line, drawn twice for a hand-sketched feel */}
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round" filter="url(#inky)">
        <path d={FLICKER_BODY} strokeWidth="2" />
        <path d={FLICKER_BODY} strokeWidth="1" opacity=".5" transform="translate(1.6 -1.2) rotate(.6 100 100)" />
        {/* long, slightly curved bill */}
        <path d="M151 58 C 163 60, 176 63, 187 69 C 175 69, 163 68, 152 67" strokeWidth="1.6" fill="var(--ink)" fillOpacity=".75" />
        {/* black crescent bib */}
        <path d="M121 86 C 129 96, 144 96, 152 85" strokeWidth="6" />
        {/* tail feathers */}
        <path d="M86 150 L 44 182" strokeWidth=".9" opacity=".6" />
      </g>
      {/* red "mustache" of the red-shafted male */}
      <path d="M147 70 C 143 73, 139 75, 134 76" stroke="var(--persimmon)" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      {/* spotted breast */}
      <g fill="var(--ink)" opacity=".85">
        {spots.map((d, i) => (
          <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.rr.toFixed(1)} />
        ))}
      </g>
      {/* folded wing with barring */}
      {withFold && (
        <g className="flicker__fold" fill="none" stroke="var(--ink)" strokeLinecap="round">
          <path d="M120 60 C 104 80, 94 112, 96 150" strokeWidth="1.6" />
          <path d="M104 86 l 8 3 M 100 98 l 9 3 M 98 110 l 9 2 M 97 122 l 9 2 M 97 134 l 8 1" strokeWidth="1.3" opacity=".75" />
        </g>
      )}
      <circle cx="141" cy="60" r="2.5" fill="var(--ink)" />
    </>
  );
}

/** Stick nest: back half (behind the bird) and front rim (in front of it). */
function NestHalf({ front }: { front?: boolean }) {
  const r = rng(front ? 88 : 61);
  const sticks = Array.from({ length: front ? 18 : 10 }, () => {
    const y0 = front ? 168 + r() * 30 : 160 + r() * 8;
    const x0 = 34 + r() * 30;
    const x1 = 144 + r() * 32;
    const y1 = y0 + (r() - 0.5) * 14;
    const sag = front ? 6 + r() * 10 : -(3 + r() * 5);
    const mx = (x0 + x1) / 2 + (r() - 0.5) * 20;
    return { d: `M${x0.toFixed(0)} ${y0.toFixed(0)} Q ${mx.toFixed(0)} ${((y0 + y1) / 2 + sag).toFixed(0)} ${x1.toFixed(0)} ${y1.toFixed(0)}`, w: 0.8 + r() * 1.1, o: 0.3 + r() * 0.4 };
  });
  const twigs = front
    ? ["M40 172 L 26 166", "M164 176 L 182 170", "M58 196 L 46 204", "M150 194 L 168 202", "M118 200 L 126 210"]
    : ["M56 160 L 44 150", "M150 158 L 166 148"];
  return (
    <>
      {front ? (
        <path filter="url(#wash)" d="M38 168 C 70 178, 138 178, 170 168 C 168 192, 140 208, 104 208 C 68 208, 40 192, 38 168 Z" fill="#8a6a48" opacity=".5" />
      ) : (
        <ellipse filter="url(#wash)" cx="104" cy="166" rx="64" ry="10" fill="#5a4632" opacity=".55" />
      )}
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" filter="url(#inky)">
        {sticks.map((t, i) => (
          <path key={i} d={t.d} strokeWidth={t.w.toFixed(2)} opacity={t.o.toFixed(2)} />
        ))}
        {twigs.map((d) => (
          <path key={d} d={d} strokeWidth="1.3" />
        ))}
      </g>
    </>
  );
}

/** Static flicker on a bamboo perch (contact page, 404). */
export function Flicker({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 230" className={className} style={style} role="img" aria-label="A northern flicker">
      <FlickerDefs />
      <g stroke="var(--ink)" strokeLinecap="round" fill="none" filter="url(#inky)">
        <path d="M4 203 L 196 199" strokeWidth="2.2" />
        <path d="M18 209 L 150 206" strokeWidth="1.2" opacity=".7" />
      </g>
      <g transform="translate(0 14)">
        <FlickerBird />
      </g>
      <g stroke="var(--ink)" strokeLinecap="round" fill="none" filter="url(#inky)">
        <path d="M100 176 L 96 201 M 96 201 L 84 205 M 96 201 L 108 204" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/**
 * Home-page hero: a flicker flies in, flapping its salmon-red wings, and settles
 * into a stick nest on the branch. Three stacked layers so the nest's front rim
 * sits in front of the bird. Motion is CSS only and is skipped for visitors who
 * ask for reduced motion.
 */
export function NestingFlicker({ className }: { className?: string }) {
  return (
    <div className={`nesting ${className ?? ""}`} role="img" aria-label="A northern flicker landing in its nest">
      <svg viewBox="0 0 200 230" className="nesting__layer" aria-hidden="true">
        <FlickerDefs />
        <g stroke="var(--ink)" strokeLinecap="round" fill="none" filter="url(#inky)">
          <path d="M2 196 L 198 190" strokeWidth="2.4" />
          <path d="M14 202 L 120 199" strokeWidth="1.2" opacity=".7" />
          <path d="M176 191 C 184 182, 188 176, 196 172" strokeWidth="1.4" />
        </g>
        <NestHalf />
      </svg>
      <div className="nesting__fly">
        <div className="nesting__idle">
          <svg viewBox="0 0 200 230" className="nesting__layer" aria-hidden="true">
            <g transform="translate(0 8)">
              <FlickerBird />
              {/* raised wing, only seen in flight: salmon underside with red shafts */}
              <g className="nesting__wing">
                <path d="M120 64 C 108 34, 78 8, 34 0 C 44 14, 52 22, 62 30 C 70 44, 80 58, 94 76 Z" fill="var(--persimmon-wash)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M112 58 L 52 10 M 106 64 L 50 22 M 100 70 L 62 38" stroke="var(--persimmon)" strokeWidth="1.3" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </div>
      </div>
      <svg viewBox="0 0 200 230" className="nesting__layer" aria-hidden="true">
        <NestHalf front />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One bird per home, drawn beside its name. Same ink-over-wash style  */
/* as the flicker. Still on cards; `live` adds a little motion on the  */
/* home's own page (CSS only, skipped for reduced motion).             */
/* ------------------------------------------------------------------ */

/** Spotted sandpiper on a shore stone (Piper's Perch). It teeters its tail, as they do. */
function SandpiperBird() {
  const r = rng(23);
  const spots = Array.from({ length: 22 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    return { x: 141 + Math.cos(a) * d * 12, y: 121 + Math.sin(a) * d * 17, rr: 1.3 + r() * 1 };
  });
  const body =
    "M140 72 C 152 68, 164 76, 164 86 C 162 96, 156 100, 152 104 C 156 116, 152 132, 136 140 C 116 148, 92 142, 76 132 L 46 125 L 49 116 C 70 110, 92 96, 112 92 C 120 82, 128 74, 140 72";
  return (
    <>
      {/* shore stone and a ripple of water */}
      <path filter="url(#wash)" d="M64 201 C 70 186, 96 180, 120 181 C 142 182, 160 190, 168 201 Z" fill="#9a9488" opacity=".5" />
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" filter="url(#inky)">
        <path d="M64 201 C 70 186, 96 180, 120 181 C 142 182, 160 190, 168 201" strokeWidth="2" />
        <path d="M8 214 C 28 208, 48 208, 68 214 S 108 220, 128 214 S 168 208, 192 214" stroke="var(--indigo)" strokeWidth="1.6" opacity=".8" />
        <path d="M40 224 C 56 219, 72 219, 88 224 S 120 229, 136 224" stroke="var(--indigo)" strokeWidth="1.1" opacity=".55" />
        {/* legs */}
        <path d="M110 144 L 108 183 M 108 183 L 98 186 M 108 183 L 118 185 M 122 143 L 128 182 M 128 182 L 120 185 M 128 182 L 138 184" strokeWidth="1.4" />
      </g>
      <g className="space-bird__body">
        <g filter="url(#wash)">
          <path d={body + " Z"} fill="#a9967c" opacity=".45" />
          <path d="M112 92 C 92 96, 68 110, 49 116 L 47 122 C 72 122, 100 118, 128 100 C 132 90, 136 80, 140 74 C 128 76, 120 84, 112 92 Z" fill="#7d6a52" opacity=".6" />
          <ellipse cx="141" cy="120" rx="15" ry="22" fill="#f6efe2" opacity=".95" />
        </g>
        <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round" filter="url(#inky)">
          <path d={body} strokeWidth="2" />
          <path d={body} strokeWidth="1" opacity=".5" transform="translate(1.4 -1) rotate(.6 100 100)" />
          {/* folded wing with scalloped edges */}
          <path d="M126 90 C 110 100, 88 112, 64 122" strokeWidth="1.6" />
          <path d="M114 98 l 6 5 M 104 103 l 6 5 M 94 108 l 6 5 M 84 113 l 6 5 M 74 117 l 5 4" strokeWidth="1.2" opacity=".7" />
          {/* dark line through the eye */}
          <path d="M162 85 L 138 80" strokeWidth="1.6" opacity=".7" />
        </g>
        {/* pale brow */}
        <path d="M139 75 C 146 74, 154 75, 160 78" stroke="#f6efe2" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {/* straight bill: orange at the base, dark at the tip */}
        <path d="M163 84 L 196 90 L 163 90 Z" fill="#d98a4a" />
        <path d="M181 87 L 196 90 L 181 90 Z" fill="var(--ink)" />
        <path d="M163 84 L 196 90 L 163 90" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" fill="none" />
        <g fill="var(--ink)" opacity=".85">
          {spots.map((d, i) => (
            <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.rr.toFixed(1)} />
          ))}
        </g>
        <circle cx="151" cy="82" r="3.6" fill="#f6efe2" />
        <circle cx="151" cy="82" r="2.3" fill="var(--ink)" />
      </g>
    </>
  );
}

/** Western meadowlark singing from a fence post (The Meadowlark): Oregon's state bird. */
function MeadowlarkBird() {
  const r = rng(57);
  const streaks = Array.from({ length: 16 }, () => {
    const x = 90 + r() * 34;
    const y = 96 + r() * 50 + (124 - x) * 0.4;
    return `M${x.toFixed(0)} ${y.toFixed(0)} l ${(-5 - r() * 3).toFixed(1)} ${(3 + r() * 2).toFixed(1)}`;
  });
  const flank = Array.from({ length: 9 }, () => {
    const x = 120 + r() * 18;
    const y = 128 + r() * 22;
    return `M${x.toFixed(0)} ${y.toFixed(0)} l -3 4`;
  });
  const body =
    "M138 58 C 150 52, 162 58, 164 68 C 160 76, 160 80, 158 86 C 166 104, 164 130, 146 148 C 130 162, 104 164, 92 156 L 62 176 L 58 166 L 86 146 C 82 120, 96 92, 116 78 C 122 66, 128 60, 138 58";
  return (
    <>
      {/* weathered fence post */}
      <path filter="url(#wash)" d="M100 184 L 152 184 L 150 230 L 102 230 Z" fill="#8a6a48" opacity=".45" />
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" filter="url(#inky)">
        <path d="M95 184 L 157 183" strokeWidth="2.2" />
        <path d="M102 186 L 104 230 M 150 186 L 148 230" strokeWidth="1.8" />
        <path d="M116 194 C 120 204, 115 214, 119 228 M 134 191 L 132 226" strokeWidth="1" opacity=".5" />
        <path d="M2 206 L 100 204 M 152 203 L 198 201" strokeWidth="1.3" opacity=".55" />
        {/* legs */}
        <path d="M116 158 L 114 183 M 114 183 L 104 186 M 114 183 L 124 185 M 130 157 L 134 182 M 134 182 L 126 185 M 134 182 L 144 184" strokeWidth="1.5" />
      </g>
      <g className="space-bird__body">
        <g filter="url(#wash)">
          <path d={body + " Z"} fill="#a88a6a" opacity=".42" />
          <path d="M86 146 C 82 120, 96 92, 116 78 C 122 70, 128 63, 136 60 C 126 80, 120 110, 122 150 C 110 158, 96 158, 86 146 Z" fill="#8c6b4c" opacity=".55" />
          {/* lemon-yellow throat and breast */}
          <path d="M159 70 C 168 92, 166 124, 147 146 C 136 136, 131 110, 139 86 C 144 78, 151 72, 159 70 Z" fill="var(--gold)" opacity=".95" />
          <path d="M84 150 L 60 170 L 63 175 L 92 156 Z" fill="var(--ink)" opacity=".6" />
        </g>
        <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round" filter="url(#inky)">
          <path d={body} strokeWidth="2" />
          <path d={body} strokeWidth="1" opacity=".5" transform="translate(1.4 -1) rotate(.6 100 100)" />
          {/* striped crown and eye line */}
          <path d="M126 66 C 134 57, 150 54, 161 61" strokeWidth="3.4" opacity=".75" />
          <path d="M140 70 L 157 69" strokeWidth="1.6" opacity=".75" />
          {/* folded wing, barred */}
          <path d="M120 82 C 104 100, 96 124, 98 150" strokeWidth="1.5" />
          {streaks.map((d) => (
            <path key={d} d={d} strokeWidth="1.3" opacity=".7" />
          ))}
          {flank.map((d) => (
            <path key={d} d={d} strokeWidth="1.2" opacity=".6" />
          ))}
          {/* the black "V" across the chest */}
          <path d="M139 96 C 144 103, 148 109, 151 115 C 154 107, 158 100, 163 93" strokeWidth="4.2" />
        </g>
        <path d="M132 61 C 140 57, 150 57, 158 61" stroke="#efdcbc" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M152 63 L 160 64" stroke="var(--gold)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 172 L 88 156" stroke="#f6efe2" strokeWidth="1.6" strokeLinecap="round" />
        {/* long, pointed bill, open in song */}
        <g className="space-bird__jaw">
          <path d="M162 70 L 188 66 L 159 76 Z" fill="#c9c2b6" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
        <path d="M160 62 L 195 56 L 162 70 Z" fill="#c9c2b6" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="149" cy="66" r="2.5" fill="var(--ink)" />
      </g>
    </>
  );
}

/** Northern flicker on a branch, pecking now and then (The Flicker). */
function PerchedFlicker() {
  return (
    <>
      <g stroke="var(--ink)" strokeLinecap="round" fill="none" filter="url(#inky)">
        <path d="M4 203 L 196 199" strokeWidth="2.2" />
        <path d="M18 209 L 150 206" strokeWidth="1.2" opacity=".7" />
        <path d="M100 190 L 96 201 M 96 201 L 84 205 M 96 201 L 108 204" strokeWidth="1.5" />
      </g>
      <g className="space-bird__body">
        <g transform="translate(0 14)">
          <FlickerBird />
        </g>
      </g>
    </>
  );
}

const BIRD_NAMES = {
  flicker: "A northern flicker",
  "flicker-nest": "A northern flicker in its nest",
  sandpiper: "A spotted sandpiper",
  meadowlark: "A western meadowlark singing",
} as const;

export type BirdKind = keyof typeof BIRD_NAMES;

/** The bird for a home, shown beside its name. Still unless `live`. */
export function SpaceBird({ bird, live, className }: { bird: BirdKind; live?: boolean; className?: string }) {
  const cls = `space-bird space-bird--${bird} ${live ? "space-bird--live" : "space-bird--still"} ${className ?? ""}`;
  // Sits inside the home's heading, so it's decorative: the name already says it all.
  const label = { "aria-hidden": true as const, title: BIRD_NAMES[bird] };
  if (bird === "flicker-nest") {
    return (
      <span className={cls} {...label}>
        <NestingFlicker />
      </span>
    );
  }
  return (
    <span className={cls} {...label}>
      <svg viewBox="0 0 200 230" aria-hidden="true">
        <FlickerDefs />
        {bird === "flicker" ? <PerchedFlicker /> : bird === "sandpiper" ? <SandpiperBird /> : <MeadowlarkBird />}
      </svg>
    </span>
  );
}

/** A home's name with its bird tucked right after the last word (never wrapped apart). */
export function NameWithBird({ name, bird, live }: { name: string; bird?: BirdKind; live?: boolean }) {
  if (!bird) return <>{name}</>;
  const i = name.lastIndexOf(" ");
  return (
    <>
      {name.slice(0, i + 1)}
      <span className="name-bird">
        {name.slice(i + 1)}
        <SpaceBird bird={bird} live={live} />
      </span>
    </>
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
