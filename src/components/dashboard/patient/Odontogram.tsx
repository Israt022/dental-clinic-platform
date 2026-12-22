"use client";

import { useState } from "react";
import {
    getPatientToothDetails,
    type PatientTooth,
    type ToothDetails,
} from "@/services/patientRecords";

interface OdontogramProps {
    teeth: PatientTooth[];
}

const upperTeeth = Array.from({ length: 16 }, (_, i) => i + 1);
const lowerTeeth = Array.from({ length: 16 }, (_, i) => 32 - i);

const conditionStyles: Record<string, string> = {
    Healthy: "border-emerald-300 bg-emerald-50 text-emerald-700",
    Filling: "border-amber-300 bg-amber-50 text-amber-700",
    Crown: "border-amber-300 bg-amber-50 text-amber-700",
    RootCanal: "border-amber-300 bg-amber-50 text-amber-700",
    Implant: "border-amber-300 bg-amber-50 text-amber-700",
    AttentionNeeded: "border-red-300 bg-red-50 text-red-700",
    Caries: "border-red-300 bg-red-50 text-red-700",
    Missing: "border-slate-300 bg-slate-100 text-slate-500",
};

const conditionLabels: Record<string, string> = {
    Healthy: "Healthy",
    Filling: "Filling",
    Crown: "Crown",
    RootCanal: "Root Canal",
    Implant: "Implant",
    AttentionNeeded: "Needs Attention",
    Caries: "Caries",
    Missing: "Missing",
};

function formatDate(date: string | null) {
    if (!date) return "Not recorded";

    return new Date(date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

export default function Odontogram({ teeth }: OdontogramProps) {
    const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
    const [details, setDetails] = useState<ToothDetails | null>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);
    const [error, setError] = useState("");

    const handleToothClick = async (toothNumber: number) => {
        setSelectedTooth(toothNumber);
        setDetails(null);
        setError("");
        setLoadingDetails(true);

        try {
            const response = await getPatientToothDetails(toothNumber);
            setDetails(response.data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load tooth details."
            );
        } finally {
            setLoadingDetails(false);
        }
    };

    const renderTeeth = (toothNumbers: number[]) =>
        toothNumbers.map((toothNumber) => {
            const tooth = teeth.find(
                (item) => item.toothNumber === toothNumber
            );

            const condition = tooth?.condition ?? "Healthy";
            const style =
                conditionStyles[condition] ?? conditionStyles.Healthy;

            return (
                <button
                    key={toothNumber}
                    type="button"
                    onClick={() => handleToothClick(toothNumber)}
                    aria-label={`Tooth ${toothNumber}: ${conditionLabels[condition] ?? condition}`}
                    className={`flex h-10 min-w-8 flex-1 flex-col items-center justify-center rounded-lg border text-xs font-semibold transition hover:scale-105 sm:h-12 ${style} ${selectedTooth === toothNumber
                            ? "ring-2 ring-teal-600 ring-offset-2"
                            : ""
                        }`}
                >
                    <span>◉</span>
                    <span className="text-[9px]">{toothNumber}</span>
                </button>
            );
        });

    return (
        <div>
            <div className="space-y-4">
                <div>
                    <p className="mb-2 text-center text-xs font-semibold text-slate-500">
                        UPPER JAW
                    </p>
                    <div className="flex gap-1">
                        {renderTeeth(upperTeeth)}
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-center text-xs font-semibold text-slate-500">
                        LOWER JAW
                    </p>
                    <div className="flex gap-1">
                        {renderTeeth(lowerTeeth)}
                    </div>
                </div>
            </div>

            {selectedTooth !== null && (
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0F2942]">
                            Tooth #{selectedTooth}
                        </p>

                        {details && (
                            <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">
                                {conditionLabels[details.condition] ??
                                    details.condition}
                            </span>
                        )}
                    </div>

                    {loadingDetails && (
                        <p className="mt-2 text-sm text-slate-500">
                            Loading tooth details...
                        </p>
                    )}

                    {error && (
                        <p className="mt-2 text-sm text-red-600">{error}</p>
                    )}

                    {details && !loadingDetails && (
                        <div className="mt-3 space-y-2 text-sm text-slate-600">
                            <p>
                                **Treatment date:**{" "}
                                {formatDate(details.treatmentDate)}
                            </p>

                            <p>
                                **Dentist:**{" "}
                                {details.dentist?.name ?? "Not recorded"}
                            </p>

                            <p>
                                **Material used:**{" "}
                                {details.materialUsed ?? "Not recorded"}
                            </p>

                            <p>
                                **Notes:**{" "}
                                {details.notes ?? "No notes available."}
                            </p>

                            {details.history.length > 0 && (
                                <div className="border-t border-slate-200 pt-3">
                                    <h3 className="mb-2 font-semibold text-[#0F2942]">
                                        Treatment History
                                    </h3>

                                    <div className="space-y-3">
                                        {details.history.map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-lg bg-white p-3"
                                            >
                                                <p className="font-medium text-[#0F2942]">
                                                    {conditionLabels[
                                                        item.condition
                                                    ] ?? item.condition}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {formatDate(
                                                        item.treatmentDate
                                                    )}
                                                    {item.dentist?.name &&
                                                        ` · Dr. ${item.dentist.name}`}
                                                </p>

                                                {item.surface && (
                                                    <p className="mt-1 text-xs">
                                                        Surface: {item.surface}
                                                    </p>
                                                )}

                                                {item.materialUsed && (
                                                    <p className="mt-1 text-xs">
                                                        Material:{" "}
                                                        {item.materialUsed}
                                                    </p>
                                                )}

                                                {item.notes && (
                                                    <p className="mt-1 text-xs">
                                                        {item.notes}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}