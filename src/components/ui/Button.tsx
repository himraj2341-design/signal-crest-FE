import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "plum" | "outline" | "outline-light" | "ghost-light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,translate] duration-300 ease-out-soft hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-marigold text-plum-950 shadow-[inset_0_-2px_0_rgb(0_0_0/0.08)] hover:bg-[#f0b155] hover:shadow-lift",
  plum: "bg-plum-900 text-white hover:bg-plum-800 hover:shadow-lift",
  outline: "border border-plum-900/20 text-plum-900 hover:border-plum-900/45 hover:bg-white",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "ghost-light": "text-white/85 hover:text-white",
};

export function buttonClasses(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
      strokeWidth={2.2}
    />
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {arrow ? <ButtonArrow /> : null}
    </Link>
  );
}
