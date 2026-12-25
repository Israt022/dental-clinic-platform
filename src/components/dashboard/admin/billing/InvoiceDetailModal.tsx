"use client";

import React from "react";
import { Download, FileText, Loader2, Receipt, X } from "lucide-react";
import type { AdminInvoiceDetail } from "@/services/adminBilling";

interface InvoiceDetailModalProps {
  invoice: AdminInvoiceDetail | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
}

export function printHtmlDocument(title: string, bodyHtml: string) {
  const win = window.open("", "_blank", "width=820,height=900");
  if (!win) return;
  win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f2942; padding: 32px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px; }
    .title { font-size: 22px; font-weight: 700; margin: 0; }
    .muted { color: #64748b; font-size: 12px; }
    table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 8px 6px; text-align: left; }
    th { font-size: 11px; text-transform: uppercase; color: #64748b; }
    .right { text-align: right; }
    .totals { margin-top: 16px; max-width: 320px; margin-left: auto; font-size: 13px; }
    .totals-row { display: flex; justify-content: space-between; padding: 4px 0; }
    .totals-row.bold { font-weight: 700; font-size: 15px; border-top: 2px solid #0f2942; padding-top: 8px; margin-top: 6px; }
    @media print { body { padding: 12px; } }
  </style>
</head>
<body>${bodyHtml}</body>
</html>`);
  win.document.close();
  win.focus();
  win.print();
}

export function downloadInvoicePdf(inv: AdminInvoiceDetail) {
  const rows =
    inv.lineItems.length > 0
      ? inv.lineItems
          .map(
            (item) => `
      <tr>
        <td>${item.serviceName}</td>
        <td class="right">${item.quantity}</td>
        <td class="right">BDT ${item.unitPrice.toLocaleString()}</td>
        <td class="right">BDT ${(item.unitPrice * item.quantity).toLocaleString()}</td>
      </tr>`,
          )
          .join("")
      : `<tr><td>Dental Consultation</td><td class="right">1</td><td class="right">BDT ${inv.totalAmount.toLocaleString()}</td><td class="right">BDT ${inv.totalAmount.toLocaleString()}</td></tr>`;

  const html = `
    <div class="header">
      <div>
        <h1 class="title">Clinical Invoice</h1>
        <p class="muted">${inv.branch?.name ?? "Dental Clinic"} ${inv.branch?.address ? `• ${inv.branch.address}` : ""}</p>
        ${inv.branch?.phone ? `<p class="muted">Tel: ${inv.branch.phone}</p>` : ""}
      </div>
      <div class="right">
        <p style="font-weight:700;margin:0;">${inv.invoiceNumber}</p>
        <p class="muted">Date: ${new Date(inv.appointmentDate).toLocaleDateString()}</p>
        <p class="muted">Status: ${inv.paymentStatus}</p>
      </div>
    </div>
    <p style="font-size:13px;"><strong>Patient:</strong> ${inv.patient?.name ?? "Walk-in / Guest"} ${inv.patient?.phone ? `(${inv.patient.phone})` : ""}<br/>
    <strong>Dentist:</strong> ${inv.dentist?.name ?? "Assigned Dentist"}</p>
    <table>
      <thead><tr><th>Procedure / Service</th><th class="right">Qty</th><th class="right">Unit Price</th><th class="right">Subtotal</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="totals">
      <div class="totals-row"><span>Total Charges</span><span>BDT ${inv.totalAmount.toLocaleString()}</span></div>
      <div class="totals-row"><span>Advance / Deposit</span><span>BDT ${inv.depositAmount.toLocaleString()}</span></div>
      <div class="totals-row"><span>Total Paid</span><span>BDT ${inv.paidAmount.toLocaleString()}</span></div>
      <div class="totals-row bold"><span>Outstanding Balance</span><span>BDT ${inv.dueAmount.toLocaleString()}</span></div>
    </div>
  `;
  printHtmlDocument(`Invoice-${inv.invoiceNumber}`, html);
}

export function downloadReceiptPdf(
  inv: AdminInvoiceDetail,
  tx: AdminInvoiceDetail["transactions"][number],
) {
  const html = `
    <div class="header">
      <div>
        <h1 class="title">Payment Receipt</h1>
        <p class="muted">${inv.branch?.name ?? "Dental Clinic"} ${inv.branch?.address ? `• ${inv.branch.address}` : ""}</p>
      </div>
      <div class="right">
        <p style="font-weight:700;margin:0;">${tx.tranId}</p>
        <p class="muted">Invoice: ${inv.invoiceNumber}</p>
        <p class="muted">Paid: ${new Date(tx.verifiedAt ?? tx.createdAt).toLocaleString()}</p>
      </div>
    </div>
    <table>
      <tbody>
        <tr><td><strong>Patient</strong></td><td class="right">${inv.patient?.name ?? "Walk-in / Guest"}</td></tr>
        <tr><td><strong>Payment Method</strong></td><td class="right">${tx.gateway}</td></tr>
        <tr><td><strong>Transaction Reference</strong></td><td class="right">${tx.tranId}</td></tr>
        <tr><td><strong>Amount Paid</strong></td><td class="right"><strong>${tx.currency} ${tx.amount.toLocaleString()}</strong></td></tr>
        <tr><td><strong>Remaining Invoice Balance</strong></td><td class="right">BDT ${inv.dueAmount.toLocaleString()}</td></tr>
      </tbody>
    </table>
  `;
  printHtmlDocument(`Receipt-${tx.tranId}`, html);
}

export function downloadInsuranceClaimPdf(inv: AdminInvoiceDetail) {
  const rows =
    inv.lineItems.length > 0
      ? inv.lineItems
          .map(
            (item) => `
      <tr>
        <td>${item.serviceName}</td>
        <td>N/A</td>
        <td>N/A</td>
        <td class="right">${item.quantity}</td>
        <td class="right">BDT ${(item.unitPrice * item.quantity).toLocaleString()}</td>
      </tr>`,
          )
          .join("")
      : `<tr><td>Dental Consultation</td><td>N/A</td><td>N/A</td><td class="right">1</td><td class="right">BDT ${inv.totalAmount.toLocaleString()}</td></tr>`;

  const html = `
    <div class="header">
      <div>
        <h1 class="title">Standardized Insurance Claim Summary</h1>
        <p class="muted">${inv.branch?.name ?? "Dental Clinic"} ${inv.branch?.address ? `• ${inv.branch.address}` : ""}</p>
        <p class="muted">Clinic Tax ID: N/A (Not recorded)</p>
      </div>
      <div class="right">
        <p style="font-weight:700;margin:0;">Claim Ref: ${inv.invoiceNumber}</p>
        <p class="muted">Service Date: ${new Date(inv.appointmentDate).toLocaleDateString()}</p>
      </div>
    </div>
    <p style="font-size:13px;"><strong>Patient:</strong> ${inv.patient?.name ?? "Walk-in / Guest"} ${inv.patient?.phone ? `(${inv.patient.phone})` : ""}<br/>
    <strong>Treating Dentist:</strong> ${inv.dentist?.name ?? "Assigned Dentist"}</p>
    <table>
      <thead><tr><th>Procedure</th><th>CDT Code</th><th>Tooth #</th><th class="right">Qty</th><th class="right">Charge</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="totals">
      <div class="totals-row"><span>Total Claimable Charges</span><span>BDT ${inv.totalAmount.toLocaleString()}</span></div>
      <div class="totals-row"><span>Amount Paid by Patient</span><span>BDT ${inv.paidAmount.toLocaleString()}</span></div>
      <div class="totals-row bold"><span>Outstanding Balance</span><span>BDT ${inv.dueAmount.toLocaleString()}</span></div>
    </div>
  `;
  printHtmlDocument(`Insurance-Claim-${inv.invoiceNumber}`, html);
}

export function InvoiceDetailModal({
  invoice,
  loading,
  error,
  onClose,
}: InvoiceDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#0D9488]" />
            <h3 className="text-base font-bold text-[#0F2942]">
              {invoice ? `Invoice ${invoice.invoiceNumber}` : "Invoice Details"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-500">
            <Loader2 className="h-6 w-6 animate-spin text-[#0D9488]" />
            <p className="mt-2 text-xs">Loading invoice...</p>
          </div>
        ) : error || !invoice ? (
          <p className="mt-4 rounded-xl bg-rose-50 p-4 text-xs font-medium text-rose-700">
            {error ?? "Unable to load invoice details."}
          </p>
        ) : (
          <div className="mt-4 space-y-5 text-xs">
            <div className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-400">
                  Patient &amp; Visit
                </p>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {invoice.patient?.name ?? "Walk-in / Guest"}
                </p>
                <p className="text-slate-600">
                  {invoice.patient?.phone || invoice.patient?.email || "No contact"}
                </p>
                <p className="mt-1 text-slate-500">
                  Dentist: {invoice.dentist?.name ?? "Assigned Dentist"}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-[11px] font-semibold uppercase text-slate-400">
                  Clinic Branch
                </p>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {invoice.branch?.name ?? "Main Clinic"}
                </p>
                {invoice.branch?.address && (
                  <p className="text-slate-600">{invoice.branch.address}</p>
                )}
                <p className="mt-1 text-slate-500">
                  Date: {new Date(invoice.appointmentDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Line Items */}
            <div>
              <h4 className="mb-2 font-bold text-[#0F2942]">
                Completed Procedures &amp; Charges
              </h4>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                    <th className="py-2">Procedure</th>
                    <th className="py-2 text-right">Qty</th>
                    <th className="py-2 text-right">Unit Price</th>
                    <th className="py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoice.lineItems.length > 0 ? (
                    invoice.lineItems.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2 font-medium text-slate-800">
                          {item.serviceName}
                        </td>
                        <td className="py-2 text-right tabular-nums">{item.quantity}</td>
                        <td className="py-2 text-right tabular-nums">
                          ৳{item.unitPrice.toLocaleString()}
                        </td>
                        <td className="py-2 text-right font-semibold tabular-nums">
                          ৳{(item.unitPrice * item.quantity).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-2 font-medium text-slate-800">
                        Dental Consultation
                      </td>
                      <td className="py-2 text-right">1</td>
                      <td className="py-2 text-right tabular-nums">
                        ৳{invoice.totalAmount.toLocaleString()}
                      </td>
                      <td className="py-2 text-right font-semibold tabular-nums">
                        ৳{invoice.totalAmount.toLocaleString()}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="ml-auto max-w-xs space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Charges</span>
                <span className="font-semibold tabular-nums">
                  ৳{invoice.totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Advance / Deposit</span>
                <span className="font-semibold tabular-nums">
                  ৳{invoice.depositAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Paid</span>
                <span className="font-semibold text-emerald-700 tabular-nums">
                  ৳{invoice.paidAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5 text-sm font-bold text-[#0F2942]">
                <span>Outstanding Balance</span>
                <span className="tabular-nums">
                  ৳{invoice.dueAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Payment Transactions & Receipts */}
            <div>
              <h4 className="mb-2 font-bold text-[#0F2942]">
                Payment History &amp; Receipts
              </h4>
              {invoice.transactions.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-slate-500">
                  No payments recorded yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {invoice.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2"
                    >
                      <div>
                        <p className="font-semibold text-[#0F2942]">
                          {tx.gateway} • {tx.tranId}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {new Date(tx.verifiedAt ?? tx.createdAt).toLocaleString()} •{" "}
                          {tx.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-700 tabular-nums">
                          ৳{tx.amount.toLocaleString()}
                        </span>
                        {tx.status === "Paid" && (
                          <button
                            type="button"
                            onClick={() => downloadReceiptPdf(invoice, tx)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                          >
                            <Receipt className="h-3 w-3" />
                            Receipt PDF
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => downloadInsuranceClaimPdf(invoice)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-[#0F2942] hover:bg-slate-50"
              >
                <FileText className="h-3.5 w-3.5" />
                Insurance Claim PDF
              </button>
              <button
                type="button"
                onClick={() => downloadInvoicePdf(invoice)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2 font-semibold text-white hover:bg-[#1E3A5F]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Invoice PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
