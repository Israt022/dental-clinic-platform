import { CalendarDays, Clock, Users, CheckCircle2 } from "lucide-react";

interface ScheduleStatsProps {
    total: number;
    waiting: number;
    completed: number;
    nextPatient: {
        patientName: string | null;
        appointmentDate: string;
    } | null;
    view: "day" | "week";
    isToday: boolean;
}

function formatTime(date: string) {
    return new Date(date).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    });
}

export default function ScheduleStats({
    total,
    waiting,
    completed,
    nextPatient,
    view,
    isToday,
}: ScheduleStatsProps) {
    const patientsLabel =
        view === "week"
            ? "Week's Patients"
            : isToday
              ? "Today's Patients"
              : "Selected Day's Patients";

    const stats = [
        {
            label: patientsLabel,
            value: total,
            icon: Users,
            iconBg: "bg-blue-50",
            iconColor: "text-blue-600",
        },
        {
            label: "Waiting Patients",
            value: waiting,
            icon: Clock,
            iconBg: "bg-amber-50",
            iconColor: "text-amber-600",
        },
        {
            label: "Next Patient",
            value: nextPatient?.patientName || "No upcoming patient",
            description: nextPatient
                ? formatTime(nextPatient.appointmentDate)
                : "Schedule is clear",
            icon: CalendarDays,
            iconBg: "bg-teal-50",
            iconColor: "text-teal-600",
        },
        {
            label: "Completed",
            value: completed,
            icon: CheckCircle2,
            iconBg: "bg-green-50",
            iconColor: "text-green-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.label}
                                </p>

                                <p className="mt-2 truncate text-2xl font-bold text-[#0F2942]">
                                    {stat.value}
                                </p>

                                {"description" in stat && stat.description && (
                                    <p className="mt-1 text-xs text-gray-500">
                                        {stat.description}
                                    </p>
                                )}
                            </div>

                            <div
                                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
                            >
                                <Icon className={`size-5 ${stat.iconColor}`} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}