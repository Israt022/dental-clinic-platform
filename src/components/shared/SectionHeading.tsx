import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={isCentered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <span className="inline-flex items-center rounded-full bg-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal ring-1 ring-teal/20">
            {eyebrow}
          </span>
        )}
        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-navy-muted/80 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
