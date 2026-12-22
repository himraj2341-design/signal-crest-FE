import { Check } from "lucide-react";
import { REVIEW_STEP, STEPS } from "@/lib/loan/steps";

type FormProgressProps = {
  current: number; // 0..REVIEW_STEP
  furthest: number;
  onJump: (index: number) => void;
};

export function FormProgress({ current, furthest, onJump }: FormProgressProps) {
  const onReview = current === REVIEW_STEP;
  const shownStep = Math.min(current + 1, STEPS.length);
  const percent = onReview ? 100 : Math.round((current / STEPS.length) * 100);
  const label = onReview ? "Review your application" : STEPS[current].title;

  return (
    <nav aria-label="Application progress">
      {/* Compact bar for small screens */}
      <div className="md:hidden">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <p className="font-bold text-plum-900">{label}</p>
          <p className="shrink-0 font-semibold text-muted">{onReview ? "Final check" : `Step ${shownStep} of ${STEPS.length}`}</p>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-lavender-200"
          role="progressbar"
          aria-label="Application progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="h-full rounded-full bg-gradient-to-r from-plum-700 to-marigold transition-[width] duration-500 ease-out-soft" style={{ width: `${Math.max(percent, 6)}%` }} />
        </div>
      </div>

      {/* Full stepper from tablet up */}
      <ol className="hidden gap-2 md:grid md:grid-cols-5">
        {STEPS.map((step, i) => {
          const done = i < current || onReview;
          const active = i === current;
          const reachable = i <= furthest && !active;
          const content = (
            <>
              <span
                className={`h-1 w-full rounded-full transition-colors duration-500 ${done ? "bg-plum-900" : active ? "bg-marigold" : "bg-lavender-200"}`}
                aria-hidden="true"
              />
              <span className="mt-3 flex items-center gap-2">
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-[0.72rem] font-bold transition-colors duration-500 ${
                    done ? "bg-plum-900 text-marigold" : active ? "bg-marigold text-plum-950" : "bg-lavender-100 text-plum-500"
                  }`}
                >
                  {done ? <Check aria-hidden="true" className="size-3.5" strokeWidth={3} /> : i + 1}
                </span>
                <span className={`truncate text-[0.8rem] font-semibold ${active ? "text-plum-950" : done ? "text-ink-2" : "text-muted"}`}>
                  {step.short}
                </span>
              </span>
              <span className="sr-only">
                {done ? " (completed)" : active ? " (current step)" : ""}
              </span>
            </>
          );
          return (
            <li key={step.key} className="min-w-0">
              {reachable ? (
                <button type="button" onClick={() => onJump(i)} className="flex w-full flex-col items-start rounded-md text-left hover:opacity-80">
                  {content}
                </button>
              ) : (
                <div className="flex flex-col items-start" aria-current={active ? "step" : undefined}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
