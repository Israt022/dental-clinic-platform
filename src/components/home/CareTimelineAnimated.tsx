"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarCheck,
  ClipboardCheck,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface StepItem {
  id: string;
  step: number;
  iconName: string;
  title: string;
  description: string;
}

interface HighlightItem {
  id: string;
  title: string;
  detail: string;
}

interface CareTimelineAnimatedProps {
  steps: StepItem[];
  highlights: HighlightItem[];
}

function renderJourneyIcon(iconName: string) {
  const props = {
    className: "h-5 w-5 text-teal",
    strokeWidth: 1.75 as const,
  };
  switch (iconName) {
    case "ScanLine":
      return <ScanLine {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "ClipboardCheck":
      return <ClipboardCheck {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    default:
      return <CalendarCheck {...props} />;
  }
}

export function CareTimelineAnimated({
  steps,
  highlights,
}: CareTimelineAnimatedProps) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      {steps.length > 0 && (
        <div className="relative mt-10">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-7 hidden h-0.5 bg-border-clinical lg:block"
          >
            <motion.div
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-teal"
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
            {steps.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: reducedMotion ? 0 : idx * 0.08,
                }}
                className="group relative flex gap-4 lg:flex-col lg:gap-0"
              >
                {/* Vertical connector on mobile/tablet */}
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-14 h-[calc(100%-1.5rem)] w-0.5 bg-border-clinical lg:hidden"
                  />
                )}

                <div className="relative z-10 flex shrink-0 items-center gap-3 lg:mb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-teal/30 bg-canvas shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:border-teal">
                    {renderJourneyIcon(item.iconName)}
                  </span>
                  <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-bold text-teal tabular-nums lg:hidden">
                    Step {String(item.step).padStart(2, "0")}
                  </span>
                </div>

                <div className="pb-2 lg:pr-3">
                  <span className="hidden rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-bold text-teal tabular-nums lg:inline-block">
                    Step {String(item.step).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-navy lg:mt-2.5">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      )}

      {highlights.length > 0 && (
        <div className="mt-12 rounded-2xl border border-border-clinical bg-ice p-6 sm:p-7">
          <div className="mb-5 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-teal" />
            <h3 className="text-base font-bold text-navy">
              Clinical Hygiene Standards
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: reducedMotion ? 0 : idx * 0.06,
                }}
                className="rounded-xl border border-border-clinical bg-canvas p-4 transition hover:border-teal/50"
              >
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <div>
                    <h4 className="text-sm font-bold text-navy">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
