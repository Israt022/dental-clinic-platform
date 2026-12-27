"use client";

import React, { useState } from "react";
import { Loader2, UserPlus, X } from "lucide-react";
import toast from "react-hot-toast";
import { createWalkInBooking } from "@/services/calendar";
import type {
  CalendarBranch,
  CalendarChair,
  CalendarDoctor,
} from "./calendar.types";

interface WalkInBookingDrawerProps {
  open: boolean;
  onClose: () => void;
  defaultDate: string;
  branches: CalendarBranch[];
  doctors: CalendarDoctor[];
  chairs: CalendarChair[];
  onBooked: () => Promise<void>;
}

export function WalkInBookingDrawer({
  open,
  onClose,
  defaultDate,
  branches,
  doctors,
  chairs,
  onBooked,
}: WalkInBookingDrawerProps) {
  const [bookingType, setBookingType] = useState<"WalkIn" | "Phone">("WalkIn");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [branchId, setBranchId] = useState(branches[0]?.id ?? "");
  const [dentistId, setDentistId] = useState(doctors[0]?.id ?? "");
  const [chairId, setChairId] = useState("");
  const [time, setTime] = useState("10:00");
  const [durationMins, setDurationMins] = useState(30);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const activeChairs = branchId
    ? chairs.filter((c) => c.branchId === branchId)
    : chairs;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedBranchId = branchId || branches[0]?.id || "";
    const resolvedDentistId = dentistId || doctors[0]?.id || "";
    if (!patientName.trim() || !patientPhone.trim() || !resolvedBranchId || !resolvedDentistId) {
      toast.error("Please fill in patient name, phone, branch, and dentist.");
      return;
    }

    setSubmitting(true);
    try {
      const isoDate = new Date(`${defaultDate}T${time}:00+06:00`).toISOString();
      await createWalkInBooking({
        bookingType,
        patientName: patientName.trim(),
        patientPhone: patientPhone.trim(),
        branchId: resolvedBranchId,
        dentistId: resolvedDentistId,
        chairId: chairId || undefined,
        appointmentDate: isoDate,
        durationMins,
        reason: reason.trim() || undefined,
      });
      toast.success(`${bookingType} appointment confirmed.`);
      setPatientName("");
      setPatientPhone("");
      setReason("");
      onClose();
      await onBooked();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create booking.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/45">
      <button
        type="button"
        className="absolute inset-0"
        onClick={onClose}
        aria-label="Close walk-in drawer"
      />
      <form
        onSubmit={handleSubmit}
        className="relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#0D9488]" />
              <h2 className="text-lg font-bold text-[#0F2942]">
                Quick Walk-In / Phone Booking
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              {(["WalkIn", "Phone"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBookingType(type)}
                  className={`rounded-xl border py-2 font-semibold transition ${
                    bookingType === type
                      ? "border-[#0D9488] bg-[#F0FDFA] text-[#0D9488]"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {type === "WalkIn" ? "Walk-In" : "Phone Booking"}
                </button>
              ))}
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Patient Name *
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Phone Number *
              </label>
              <input
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Time ({defaultDate})
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Duration (mins)
                </label>
                <select
                  value={durationMins}
                  onChange={(e) => setDurationMins(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
                >
                  <option value={15}>15 mins</option>
                  <option value={30}>30 mins</option>
                  <option value={45}>45 mins</option>
                  <option value={60}>60 mins</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Clinic Branch
              </label>
              <select
                value={branchId || branches[0]?.id || ""}
                onChange={(e) => {
                  setBranchId(e.target.value);
                  setChairId("");
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Assigned Dentist
              </label>
              <select
                value={dentistId || doctors[0]?.id || ""}
                onChange={(e) => setDentistId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Chair / Room (Optional)
              </label>
              <select
                value={chairId}
                onChange={(e) => setChairId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              >
                <option value="">Auto / Any open chair</option>
                {activeChairs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Chief Complaint / Reason
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Toothache, emergency checkup"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#0D9488] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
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
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
}
