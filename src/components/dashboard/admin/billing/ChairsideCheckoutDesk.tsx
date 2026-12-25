"use client";

import React, { useState } from "react";
import { Check, CreditCard, FileText, Loader2, X } from "lucide-react";
import {
  getAdminAppointmentInvoice,
  settleAdminAppointment,
  type AdminBillingAppointment,
  type AdminInvoiceDetail,
} from "@/services/adminBilling";
import { InvoiceDetailModal } from "./InvoiceDetailModal";

interface ChairsideCheckoutDeskProps {
  appointments: AdminBillingAppointment[];
  loading: boolean;
  onSettled: () => Promise<void>;
}

const PAYMENT_METHODS = [
  { value: "Cash", label: "Cash" },
  { value: "CardPOS", label: "Physical Card POS" },
  { value: "MFS_QR", label: "bKash / Nagad QR" },
  { value: "OnlineLink", label: "Online Payment Link" },
] as const;

export function ChairsideCheckoutDesk({
  appointments,
  loading,
  onSettled,
}: ChairsideCheckoutDeskProps) {
  const [activeAppt, setActiveAppt] = useState<AdminBillingAppointment | null>(null);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [invoiceDetail, setInvoiceDetail] = useState<AdminInvoiceDetail | null>(null);
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  const [invoiceError, setInvoiceError] = useState<string | null>(null);

  const openInvoice = async (appointmentId: string) => {
    setInvoiceModalOpen(true);
    setInvoiceLoading(true);
    setInvoiceError(null);
    try {
      const data = await getAdminAppointmentInvoice(appointmentId);
      setInvoiceDetail(data);
    } catch (err) {
      setInvoiceError(
        err instanceof Error ? err.message : "Failed to load invoice.",
      );
    } finally {
      setInvoiceLoading(false);
    }
  };
  const [paymentMethod, setPaymentMethod] = useState<
    "Cash" | "CardPOS" | "MFS_QR" | "OnlineLink"
  >("Cash");
  const [amountPaid, setAmountPaid] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const openCheckout = (appt: AdminBillingAppointment) => {
    setActiveAppt(appt);
    setAmountPaid(String(appt.dueAmount > 0 ? appt.dueAmount : appt.totalAmount));
    setPaymentMethod("Cash");
    setFeedback(null);
  };

  const handleSettle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAppt) return;
    const amt = Number(amountPaid);
    if (!Number.isFinite(amt) || amt <= 0) {
      setFeedback({ type: "error", text: "Enter a valid payment amount." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      await settleAdminAppointment(activeAppt.id, {
        paymentMethod,
        amountPaid: amt,
      });
      setActiveAppt(null);
      await onSettled();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to record payment.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-[#0F2942]">
          Chairside Checkout &amp; Invoice Desk
        </h2>
        <p className="text-xs text-slate-500">
          Collect remaining balances after deducting prepaid deposits. Updates sync directly to Patient Billing.
        </p>
      </div>

      <div className="mt-4 overflow-x-auto">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : appointments.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No appointments found for billing.
          </p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-3">Patient &amp; Date</th>
                <th className="py-2.5 px-3">Procedures</th>
                <th className="py-2.5 px-3 text-right">Total</th>
                <th className="py-2.5 px-3 text-right">Paid</th>
                <th className="py-2.5 px-3 text-right">Due</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Checkout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appointments.map((apt) => (
                <tr key={apt.id}>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-[#0F2942]">
                      {apt.patient?.name ?? "Walk-in / Guest"}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {new Date(apt.appointmentDate).toLocaleDateString()} •{" "}
                      {apt.dentist?.name ?? "Dentist"}
                    </p>
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    {apt.appointmentServices.length > 0
                      ? apt.appointmentServices.map((s) => s.serviceName).join(", ")
                      : "Consultation"}
                  </td>
                  <td className="py-3 px-3 text-right font-medium tabular-nums">
                    ৳{apt.totalAmount.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-medium text-emerald-700 tabular-nums">
                    ৳{apt.paidAmount.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-[#0F2942] tabular-nums">
                    ৳{apt.dueAmount.toLocaleString()}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        apt.dueAmount === 0 && apt.totalAmount > 0
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {apt.dueAmount === 0 && apt.totalAmount > 0 ? "Paid" : "Pending"}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void openInvoice(apt.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F2942] hover:border-[#0D9488] hover:text-[#0D9488]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        View Invoice
                      </button>
                      {apt.dueAmount > 0 ? (
                        <button
                          type="button"
                          onClick={() => openCheckout(apt)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0F766E]"
                        >
                          <CreditCard className="h-3.5 w-3.5" />
                          Collect
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                          <Check className="h-3.5 w-3.5" />
                          Settled
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Checkout Modal */}
      {activeAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleSettle}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0F2942]">
                Collect Chairside Payment
              </h3>
              <button
                type="button"
                onClick={() => setActiveAppt(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-semibold text-[#0F2942]">
                  {activeAppt.patient?.name ?? "Patient"}
                </p>
                <p className="mt-1 text-slate-600">
                  Total: ৳{activeAppt.totalAmount.toLocaleString()} • Paid: ৳
                  {activeAppt.paidAmount.toLocaleString()} •{" "}
                  <span className="font-bold text-[#0D9488]">
                    Due: ৳{activeAppt.dueAmount.toLocaleString()}
                  </span>
                </p>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value as "Cash" | "CardPOS" | "MFS_QR" | "OnlineLink",
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#0D9488] focus:outline-none"
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Amount Collected (BDT)
                </label>
                <input
                  type="number"
                  min={1}
                  step="0.01"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs tabular-nums focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              {feedback && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {feedback.text}
                </p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveAppt(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Record Payment
              </button>
            </div>
          </form>
        </div>
      )}

      {invoiceModalOpen && (
        <InvoiceDetailModal
          invoice={invoiceDetail}
          loading={invoiceLoading}
          error={invoiceError}
          onClose={() => {
            setInvoiceModalOpen(false);
            setInvoiceDetail(null);
          }}
        />
      )}
    </div>
  );
}
