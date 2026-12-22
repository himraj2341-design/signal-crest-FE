import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, intro, tone = "dark", className = "" }: SectionHeadingProps) {
  const titleColor = tone === "dark" ? "text-plum-950" : "text-white";
  const introColor = tone === "dark" ? "text-muted" : "text-plum-300";
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`mt-5 font-serif text-title text-balance ${titleColor}`}>
        {title}
      </h2>
      {intro ? <div className={`mt-6 text-lg leading-relaxed ${introColor}`}>{intro}</div> : null}
    </div>
  );
}
