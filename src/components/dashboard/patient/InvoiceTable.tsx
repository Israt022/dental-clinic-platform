import { CreditCard, Eye } from "lucide-react";
import type { PatientInvoice } from "@/services/patientBilling";

interface InvoiceTableProps {
    invoices: PatientInvoice[];
    payingId: string | null;
    onViewDetails: (invoice: PatientInvoice) => void;
    onPayOnline: (invoice: PatientInvoice) => void;
}

function formatMoney(amount: number) {
    return `৳${amount.toLocaleString("en-BD", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function getStatusClasses(status: string) {
    switch (status) {
        case "Paid":
            return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
        case "Partial":
            return "bg-sky-50 text-sky-700 ring-1 ring-sky-200";
        case "NotRequired":
            return "bg-slate-100 text-slate-600";
        default:
            return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
    }
}

export default function InvoiceTable({
    invoices,
    payingId,
    onViewDetails,
    onPayOnline,
}: InvoiceTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
                <thead>
                    <tr className="border-b border-border-clinical text-xs uppercase tracking-wide text-navy-muted">
                        <th className="px-3 py-3">Invoice</th>
                        <th className="px-3 py-3">Date</th>
                        <th className="px-3 py-3">Treatment</th>
                        <th className="px-3 py-3">Method</th>
                        <th className="px-3 py-3">Amount</th>
                        <th className="px-3 py-3">Paid</th>
                        <th className="px-3 py-3">Due</th>
                        <th className="px-3 py-3">Status</th>
                        <th className="px-3 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-clinical/60">
                    {invoices.map((invoice) => (
                        <tr
                            key={invoice.id}
                            className="transition-colors hover:bg-ice/40"
                        >
                            <td className="px-3 py-4 font-mono text-xs font-bold text-navy">
                                {invoice.invoiceNumber}
                            </td>
                            <td className="px-3 py-4 text-xs text-navy-muted tabular-nums">
                                {new Date(invoice.date).toLocaleDateString(
                                    "en-US",
                                    {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                        timeZone: "Asia/Dhaka",
                                    }
                                )}
                            </td>
                            <td className="px-3 py-4">
                                <p className="font-medium text-navy">
                                    {invoice.treatment}
                                </p>
                                <p className="text-xs text-navy-muted">
                                    {invoice.dentistName}
                                </p>
                            </td>
                            <td className="px-3 py-4 text-xs text-navy-muted">
                                {invoice.paymentOption === "Deposit"
                                    ? "Online Deposit"
                                    : "Pay at Clinic"}
                            </td>
                            <td className="px-3 py-4 font-semibold text-navy tabular-nums">
                                {formatMoney(invoice.totalAmount)}
                            </td>
                            <td className="px-3 py-4 font-semibold text-emerald-700 tabular-nums">
                                {formatMoney(invoice.paidAmount)}
                            </td>
                            <td className="px-3 py-4 font-semibold text-navy tabular-nums">
                                {formatMoney(invoice.dueAmount)}
                            </td>
                            <td className="px-3 py-4">
                                <span
                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(
                                        invoice.paymentStatus
                                    )}`}
                                >
                                    {invoice.paymentStatus}
                                </span>
                            </td>
                            <td className="px-3 py-4 text-right">
                                <div className="inline-flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onViewDetails(invoice)}
                                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-border-clinical bg-white px-3 text-xs font-semibold text-navy hover:border-teal hover:text-teal"
                                    >
                                        <Eye className="size-3.5" />
                                        <span>Details</span>
                                    </button>
                                    {invoice.canPayOnline && (
                                        <button
                                            type="button"
                                            disabled={payingId === invoice.id}
                                            onClick={() =>
                                                onPayOnline(invoice)
                                            }
                                            className="inline-flex h-9 items-center gap-1 rounded-lg bg-teal px-3 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-50"
                                        >
                                            <CreditCard className="size-3.5" />
                                            <span>
                                                {payingId === invoice.id
                                                    ? "Wait..."
                                                    : "Pay Online"}
                                            </span>
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
