"use client";

import { CreditCard, Download, Printer, ShieldCheck, X } from "lucide-react";
import type { PatientInvoice } from "@/services/patientBilling";

interface InvoiceDetailModalProps {
    invoice: PatientInvoice | null;
    onClose: () => void;
    onPayOnline: (invoice: PatientInvoice) => void;
    payingId: string | null;
}

function formatMoney(amount: number) {
    return `৳${amount.toLocaleString("en-BD", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Dhaka",
    });
}

export default function InvoiceDetailModal({
    invoice,
    onClose,
    onPayOnline,
    payingId,
}: InvoiceDetailModalProps) {
    if (!invoice) return null;

    const handleDownloadPdfReceipt = () => {
        const printWindow = window.open("", "_blank", "width=800,height=900");
        if (!printWindow) {
            window.print();
            return;
        }

        const lineItemsRows =
            invoice.lineItems.length > 0
                ? invoice.lineItems
                      .map(
                          (item) => `
                <tr>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${item.serviceName}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">${item.quantity}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatMoney(item.unitPrice)}</td>
                </tr>`
                      )
                      .join("")
                : `<tr>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${invoice.treatment}</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">1</td>
                    <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatMoney(invoice.totalAmount)}</td>
                </tr>`;

        const txRows = invoice.transactions
            .map(
                (tx) => `
            <tr>
                <td style="padding:6px;border-bottom:1px solid #e2e8f0;font-family:monospace;">${tx.tranId}</td>
                <td style="padding:6px;border-bottom:1px solid #e2e8f0;">${tx.gateway}${tx.cardType ? ` (${tx.cardType})` : ""}</td>
                <td style="padding:6px;border-bottom:1px solid #e2e8f0;">${tx.status}</td>
                <td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatMoney(tx.amount)}</td>
            </tr>`
            )
            .join("");

        printWindow.document.write(`
            <!doctype html>
            <html>
            <head>
                <title>${invoice.invoiceNumber} - Serene Dental Care</title>
                <style>
                    body { font-family: Arial, sans-serif; color: #0f2942; padding: 32px; }
                    h1 { margin: 0; font-size: 22px; }
                    .meta { margin-top: 16px; font-size: 13px; color: #334155; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
                    th { text-align: left; background: #f4f8fa; padding: 8px; border-bottom: 1px solid #cbd5e1; }
                    .totals { margin-top: 20px; text-align: right; font-size: 14px; }
                </style>
            </head>
            <body>
                <h1>Serene Dental Care — Clinical Invoice & Receipt</h1>
                <div class="meta">
                    <p><strong>Invoice Number:</strong> ${invoice.invoiceNumber}</p>
                    <p><strong>Date:</strong> ${formatDate(invoice.date)}</p>
                    <p><strong>Branch:</strong> ${invoice.branchName}</p>
                    <p><strong>Dentist:</strong> ${invoice.dentistName}</p>
                    <p><strong>Payment Method:</strong> ${invoice.paymentOption === "Deposit" ? "Online Deposit (SSLCommerz)" : "Pay at Clinic"}</p>
                    <p><strong>Status:</strong> ${invoice.paymentStatus}</p>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Procedure / Service</th>
                            <th style="text-align:center;">Qty</th>
                            <th style="text-align:right;">Amount</th>
                        </tr>
                    </thead>
                    <tbody>${lineItemsRows}</tbody>
                </table>
                ${
                    txRows
                        ? `<h3 style="margin-top:24px;font-size:14px;">Payment Transactions</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Gateway</th>
                                <th>Status</th>
                                <th style="text-align:right;">Amount</th>
                            </tr>
                        </thead>
                        <tbody>${txRows}</tbody>
                    </table>`
                        : ""
                }
                <div class="totals">
                    <p><strong>Total:</strong> ${formatMoney(invoice.totalAmount)}</p>
                    <p><strong>Paid:</strong> ${formatMoney(invoice.paidAmount)}</p>
                    <p><strong>Balance Due:</strong> ${formatMoney(invoice.dueAmount)}</p>
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-clinical bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical pb-4">
                    <div>
                        <span className="font-mono text-xs font-bold text-teal">
                            {invoice.invoiceNumber}
                        </span>
                        <h3 className="text-lg font-bold text-navy">
                            Invoice &amp; Payment Breakdown
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close invoice modal"
                        className="rounded-lg p-1.5 text-navy-muted hover:bg-ice"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="mt-5 space-y-5 text-sm">
                    {/* Metadata */}
                    <div className="grid grid-cols-1 gap-3 rounded-xl border border-border-clinical bg-ice p-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-navy-muted">Date</p>
                            <p className="font-semibold text-navy">
                                {formatDate(invoice.date)}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-navy-muted">Status</p>
                            <p className="font-semibold text-navy">
                                {invoice.paymentStatus}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-navy-muted">Dentist</p>
                            <p className="font-semibold text-navy">
                                {invoice.dentistName}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-navy-muted">Branch</p>
                            <p className="font-semibold text-navy">
                                {invoice.branchName}
                            </p>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            Itemized Procedures
                        </h4>
                        <div className="overflow-hidden rounded-xl border border-border-clinical">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-ice text-navy-muted">
                                    <tr>
                                        <th className="px-4 py-2.5">Service</th>
                                        <th className="px-4 py-2.5 text-center">
                                            Qty
                                        </th>
                                        <th className="px-4 py-2.5 text-right">
                                            Price
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border-clinical">
                                    {invoice.lineItems.length > 0 ? (
                                        invoice.lineItems.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-4 py-3 font-medium text-navy">
                                                    {item.serviceName}
                                                </td>
                                                <td className="px-4 py-3 text-center tabular-nums">
                                                    {item.quantity}
                                                </td>
                                                <td className="px-4 py-3 text-right font-semibold tabular-nums">
                                                    {formatMoney(item.unitPrice)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td className="px-4 py-3 font-medium text-navy">
                                                {invoice.treatment}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                1
                                            </td>
                                            <td className="px-4 py-3 text-right font-semibold tabular-nums">
                                                {formatMoney(
                                                    invoice.totalAmount
                                                )}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Payment Totals */}
                    <div className="space-y-2 rounded-xl border border-border-clinical bg-ice p-4 text-xs">
                        <div className="flex justify-between">
                            <span className="text-navy-muted">Total Amount</span>
                            <span className="font-bold text-navy tabular-nums">
                                {formatMoney(invoice.totalAmount)}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-navy-muted">Amount Paid</span>
                            <span className="font-bold text-emerald-700 tabular-nums">
                                {formatMoney(invoice.paidAmount)}
                            </span>
                        </div>
                        <div className="flex justify-between border-t border-border-clinical pt-2 text-sm">
                            <span className="font-bold text-navy">
                                Balance Due
                            </span>
                            <span className="font-bold text-navy tabular-nums">
                                {formatMoney(invoice.dueAmount)}
                            </span>
                        </div>
                    </div>

                    {/* Transactions */}
                    {invoice.transactions.length > 0 && (
                        <div>
                            <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-muted">
                                <ShieldCheck className="size-3.5 text-teal" />
                                Gateway Transactions
                            </h4>
                            <div className="space-y-2">
                                {invoice.transactions.map((tx) => (
                                    <div
                                        key={tx.id}
                                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-clinical p-3 text-xs"
                                    >
                                        <div>
                                            <p className="font-mono font-bold text-navy">
                                                {tx.tranId}
                                            </p>
                                            <p className="text-navy-muted">
                                                {tx.gateway}
                                                {tx.cardType
                                                    ? ` · ${tx.cardType}`
                                                    : ""}
                                                {tx.valId
                                                    ? ` · Val ID: ${tx.valId}`
                                                    : ""}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-navy tabular-nums">
                                                {formatMoney(tx.amount)}
                                            </p>
                                            <p className="text-navy-muted">
                                                {tx.status}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Modal Actions */}
                <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-border-clinical pt-4">
                    <button
                        type="button"
                        onClick={handleDownloadPdfReceipt}
                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-border-clinical bg-ice px-4 text-xs font-semibold text-navy hover:border-teal hover:text-teal"
                    >
                        <Download className="size-4 text-teal" />
                        <Printer className="size-4 text-teal" />
                        <span>Download / Print PDF Receipt</span>
                    </button>

                    <div className="flex gap-2">
                        {invoice.canPayOnline && (
                            <button
                                type="button"
                                disabled={payingId === invoice.id}
                                onClick={() => onPayOnline(invoice)}
                                className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 text-xs font-semibold text-white hover:bg-teal-hover disabled:opacity-50"
                            >
                                <CreditCard className="size-4" />
                                <span>
                                    {payingId === invoice.id
                                        ? "Redirecting..."
                                        : `Pay Deposit (${formatMoney(invoice.depositAmount)})`}
                                </span>
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-11 rounded-xl border border-border-clinical px-4 text-xs font-semibold text-navy hover:bg-ice"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
