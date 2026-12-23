
import { Clock3, Phone, UserRound } from "lucide-react";
import type { WaitingRoomPatient } from "./calendar.types";

interface Props {
    patients: WaitingRoomPatient[];
    loading: boolean;
    onStatusChange: (id: string, status: "InProgress") => void;
}

export default function WaitingRoom({
    patients,
    loading,
    onStatusChange,
}: Props) {
    if (loading) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Loading waiting room...
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-5">
                <h3 className="font-semibold text-navy">Waiting Room</h3>
                <p className="mt-1 text-sm text-slate-500">
                    Patients checked in and waiting for treatment.
                </p>
            </div>

            {patients.length === 0 ? (
                <div className="p-12 text-center text-sm text-slate-500">
                    No patients currently waiting.
                </div>
            ) : (
                <div className="divide-y divide-slate-100">
                    {patients.map((patient) => (
                        <div
                            key={patient.id}
                            className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className="rounded-full bg-teal-50 p-3 text-teal-700">
                                    <UserRound size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-navy">
                                        {patient.patientName}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {patient.serviceName} · {patient.dentistName}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {patient.chairName || "No chair assigned"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700">
                                    <Clock3 size={14} />
                                    Checked In
                                </span>

                                {patient.patientPhone && (
                                    <a
                                        href={`tel:${patient.patientPhone}`}
                                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                                        aria-label="Call patient"
                                    >
                                        <Phone size={16} />
                                    </a>
                                )}

                                <button
                                    onClick={() =>
                                        onStatusChange(patient.id, "InProgress")
                                    }
                                    className="rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                                >
                                    Call to Chair
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
