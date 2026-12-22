import type { CSSProperties } from "react";

const ARCS = [70, 110, 150, 190];

/**
 * Hero composition: an arched panel with a signal rising in widening arcs.
 * Consumers enter on the left, matched offers leave on the right.
 */
export function CrestVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-[460px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-plum-900 shadow-float">
        <svg viewBox="0 0 400 500" aria-hidden="true" className="absolute inset-0 size-full">
          <defs>
            <radialGradient id="glow" cx="50%" cy="78%" r="55%">
              <stop offset="0" stopColor="#eaa53c" stopOpacity=".28" />
              <stop offset="1" stopColor="#eaa53c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="500" fill="url(#glow)" />
          {ARCS.map((r, i) => (
            <path
              key={r}
              d={`M${200 - r} 390a${r} ${r} 0 0 1 ${r * 2} 0`}
              fill="none"
              stroke="#fff"
              strokeOpacity={0.85 - i * 0.2}
              strokeWidth={i === 0 ? 3 : 1.5}
              strokeLinecap="round"
              pathLength={1}
              className="draw"
              style={{ "--draw-delay": `${300 + i * 180}ms` } as CSSProperties}
            />
          ))}
          <circle cx="200" cy="390" r="12" fill="#eaa53c" />
          <circle cx="200" cy="390" r="24" fill="none" stroke="#eaa53c" strokeOpacity=".35" />
          <circle cx="200" cy="200" r="5" fill="#eaa53c" />
          <line x1="40" y1="390" x2="360" y2="390" stroke="#fff" strokeOpacity=".12" />
        </svg>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[0.78rem] font-semibold text-white/80 sm:p-6">
          <span>Consumer interest</span>
          <span className="text-right">Relevant offer</span>
        </div>
      </div>

      <figcaption className="absolute top-10 -left-2 max-w-[250px] rounded-[14px] border border-line bg-white p-4 shadow-lift sm:-left-8">
        <p className="font-serif text-xl leading-tight text-plum-950">Reach people at the crest of intent.</p>
        <p className="mt-1.5 text-[0.82rem] leading-snug text-muted">
          Campaigns timed to the moment a consumer is actively looking.
        </p>
      </figcaption>
    </figure>
  );
}
