import { Users, UserCheck, UserX, Stethoscope } from "lucide-react";

interface StaffStatsProps {
    total: number;
    active: number;
    inactive: number;
    dentists: number;
}

const statsConfig = [
    { key: "total", label: "Total Staff", icon: Users, color: "text-navy", bg: "bg-ice" },
    { key: "active", label: "Active Staff", icon: UserCheck, color: "text-emerald-700", bg: "bg-emerald-50" },
    { key: "inactive", label: "Inactive Staff", icon: UserX, color: "text-rose-700", bg: "bg-rose-50" },
    { key: "dentists", label: "Dentists", icon: Stethoscope, color: "text-sky-700", bg: "bg-sky-50" },
] as const;

export default function StaffStats({
    total,
    active,
    inactive,
    dentists,
}: StaffStatsProps) {
    const values = { total, active, inactive, dentists };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.key}
                        className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-navy-muted">
                                {stat.label}
                            </p>

                            <div className={`flex size-11 items-center justify-center rounded-xl ${stat.bg}`}>
                                <Icon className={`size-5 ${stat.color}`} />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-semibold tracking-tight text-navy">
                            {values[stat.key]}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}