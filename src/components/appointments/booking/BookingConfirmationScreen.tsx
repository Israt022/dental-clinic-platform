"use client";

import Link from "next/link";
import {
    CalendarCheck2,
    CalendarPlus,
    CheckCircle2,
    Clock,
    CreditCard,
    MapPin,
    Search,
    Stethoscope,
    UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import type { PatientBookingResult } from "@/services/appointments";

interface BookingConfirmationScreenProps {
    result: PatientBookingResult;
    bookingMode: "patient" | "guest";
    totalDurationMins: number;
    bufferMins: number;
    onBookAnother: () => void;
}

interface SnapshotService {
    id?: string;
    serviceName?: string;
    durationMins?: number;
    bufferMins?: number;
    unitPrice?: number | string;
}

function formatClinicDate(isoDate: string) {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;

    return date.toLocaleDateString("en-BD", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Dhaka",
    });
}

function formatClinicTime(isoDate: string) {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-BD", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    });
}

function toIcsUtc(date: Date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function BookingConfirmationScreen({
    result,
    bookingMode,
    totalDurationMins,
    bufferMins,
    onBookAnother,
}: BookingConfirmationScreenProps) {
    const { appointment, payment } = result;
    const services = (appointment.appointmentServices ?? []) as SnapshotService[];
    const serviceNames =
        services
            .map((item) => item.serviceName)
            .filter((name): name is string => Boolean(name))
            .join(", ") || "Dental Consultation";

    const totalMinutes = Math.max(15, totalDurationMins + bufferMins);

    function handleDownloadIcs() {
        const start = new Date(appointment.appointmentDate);
        if (Number.isNaN(start.getTime())) return;

        const end = new Date(start.getTime() + totalMinutes * 60_000);

        const icsContent = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//Serene Dental Care//Appointment Booking//EN",
            "BEGIN:VEVENT",
            `UID:${appointment.id}@serenedental.clinic`,
            `DTSTAMP:${toIcsUtc(new Date())}`,
            `DTSTART:${toIcsUtc(start)}`,
            `DTEND:${toIcsUtc(end)}`,
            `SUMMARY:${serviceNames}`,
            `LOCATION:${appointment.branch.name}`,
            `DESCRIPTION:Appointment ID: ${appointment.id}\\nDentist: ${appointment.dentist.name}\\nPayment: ${payment.required ? "Deposit Pending" : "Pay at Clinic"}`,
            "END:VEVENT",
            "END:VCALENDAR",
        ].join("\r\n");

        const blob = new Blob([icsContent], {
            type: "text/calendar;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `appointment-${appointment.id.slice(0, 8)}.ics`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-2xl rounded-card border border-teal/30 bg-canvas p-6 shadow-sm sm:p-8"
        >
            <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-emerald ring-1 ring-emerald/25">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-bold text-teal">
                        {appointment.status}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-navy">
                        Appointment Confirmed
                    </h2>
                    <p className="mt-1 text-sm text-navy-muted">
                        {payment.message}
                    </p>
                </div>
            </div>

            <div className="mt-5 rounded-lg border border-border-clinical bg-ice p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-muted">
                    Appointment Reference ID
                </p>
                <p className="mt-1 break-all font-mono text-sm font-bold text-navy">
                    {appointment.id}
                </p>
                {bookingMode === "guest" && (
                    <p className="mt-1 text-xs text-navy-muted">
                        Save this Appointment ID and your booking phone number
                        to check your appointment anytime.
                    </p>
                )}
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-border-clinical pt-5 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5 sm:col-span-2">
                    <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">
                            Treatment(s)
                        </dt>
                        <dd className="font-semibold text-navy">
                            {serviceNames}
                        </dd>
                    </div>
                </div>

                <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">Branch</dt>
                        <dd className="font-semibold text-navy">
                            {appointment.branch.name}
                            {appointment.chair
                                ? ` · ${appointment.chair.name}`
                                : ""}
                        </dd>
                    </div>
                </div>

                <div className="flex items-start gap-2.5">
                    <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">Dentist</dt>
                        <dd className="font-semibold text-navy">
                            {appointment.dentist.name}
                        </dd>
                    </div>
                </div>

                <div className="flex items-start gap-2.5">
                    <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">
                            Appointment Date
                        </dt>
                        <dd className="font-semibold text-navy">
                            {formatClinicDate(appointment.appointmentDate)}
                        </dd>
                    </div>
                </div>

                <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">
                            Appointment Time
                        </dt>
                        <dd className="font-semibold text-navy tabular-nums">
                            {formatClinicTime(appointment.appointmentDate)}
                        </dd>
                    </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <div>
                        <dt className="text-xs text-navy-muted">
                            Payment Method &amp; Status
                        </dt>
                        <dd className="font-semibold text-navy">
                            {payment.required
                                ? "Pay Deposit (SSLCommerz)"
                                : "Pay at Clinic"}{" "}
                            ·{" "}
                            <span
                                className={
                                    payment.status === "Paid"
                                        ? "text-emerald-700"
                                        : "text-amber-700"
                                }
                            >
                                {payment.status === "Pending"
                                    ? "Pending / Unpaid"
                                    : payment.status}
                            </span>
                        </dd>
                    </div>
                </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-border-clinical pt-5">
                <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
                >
                    <CalendarPlus className="h-4 w-4" strokeWidth={1.5} />
                    <span>Download .ics Calendar</span>
                </button>

                {bookingMode === "patient" ? (
                    <Link
                        href="/patient/appointments"
                        className="inline-flex min-h-touch items-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-semibold text-navy hover:border-teal hover:text-teal"
                    >
                        <span>View My Appointments</span>
                    </Link>
                ) : (
                    <Link
                        href="/booking-lookup"
                        className="inline-flex min-h-touch items-center gap-2 rounded-lg border border-border-clinical bg-ice px-4 text-sm font-semibold text-navy hover:border-teal hover:text-teal"
                    >
                        <Search className="h-4 w-4" strokeWidth={1.5} />
                        <span>Lookup Appointment</span>
                    </Link>
                )}

                <button
                    type="button"
                    onClick={onBookAnother}
                    className="inline-flex min-h-touch items-center px-3 text-sm font-semibold text-teal hover:text-teal-hover"
                >
                    Book Another Visit →
                </button>
            </div>
        </motion.div>
    );
}
