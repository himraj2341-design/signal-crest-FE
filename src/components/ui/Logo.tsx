type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

/** The crest mark: a signal rising in widening arcs from a single point. */
export function LogoMark({ className = "size-9", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <circle cx="20" cy="20" r="20" className={onDark ? "fill-plum-700" : "fill-plum-900"} />
      <path d="M8.5 25a11.5 11.5 0 0 1 23 0" fill="none" stroke="#ffffff" strokeOpacity=".38" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M13 25a7 7 0 0 1 14 0" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="20" cy="25" r="2.7" className="fill-marigold" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const word = tone === "dark" ? "text-plum-900" : "text-white";
  const sub = tone === "dark" ? "text-plum-500" : "text-plum-300";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="size-9 shrink-0" onDark={tone === "light"} />
      <span className="flex items-baseline gap-1.5 whitespace-nowrap">
        <span className={`font-serif text-[1.4rem] leading-none ${word}`}>Signal Crest</span>
        <span className={`text-[0.8rem] font-semibold ${sub}`}>Media</span>
      </span>
    </span>
  );
}
