"use client";

import React from "react";
import { Download, FileText } from "lucide-react";
import type { AdminDailyReconciliation } from "@/services/adminBilling";
import { printHtmlDocument } from "./InvoiceDetailModal";

interface DailyReconciliationPanelProps {
  data: AdminDailyReconciliation | null;
  date: string;
  onDateChange: (date: string) => void;
  loading: boolean;
}

export function DailyReconciliationPanel({
  data,
  date,
  onDateChange,
  loading,
}: DailyReconciliationPanelProps) {
  const handleExportCsv = () => {
    if (!data || data.transactions.length === 0) return;
    const header = "TransactionID,Gateway,Amount,Currency,Patient,AppointmentID,CreatedAt\n";
    const rows = data.transactions
      .map(
        (tx) =>
          `"${tx.tranId}","${tx.gateway}",${tx.amount},"${tx.currency}","${tx.patientName}","${tx.appointmentId}","${tx.createdAt}"`,
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clinic-reconciliation-${data.date}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = () => {
    if (!data) return;
    const gatewayRows = Object.entries(data.byGateway)
      .map(
        ([gw, amt]) =>
          `<tr><td>${gw}</td><td class="right">BDT ${amt.toLocaleString()}</td></tr>`,
      )
      .join("");
    const txRows = data.transactions
      .map(
        (tx) =>
          `<tr><td>${tx.tranId}</td><td>${tx.gateway}</td><td>${tx.patientName}</td><td class="right">${tx.currency} ${tx.amount.toLocaleString()}</td></tr>`,
      )
      .join("");

    const html = `
      <div class="header">
        <div>
          <h1 class="title">Daily Reconciliation Report</h1>
          <p class="muted">Date: ${data.date}</p>
        </div>
        <div class="right">
          <p style="font-weight:700;margin:0;">Total: BDT ${data.totalCollected.toLocaleString()}</p>
          <p class="muted">${data.transactionCount} Verified Transactions</p>
        </div>
      </div>
      <h3>Collection by Payment Method</h3>
      <table>
        <thead><tr><th>Payment Method</th><th class="right">Total Collected</th></tr></thead>
        <tbody>${gatewayRows || `<tr><td colspan="2">No transactions recorded</td></tr>`}</tbody>
      </table>
      <h3>Itemized Transactions</h3>
      <table>
        <thead><tr><th>Transaction ID</th><th>Method</th><th>Patient</th><th class="right">Amount</th></tr></thead>
        <tbody>${txRows || `<tr><td colspan="4">No transactions recorded</td></tr>`}</tbody>
      </table>
    `;
    printHtmlDocument(`Daily-Reconciliation-${data.date}`, html);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">
            Daily Cash &amp; Gateway Reconciliation
          </h2>
          <p className="text-xs text-slate-500">
            End-of-day collection breakdown by payment rail with CSV export.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          />
          <button
            type="button"
            disabled={!data}
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:bg-slate-50 disabled:opacity-50"
          >
            <FileText className="h-3.5 w-3.5" />
            Export PDF
          </button>
          <button
            type="button"
            disabled={!data || data.transactions.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:bg-slate-50 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {loading ? (
        <div className="mt-4 h-24 animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-[#F0FDFA] p-3.5">
            <p className="text-[11px] font-semibold uppercase text-slate-500">
              Total Collected
            </p>
            <p className="mt-1 text-xl font-bold text-[#0F2942] tabular-nums">
              ৳{(data?.totalCollected ?? 0).toLocaleString()}
            </p>
          </div>
          {Object.entries(data?.byGateway ?? {}).map(([gateway, amt]) => (
            <div
              key={gateway}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
            >
              <p className="text-[11px] font-semibold uppercase text-slate-500">
                {gateway}
              </p>
              <p className="mt-1 text-xl font-bold text-[#0F2942] tabular-nums">
                ৳{amt.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
