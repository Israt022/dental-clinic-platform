
import { CalendarDays, Clock, MapPin, UserRound } from "lucide-react";
import { StatusBadge, OutlineButton } from "./PatientUI";

interface Appointment {
    id: string;
    doctor: string;
    specialty?: string;
    procedure: string;
    date: string;
    time: string;
    duration?: string;
    status: string;
}

export default function AppointmentCard({
    appointment,
}: {
    appointment: Appointment;
}) {
    return (
        <div className="rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-semibold text-slate-400">
                        {appointment.id}
                    </p>

                    <h3 className="mt-1 font-bold text-[#0F2942]">
                        {appointment.procedure}
                    </h3>

                    {appointment.specialty && (
                        <p className="mt-1 text-sm text-slate-500">
                            {appointment.specialty}
                        </p>
                    )}
                </div>

                <StatusBadge status={appointment.status} />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <CalendarDays size={16} className="text-teal-600" />
                    {appointment.date}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={16} className="text-teal-600" />
                    {appointment.time}
                    {appointment.duration && ` · ${appointment.duration}`}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <UserRound size={16} className="text-teal-600" />
                    {appointment.doctor}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin size={16} className="text-teal-600" />
                    Serene Dental Care
                </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {appointment.status !== "Completed" &&
                    appointment.status !== "Cancelled" && (
                        <>
                            <OutlineButton>Reschedule</OutlineButton>

                            <button
                                type="button"
                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                Cancel
                            </button>
                        </>
                    )}

                {appointment.status === "Completed" && (
                    <OutlineButton>View Visit Summary</OutlineButton>
                )}
            </div>
        </div>
    );
}
