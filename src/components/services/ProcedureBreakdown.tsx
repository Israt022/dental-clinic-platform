import type { ProcedureStep } from "@/types/clinic";

interface ProcedureBreakdownProps {
  steps: ProcedureStep[];
}

export function ProcedureBreakdown({ steps }: ProcedureBreakdownProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-navy sm:text-2xl">
        Step-by-Step Procedure Breakdown
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div key={`${step.stepNumber ?? "step"}-${index}`}
            className="rounded-card border border-border-clinical bg-ice p-5"
          >
            <span className="inline-flex h-7 items-center rounded-full bg-mint px-2.5 text-xs font-bold text-teal tabular-nums ring-1 ring-teal/20">
              Visit / Step 0{step.stepNumber}
            </span>
            <h3 className="mt-3 text-base font-bold text-navy">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-navy-muted/85">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
