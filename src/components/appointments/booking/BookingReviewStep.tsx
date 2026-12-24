
"use client";

import {
    AlertCircle,
    CheckCircle2,
    CreditCard,
    UserRound,
} from "lucide-react";

interface BookingReviewStepProps {
    patientName: string;
    patientPhone: string;
    patientEmail: string;
    chiefComplaint: string;
    painScale: number;
    hasMedicalAlert: boolean;
    paymentOption: "deposit" | "pay-at-clinic";
}

export function BookingReviewStep({
    patientName,
    patientPhone,
    patientEmail,
    chiefComplaint,
    painScale,
    hasMedicalAlert,
    paymentOption,
}: BookingReviewStepProps) {
    return (
        <section className="space-y-5 rounded-card border border-border-clinical bg-canvas p-5">
            <div>
                <div className="mb-2 flex items-center gap-2 text-teal">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                        Step 04
                    </span>
                </div>

                <h2 className="text-xl font-bold text-navy">
                    Review &amp; Confirm
                </h2>

                <p className="mt-1 text-sm text-navy-muted">
                    Review your patient information and payment preference before
                    proceeding.
                </p>
            </div>

            <div className="rounded-lg border border-border-clinical p-4">
                <div className="mb-4 flex items-center gap-2">
                    <UserRound className="h-5 w-5 text-teal" />
                    <h3 className="font-bold text-navy">Patient Information</h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <span className="text-xs text-navy-muted">Patient Name</span>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {patientName || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <span className="text-xs text-navy-muted">Phone Number</span>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {patientPhone || "Not provided"}
                        </p>
                    </div>

                    <div className="sm:col-span-2">
                        <span className="text-xs text-navy-muted">Email Address</span>
                        <p className="mt-1 break-all text-sm font-semibold text-navy">
                            {patientEmail || "Not provided"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="rounded-lg border border-border-clinical p-4">
                <h3 className="mb-3 font-bold text-navy">
                    Symptoms &amp; Medical Information
                </h3>

                <div className="space-y-3">
                    <div>
                        <span className="text-xs text-navy-muted">Chief Complaint</span>
                        <p className="mt-1 text-sm font-medium text-navy">
                            {chiefComplaint || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <span className="text-xs text-navy-muted">Pain Scale</span>
                        <p className="mt-1 text-sm font-semibold text-navy">
                            {painScale}/10
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <AlertCircle
                            className={`h-4 w-4 ${hasMedicalAlert ? "text-rose-600" : "text-emerald-600"
                                }`}
                        />
                        <span className="text-sm font-medium text-navy">
                            {hasMedicalAlert
                                ? "Medical alert reported"
                                : "No medical alert reported"}
                        </span>
                    </div>
                </div>
            </div>

            <div className="rounded-lg border border-border-clinical p-4">
                <div className="mb-3 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-teal" />
                    <h3 className="font-bold text-navy">Payment Preference</h3>
                </div>

                <p className="text-sm font-semibold text-navy">
                    {paymentOption === "deposit"
                        ? "Pay Deposit"
                        : "Pay at Clinic"}
                </p>

                <p className="mt-1 text-xs text-navy-muted">
                    {paymentOption === "deposit"
                        ? "Online deposit checkout (SSLCommerz) will be enabled in the payment phase."
                        : "Payment will be collected at the clinic reception desk."}
                </p>
            </div>

            <p className="rounded-lg bg-ice p-3 text-xs leading-5 text-navy-muted">
                {paymentOption === "pay-at-clinic"
                    ? "Clicking Confirm Booking will reserve your selected dentist and chair slot with Pay at Clinic."
                    : "Pay Deposit reserves a temporary slot lock; online gateway verification is pending SSLCommerz integration."}
            </p>
        </section>
    );
}
