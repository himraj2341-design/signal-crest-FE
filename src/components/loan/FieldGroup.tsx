import type { ReactNode } from "react";

/** A titled cluster of fields inside a step. */
export function FieldGroup({ title, children, note }: { title?: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-7 first:border-t-0 first:pt-0">
      {title ? <h3 className="text-[0.95rem] font-bold text-plum-900">{title}</h3> : null}
      {note ? <p className="mt-1 text-sm text-muted">{note}</p> : null}
      <div className={`grid gap-x-5 gap-y-6 sm:grid-cols-2 ${title || note ? "mt-5" : ""}`}>{children}</div>
    </section>
  );
}
