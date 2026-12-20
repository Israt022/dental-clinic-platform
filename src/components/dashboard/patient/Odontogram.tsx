"use client";

import { useState } from "react";

const upperTeeth = Array.from({ length: 16 }, (_, i) => i + 1);
const lowerTeeth = Array.from({ length: 16 }, (_, i) => 32 - i);

const conditions: Record<number, string> = {
    3: "attention",
    8: "treatment",
    19: "treatment",
    28: "attention",
};

const conditionStyles: Record<string, string> = {
    healthy: "border-emerald-300 bg-emerald-50 text-emerald-700",
    treatment: "border-amber-300 bg-amber-50 text-amber-700",
    attention: "border-red-300 bg-red-50 text-red-700",
};

export default function Odontogram() {
    const [selectedTooth, setSelectedTooth] = useState<number | null>(null);

    const renderTeeth = (teeth: number[]) =>
        teeth.map((tooth) => {
            const condition = conditions[tooth] || "healthy";

            return (
                <button
                    key={tooth}
                    onClick={() => setSelectedTooth(tooth)}
                    className={`flex h-10 min-w-8 flex-1 flex-col items-center justify-center rounded-lg border text-xs font-semibold transition hover:scale-105 sm:h-12 ${conditionStyles[condition]} ${selectedTooth === tooth ? "ring-2 ring-teal-600 ring-offset-2" : ""
                        }`}
                >
                    <span>◉</span>
                    <span className="text-[9px]">{tooth}</span>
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
                    <div className="flex gap-1">{renderTeeth(upperTeeth)}</div>
                </div>

                <div>
                    <p className="mb-2 text-center text-xs font-semibold text-slate-500">
                        LOWER JAW
                    </p>
                    <div className="flex gap-1">{renderTeeth(lowerTeeth)}</div>
                </div>
            </div>

            {selectedTooth && (
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-[#0F2942]">
                        Tooth #{selectedTooth}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        {conditions[selectedTooth] === "attention"
                            ? "This tooth needs dental attention."
                            : conditions[selectedTooth] === "treatment"
                                ? "Treatment is currently in progress."
                                : "No recorded issues for this tooth."}
                    </p>
                </div>
            )}
        </div>
    );
}