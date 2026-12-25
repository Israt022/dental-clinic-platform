"use client";

import type { PrescriptionRecord } from "@/types/doctorPlans";

interface Props {
    record: PrescriptionRecord;
}

export default function PrescriptionDetails({ record }: Props) {
    return (
        <div className="mt-4 space-y-3 border-t border-border-clinical pt-4">
            <Detail
                label="Diagnosis"
                value={record.diagnosis || "Not provided"}
            />

            <Detail
                label="Additional Notes"
                value={record.notes || "No notes"}
            />

            <p className="text-xs font-bold text-navy">
                Prescribed Medicines
            </p>

            {(record.items ?? []).map((item, index) => (
                <div key={index} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-navy">
                        {index + 1}. {item.medicineName}
                        {item.strength ? ` (${item.strength})` : ""}
                    </p>

                    <div className="mt-2 grid gap-2 text-xs text-navy-muted sm:grid-cols-2">
                        <p>Dosage: {item.dosage}</p>
                        <p>Frequency: {item.frequency}</p>
                        <p>Duration: {item.duration}</p>
                        {item.quantity && <p>Quantity: {item.quantity}</p>}
                    </div>

                    {item.instructions && (
                        <p className="mt-2 whitespace-pre-wrap text-xs text-navy-muted">
                            Instructions: {item.instructions}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-muted">
                {label}
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-navy">
                {value}
            </p>
        </div>
    );
}