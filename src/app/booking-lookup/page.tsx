
"use client";

import { useState } from "react";
import {
    Search,
    CalendarDays,
    Clock,
    UserRound,
    Phone,
    Stethoscope,
    ShieldCheck,
    ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface Appointment {
    id: string;
    guestName: string | null;
    guestEmail: string | null;
    guestPhone: string | null;
    appointmentDate: string;
    reason: string | null;
    status: string;
    dentist: {
        name: string;
    };
}

const BookingLookup = () => {
    const [appointmentId, setAppointmentId] = useState("");
    const [phone, setPhone] = useState("");
    const [appointment, setAppointment] = useState<Appointment | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLookup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setAppointment(null);
        setIsLoading(true);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/appointments/guest/lookup`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        appointmentId: appointmentId.trim(),
                        phone: phone.trim(),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Appointment not found.");
            }

            setAppointment(result.data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const formattedDate = appointment
        ? new Date(appointment.appointmentDate).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : "";

    const formattedTime = appointment
        ? new Date(appointment.appointmentDate).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
        })
        : "";

    return (
        <main className="min-h-screen bg-[#F8FAFC] px-4 py-12">
            <div className="mx-auto max-w-xl">
                <Link
                    href="/login"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#0F766E] hover:underline"
                >
                    <ArrowLeft size={16} />
                    Back to Login
                </Link>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-7 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CCFBF1] text-[#0F766E]">
                            <Search size={26} />
                        </div>

                        <h1 className="text-2xl font-bold text-[#0F2942]">
                            Find Your Appointment
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Enter your appointment ID and booking phone number
                            to check your appointment details.
                        </p>
                    </div>

                    <form onSubmit={handleLookup} className="space-y-5">
                        <div>
                            <label
                                htmlFor="appointmentId"
                                className="mb-2 block text-sm font-semibold text-[#0F2942]"
                            >
                                Appointment ID
                            </label>

                            <input
                                id="appointmentId"
                                type="text"
                                required
                                value={appointmentId}
                                onChange={(e) => setAppointmentId(e.target.value)}
                                placeholder="Enter your appointment ID"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2 block text-sm font-semibold text-[#0F2942]"
                            >
                                Booking Phone Number
                            </label>

                            <input
                                id="phone"
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+8801XXXXXXXXX"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                            />
                        </div>

                        {error && (
                            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 font-semibold text-white transition hover:bg-[#0D625C] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Search size={18} />
                            {isLoading ? "Searching..." : "Find Appointment"}
                        </button>
                    </form>

                    {appointment && (
                        <div className="mt-8 border-t border-slate-100 pt-7">
                            <div className="mb-5 flex items-center justify-between gap-3">
                                <h2 className="text-lg font-bold text-[#0F2942]">
                                    Appointment Details
                                </h2>

                                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                    {appointment.status}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <UserRound className="mt-0.5 text-[#0F766E]" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">Patient</p>
                                        <p className="font-semibold text-[#0F2942]">
                                            {appointment.guestName || "Guest"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Stethoscope className="mt-0.5 text-[#0F766E]" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">Dentist</p>
                                        <p className="font-semibold text-[#0F2942]">
                                            {appointment.dentist.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CalendarDays className="mt-0.5 text-[#0F766E]" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">Date</p>
                                        <p className="font-semibold text-[#0F2942]">
                                            {formattedDate}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Clock className="mt-0.5 text-[#0F766E]" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">Time</p>
                                        <p className="font-semibold text-[#0F2942]">
                                            {formattedTime}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Phone className="mt-0.5 text-[#0F766E]" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">Phone</p>
                                        <p className="font-semibold text-[#0F2942]">
                                            {appointment.guestPhone}
                                        </p>
                                    </div>
                                </div>

                                {appointment.reason && (
                                    <div className="rounded-xl bg-slate-50 p-4">
                                        <p className="text-xs text-slate-500">Reason</p>
                                        <p className="mt-1 text-sm font-medium text-[#0F2942]">
                                            {appointment.reason}
                                        </p>
                                    </div>
                                )}

                                <div className="rounded-xl bg-[#F0FDFA] p-4">
                                    <div className="flex items-center gap-2 text-[#0F766E]">
                                        <ShieldCheck size={18} />
                                        <p className="text-sm font-semibold">
                                            Appointment ID
                                        </p>
                                    </div>
                                    <p className="mt-2 break-all text-xs text-slate-600">
                                        {appointment.id}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default BookingLookup;
