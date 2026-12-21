"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

const instructions = [
    "Follow the prescribed medication schedule.",
    "Avoid very hot or cold foods if sensitivity occurs.",
    "Maintain gentle brushing and oral hygiene.",
    "Avoid hard foods until discomfort improves.",
    "Contact the clinic if unusual pain or swelling develops.",
];

export default function PostOpChecklist() {
    const [completed, setCompleted] = useState<number[]>([]);

    function toggleItem(index: number) {
        setCompleted((current) =>
            current.includes(index)
                ? current.filter((item) => item !== index)
                : [...current, index]
        );
    }

    return (
        <div className="space-y-3">
            {instructions.map((instruction, index) => {
                const isCompleted = completed.includes(index);

                return (
                    <button
                        key={instruction}
                        onClick={() => toggleItem(index)}
                        className="flex w-full items-start gap-3 rounded-lg p-3 text-left hover:bg-slate-50"
                    >
                        {isCompleted ? (
                            <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={19} />
                        ) : (
                            <Circle className="mt-0.5 shrink-0 text-slate-400" size={19} />
                        )}
                        <span className={`text-sm ${isCompleted ? "text-slate-400 line-through" : "text-slate-700"}`}>
                            {instruction}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}