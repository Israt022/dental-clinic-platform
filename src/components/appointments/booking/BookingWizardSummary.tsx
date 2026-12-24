
"use client";

import type {
    BookingBranch,
    BookingDoctor,
    BookingService,
} from "@/services/appointments";

interface BookingWizardSummaryProps {
    currentStep: number;
    selectedServices: BookingService[];
    isGeneralExam: boolean;
    branch?: BookingBranch;
    doctor?: BookingDoctor;
    selectedDate: string;
    selectedSlotTime: string;
    totalDurationMins: number;
    bufferMins: number;
    totalBasePrice: number;
    totalDeposit: number;
    paymentOption: "deposit" | "pay-at-clinic";
    onChangePaymentOption: (option: "deposit" | "pay-at-clinic") => void;
}

function formatCurrency(value: number) {
    return `৳${value.toLocaleString("en-BD")}`;
}

function formatDate(value: string) {
    if (!value) return "Select a date in Step 2";

    return new Date(`${value}T00:00:00`).toLocaleDateString("en-BD", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function formatTime(value: string) {
    if (!value) return "Select a slot in Step 2";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleTimeString("en-BD", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    });
}

export function BookingWizardSummary({
    currentStep,
    selectedServices,
    isGeneralExam,
    branch,
    doctor,
    selectedDate,
    selectedSlotTime,
    totalDurationMins,
    bufferMins,
    totalBasePrice,
    totalDeposit,
    paymentOption,
    onChangePaymentOption,
}: BookingWizardSummaryProps) {
    const totalDuration = totalDurationMins + bufferMins;

    return (
        <aside className="lg:col-span-4">
            <div className="space-y-5 rounded-card border border-border-clinical bg-canvas p-5 lg:sticky lg:top-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-navy">
                        Appointment Summary
                    </h2>
                    <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                        Live Availability
                    </span>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-muted">
                            Treatment(s)
                        </p>

                        {isGeneralExam ? (
                            <p className="text-sm font-semibold text-navy">
                                General Exam &amp; Consultation
                            </p>
                        ) : selectedServices.length > 0 ? (
                            <div className="space-y-2">
                                {selectedServices.map((service) => (
                                    <div
                                        key={service.id}
                                        className="flex items-start justify-between gap-3 text-sm"
                                    >
                                        <span className="font-medium text-navy">
                                            {service.name}
                                        </span>
                                        <span className="shrink-0 font-semibold text-navy">
                                            {formatCurrency(Number(service.basePrice))}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-navy-muted">
                                No treatment selected
                            </p>
                        )}
                    </div>

                    <div className="border-t border-border-clinical pt-3">
                        <p className="text-xs font-semibold text-navy-muted">Branch</p>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {branch?.name ?? "Select a clinic branch"}
                        </p>
                        {branch?.address && (
                            <p className="mt-1 text-xs text-navy-muted">
                                {branch.address}
                            </p>
                        )}
                    </div>

                    <div className="border-t border-border-clinical pt-3">
                        <p className="text-xs font-semibold text-navy-muted">Specialist</p>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {doctor?.name ?? "Select a dentist in Step 2"}
                        </p>
                    </div>

                    <div className="border-t border-border-clinical pt-3">
                        <p className="text-xs font-semibold text-navy-muted">
                            Date &amp; Slot
                        </p>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {formatDate(selectedDate)}
                        </p>
                        <p className="mt-1 text-sm text-navy-muted">
                            {formatTime(selectedSlotTime)}
                        </p>
                    </div>

                    <div className="border-t border-border-clinical pt-3">
                        <p className="text-xs font-semibold text-navy-muted">
                            Chair Duration
                        </p>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {totalDurationMins + " min procedure"}
                            {bufferMins > 0 ? ` + ${bufferMins} min sanitization` : ""}
                        </p>
                        <p className="mt-1 text-xs text-navy-muted">
                            Total chair time: {totalDuration} minutes
                        </p>
                    </div>
                </div>

                <div className="space-y-2 border-t border-border-clinical pt-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-navy-muted">Estimated Fee</span>
                        <span className="font-bold text-navy">
                            {formatCurrency(totalBasePrice)}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-navy-muted">Suggested Deposit</span>
                        <span className="font-bold text-navy">
                            {formatCurrency(totalDeposit)}
                        </span>
                    </div>
                </div>

                {currentStep === 4 && (
                    <div className="space-y-3 border-t border-border-clinical pt-4">
                        <p className="text-sm font-bold text-navy">Payment Preference</p>

                        <label className="flex cursor-pointer items-center gap-2 text-sm text-navy">
                            <input
                                type="radio"
                                name="booking-payment-option"
                                checked={paymentOption === "deposit"}
                                onChange={() => onChangePaymentOption("deposit")}
                                className="accent-teal"
                            />
                            Pay Deposit
                        </label>

                        <label className="flex cursor-pointer items-center gap-2 text-sm text-navy">
                            <input
                                type="radio"
                                name="booking-payment-option"
                                checked={paymentOption === "pay-at-clinic"}
                                onChange={() => onChangePaymentOption("pay-at-clinic")}
                                className="accent-teal"
                            />
                            Pay at Clinic
                        </label>
                    </div>
                )}

                <div className="rounded-lg bg-ice p-3 text-xs leading-5 text-navy-muted">
                    {paymentOption === "pay-at-clinic"
                        ? "Pay at Clinic confirms your booking request with payment settled at reception."
                        : "Pay Deposit creates a temporary slot lock; online payment gateway integration is pending."}
                </div>
            </div>
        </aside>
    );
}
