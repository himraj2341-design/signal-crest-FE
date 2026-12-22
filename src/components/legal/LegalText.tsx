import type { ReactNode } from "react";

/** Highlighted, easy-to-find placeholder for a fact that must be verified. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark data-placeholder className="rounded-[4px] bg-marigold-100 px-1 py-0.5 font-semibold text-plum-900 [box-decoration-break:clone]">
      {children}
    </mark>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 mb-3 text-lg font-bold text-plum-900 first:mt-0">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 leading-[1.8] text-ink-2 first:mt-0">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-4 space-y-2.5 pl-1 leading-[1.75] text-ink-2">{children}</ul>;
}

export function LI({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-marigold" />
      <span>
        {title ? <strong className="font-semibold text-ink">{title} </strong> : null}
        {children}
      </span>
    </li>
  );
}

/** Callout for statements the business must confirm before publication. */
export function Confirm({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 rounded-[10px] border-l-[3px] border-marigold-600 bg-marigold-100/50 px-4 py-3 text-sm leading-relaxed text-plum-900">
      <span className="font-bold">To confirm before publication: </span>
      {children}
    </div>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}
