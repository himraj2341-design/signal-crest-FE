type EyebrowProps = {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Section label: a small crest arc and a sentence-case label. */
export function Eyebrow({ children, tone = "dark", className = "" }: EyebrowProps) {
  const text = tone === "dark" ? "text-plum-700" : "text-marigold-100";
  return (
    <p className={`inline-flex items-center gap-2.5 text-sm font-semibold ${text} ${className}`}>
      <svg viewBox="0 0 22 12" aria-hidden="true" className="h-3 w-[22px] shrink-0">
        <path d="M2 11a9 9 0 0 1 18 0" fill="none" className="stroke-marigold" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="11" cy="11" r="1.6" className="fill-marigold" />
      </svg>
      {children}
    </p>
  );
}
