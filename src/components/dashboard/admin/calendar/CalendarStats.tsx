
import { Armchair, CalendarDays, Clock3, Users } from "lucide-react";
import type {
    CalendarAppointment,
    CalendarChair,
} from "./calendar.types";

export type CalendarStatAction =
    | "all"
    | "confirmed"
    | "waiting"
    | "chairs";

interface Props {
    appointments: CalendarAppointment[];
    chairs: CalendarChair[];
    waitingCount: number;
    activeStat: CalendarStatAction;
    onStatClick: (action: CalendarStatAction) => void;
}

export default function CalendarStats({
    appointments,
    chairs,
    waitingCount,
    activeStat,
    onStatClick,
}: Props) {
    const stats = [
        {
            id: "all" as const,
            label: "Total Appointments",
            value: appointments.length,
            icon: CalendarDays,
        },
        {
            id: "confirmed" as const,
            label: "Confirmed",
            value: appointments.filter(
                (item) => item.status === "Confirmed"
            ).length,
            icon: Users,
        },
        {
            id: "waiting" as const,
            label: "Waiting Patients",
            value: waitingCount,
            icon: Clock3,
        },
        {
            id: "chairs" as const,
            label: "Active Chairs",
            value: chairs.filter((chair) => chair.isActive).length,
            icon: Armchair,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((item) => {
                const Icon = item.icon;
                const isActive = activeStat === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onStatClick(item.id)}
                        className={`rounded-xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md ${isActive
                                ? "border-teal-600 bg-teal-50/50"
                                : "border-slate-200 bg-white"
                            }`}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-sm text-slate-500">
                                {item.label}
                            </span>
                            <Icon size={19} className="shrink-0 text-teal-700" />
                        </div>

                        <p className="mt-3 text-2xl font-bold text-navy">
                            {item.value}
                        </p>
                    </button>
                );
            })}
        </div>
    );
}
