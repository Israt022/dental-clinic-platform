"use client";

import { CheckCircle2, Clock, MapPin, Stethoscope } from "lucide-react";
import type {
  BookingBranch,
  BookingService,
} from "@/services/appointments";

interface ServiceBranchStepProps {
  branches: BookingBranch[];
  services: BookingService[];
  isLoadingBranches: boolean;
  isLoadingServices: boolean;
  selectedServiceSlugs: string[];
  isGeneralExam: boolean;
  selectedBranchId: string;
  onToggleService: (slug: string) => void;
  onToggleGeneralExam: () => void;
  onSelectBranch: (branchId: string) => void;
  errorMessage?: string;
}

export function ServiceBranchStep({
  branches = [],
  services = [],
  isLoadingBranches = false,
  isLoadingServices = false,
  selectedServiceSlugs,
  isGeneralExam,
  selectedBranchId,
  onToggleService,
  onToggleGeneralExam,
  onSelectBranch,
  errorMessage,
}: ServiceBranchStepProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
          <MapPin className="h-5 w-5 text-teal" strokeWidth={1.5} />
          1. Select Clinic Branch
        </h2>

        {isLoadingBranches ? (
          <p className="mt-4 text-sm text-navy-muted">
            Loading clinic branches...
          </p>
        ) : branches.length === 0 ? (
          <p className="mt-4 text-sm text-crimson">
            No active clinic branches available.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {branches.map((branch) => {
              const active = selectedBranchId === branch.id;

              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  aria-pressed={active}
                  className={`min-h-touch rounded-card border p-4 text-left transition-colors ${active
                    ? "border-teal bg-mint"
                    : "border-border-clinical bg-ice hover:border-teal/50"
                    }`}
                >
                  <p className="text-sm font-bold text-navy">
                    {branch.name}
                  </p>
                  <p className="mt-1 text-xs text-navy-muted/80">
                    {branch.address || "Address not available"}
                  </p>
                  {branch.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-teal">
                      {branch.phone}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-card border border-border-clinical bg-canvas p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
            <Stethoscope className="h-5 w-5 text-teal" strokeWidth={1.5} />
            2. Select Treatment(s)
          </h2>
          <span className="text-xs text-navy-muted/75">
            Single, multiple, or General Exam
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleGeneralExam}
          aria-pressed={isGeneralExam}
          className={`mt-4 flex min-h-touch w-full items-center justify-between gap-3 rounded-card border p-4 text-left transition-colors ${isGeneralExam
            ? "border-teal bg-mint"
            : "border-border-clinical bg-ice hover:border-teal/50"
            }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className={`mt-0.5 h-5 w-5 shrink-0 ${isGeneralExam ? "text-teal" : "text-navy-muted/40"
                }`}
              strokeWidth={1.5}
            />
            <div>
              <p className="text-sm font-bold text-navy">
                Not sure — General Exam &amp; Consultation
              </p>
              <p className="mt-0.5 text-xs text-navy-muted/80">
                Complete oral exam and clinical recommendation before choosing
                a procedure.
              </p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-semibold text-navy">
            General Exam
          </span>
        </button>

        <div className="mt-4">
          {isLoadingServices ? (
            <p className="py-4 text-sm text-navy-muted">
              Loading available treatments...
            </p>
          ) : services.length === 0 ? (
            <p className="py-4 text-sm text-crimson">
              No active treatments available.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {services.map((service) => {
                const active =
                  !isGeneralExam &&
                  selectedServiceSlugs.includes(service.slug);

                const price = Number(service.basePrice);
                const deposit = Number(service.depositAmount);

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onToggleService(service.slug)}
                    aria-pressed={active}
                    className={`flex min-h-touch flex-col justify-between rounded-card border p-4 text-left transition-colors ${active
                      ? "border-teal bg-mint"
                      : "border-border-clinical bg-ice hover:border-teal/50"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${active ? "text-teal" : "text-navy-muted/35"
                            }`}
                          strokeWidth={1.5}
                        />
                        <div>
                          <p className="text-sm font-bold text-navy">
                            {service.name}
                          </p>
                          <span className="text-[11px] font-medium text-sky">
                            {service.category}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-navy tabular-nums">
                        ৳{price.toLocaleString()}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-border-clinical/70 pt-2 text-[11px] text-navy-muted/80 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock
                          className="h-3.5 w-3.5 text-teal"
                          strokeWidth={1.5}
                        />
                        {service.durationMins} min + {service.bufferMins}m
                        buffer
                      </span>
                      <span>
                        {deposit > 0
                          ? `Deposit: ৳${deposit.toLocaleString()}`
                          : "No deposit"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {errorMessage && (
          <p role="alert" className="mt-3 text-xs font-semibold text-crimson">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}