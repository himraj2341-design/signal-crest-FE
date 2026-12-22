/** Decorative contour lines — the "signal" motif used behind sections. */
export function WaveLines({ className = "", tone = "plum" }: { className?: string; tone?: "plum" | "light" }) {
  const stroke = tone === "plum" ? "stroke-plum-300/40" : "stroke-white/10";
  const lines = Array.from({ length: 7 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
      {lines.map((i) => {
        const y = 120 + i * 32;
        const amp = 46 - i * 4;
        return (
          <path
            key={i}
            d={`M0 ${y} C 220 ${y - amp}, 380 ${y - amp}, 600 ${y} S 980 ${y + amp}, 1200 ${y - amp / 2}`}
            fill="none"
            className={stroke}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}
