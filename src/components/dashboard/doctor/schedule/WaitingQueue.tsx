import { Clock, UserRound } from "lucide-react";
import type { AppointmentRowData } from "./AppointmentRow";

interface WaitingQueueProps {
    appointments: AppointmentRowData[];
}

export default function WaitingQueue({
    appointments,
}: WaitingQueueProps) {
    return (
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-[#0F2942]">
                        Waiting Queue
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Patients checked in and waiting for consultation.
                    </p>
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                    {appointments.length} Waiting
                </span>
            </div>

            {appointments.length === 0 ? (
                <p className="rounded-xl bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
                    No patients are waiting right now.
                </p>
            ) : (
                <div className="space-y-3">
                    {appointments.map((appointment, index) => (
                        <div
                            key={appointment.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3"
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                                    <UserRound size={18} />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-[#0F2942]">
                                        {appointment.patient.name || "Guest Patient"}
                                    </p>
                                    <p className="mt-1 truncate text-xs text-gray-500">
                                        {appointment.procedure}
                                    </p>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2 text-xs text-gray-500">
                                <Clock size={13} />
                                Queue #{index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}