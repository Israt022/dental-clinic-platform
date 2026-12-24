
import { ClipboardList, FileText, Pill } from "lucide-react";

export type PlansTab = "plans" | "prescriptions" | "post-op";

interface Props {
    activeTab: PlansTab;
    onChange: (tab: PlansTab) => void;
}

const tabs = [
    { id: "plans", label: "Treatment Plans", icon: ClipboardList },
    { id: "prescriptions", label: "Digital Prescriptions", icon: Pill },
    { id: "post-op", label: "Post-Op Care", icon: FileText },
] as const;

export default function PlansTabs({ activeTab, onChange }: Props) {
    return (
        <div className="flex flex-wrap gap-2 border-b border-border-clinical pb-3">
            {tabs.map(({ id, label, icon: Icon }) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => onChange(id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${activeTab === id
                            ? "bg-teal text-white"
                            : "bg-white text-navy-muted hover:bg-teal/5 hover:text-teal"
                        }`}
                >
                    <Icon className="size-4" />
                    {label}
                </button>
            ))}
        </div>
    );
}
