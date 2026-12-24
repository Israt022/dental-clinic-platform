"use client";

import { useCallback, useEffect, useState } from "react";
import {
    AlertCircle,
    CalendarClock,
    CreditCard,
    ReceiptText,
    RefreshCw,
    Wallet,
} from "lucide-react";
import InvoiceDetailModal from "@/components/dashboard/patient/InvoiceDetailModal";
import InvoiceTable from "@/components/dashboard/patient/InvoiceTable";
import {
    PageHeading,
    Panel,
    StatCard,
} from "@/components/dashboard/patient/PatientUI";
import { initSslCommerzPayment } from "@/services/appointments";
import {
    getPatientBilling,
    type PatientBillingData,
    type PatientInvoice,
} from "@/services/patientBilling";

function formatMoney(amount: number) {
    return `৳${amount.toLocaleString("en-BD", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export default function PatientBillingPage() {
    const [billing, setBilling] = useState<PatientBillingData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [payingId, setPayingId] = useState<string | null>(null);
    const [selectedInvoice, setSelectedInvoice] =
        useState<PatientInvoice | null>(null);

    const loadBilling = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const data = await getPatientBilling();
            setBilling(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load billing information."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadBilling();
    }, [loadBilling]);

    const handlePayOnline = async (invoice: PatientInvoice) => {
        try {
            setPayingId(invoice.id);
            setError("");
            const session = await initSslCommerzPayment(invoice.appointmentId);
            window.location.href = session.gatewayPageUrl;
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to start online payment."
            );
            setPayingId(null);
        }
    };

    const summary = billing?.summary ?? {
        totalPaid: 0,
        outstandingBalance: 0,
        totalInvoices: 0,
        nextDueDate: null,
    };

    const invoices = billing?.invoices ?? [];
    const firstPayable = invoices.find((inv) => inv.canPayOnline);

    return (
        <div className="space-y-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <PageHeading
                    title="Billing & Invoices"
                    description="Track your payments, outstanding balances, and downloadable clinic receipts."
                />

                <button
                    type="button"
                    onClick={() => void loadBilling()}
                    disabled={loading}
                    className="inline-flex h-11 items-center gap-2 self-start rounded-xl border border-border-clinical bg-white px-4 text-sm font-semibold text-navy transition hover:bg-ice disabled:opacity-50"
                >
                    <RefreshCw
                        className={`size-4 ${loading ? "animate-spin" : ""}`}
                    />
                    <span>Refresh</span>
                </button>
            </div>

            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {/* Financial Summary */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Paid"
                    value={loading ? "—" : formatMoney(summary.totalPaid)}
                    icon={Wallet}
                />
                <StatCard
                    title="Outstanding Balance"
                    value={
                        loading ? "—" : formatMoney(summary.outstandingBalance)
                    }
                    icon={CreditCard}
                />
                <StatCard
                    title="Total Invoices"
                    value={loading ? "—" : String(summary.totalInvoices)}
                    icon={ReceiptText}
                />
                <StatCard
                    title="Next Payment Due"
                    value={
                        loading
                            ? "—"
                            : summary.nextDueDate
                              ? new Date(
                                    summary.nextDueDate
                                ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    timeZone: "Asia/Dhaka",
                                })
                              : "None"
                    }
                    icon={CalendarClock}
                />
            </div>

            {/* Pending Online Payment Banner */}
            {!loading && firstPayable && (
                <Panel className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                                Pending Online Deposit
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-navy">
                                {firstPayable.treatment} (
                                {formatMoney(firstPayable.depositAmount)})
                            </h2>
                            <p className="mt-1 text-sm text-navy-muted">
                                Complete your SSLCommerz deposit payment to
                                confirm {firstPayable.invoiceNumber}.
                            </p>
                        </div>

                        <button
                            type="button"
                            disabled={payingId === firstPayable.id}
                            onClick={() => void handlePayOnline(firstPayable)}
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-50"
                        >
                            <CreditCard className="size-4" />
                            <span>
                                {payingId === firstPayable.id
                                    ? "Redirecting..."
                                    : "Pay Now via SSLCommerz"}
                            </span>
                        </button>
                    </div>
                </Panel>
            )}

            {/* Itemized Invoice History */}
            <Panel className="p-5 sm:p-6">
                <div className="mb-5">
                    <h2 className="text-lg font-bold text-navy">
                        Invoice History
                    </h2>
                    <p className="mt-1 text-sm text-navy-muted">
                        View itemized clinic invoices, transaction details, and
                        printable PDF receipts.
                    </p>
                </div>

                {loading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-14 animate-pulse rounded-xl bg-ice"
                            />
                        ))}
                    </div>
                ) : invoices.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border-clinical bg-ice/60 px-6 py-12 text-center">
                        <ReceiptText className="mx-auto size-9 text-navy-muted/50" />
                        <p className="mt-3 font-semibold text-navy">
                            No invoices yet
                        </p>
                        <p className="mt-1 text-sm text-navy-muted">
                            Your appointment invoices and payment receipts will
                            appear here.
                        </p>
                    </div>
                ) : (
                    <InvoiceTable
                        invoices={invoices}
                        payingId={payingId}
                        onViewDetails={(inv) => setSelectedInvoice(inv)}
                        onPayOnline={(inv) => void handlePayOnline(inv)}
                    />
                )}
            </Panel>

            <InvoiceDetailModal
                invoice={selectedInvoice}
                onClose={() => setSelectedInvoice(null)}
                onPayOnline={(inv) => void handlePayOnline(inv)}
                payingId={payingId}
            />
        </div>
    );
}
