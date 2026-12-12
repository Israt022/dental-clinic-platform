"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFaq } from "@/types/clinic";

interface FaqAccordionProps {
  items: ServiceFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-card border border-border-clinical bg-canvas"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex min-h-touch w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-navy transition-colors hover:bg-ice"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-teal transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border-clinical bg-ice/60 px-5 py-3.5 text-sm leading-relaxed text-navy-muted">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
