import { CheckCircle2, ClipboardCheck, Clock, XCircle } from "lucide-react";

interface CaseModerationStatsProps {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
}

const statsConfig = [
    {
        key: "total",
        label: "Total Submissions",
        icon: ClipboardCheck,
        color: "text-navy",
        bg: "bg-ice",
    },
    {
        key: "pending",
        label: "Pending Review",
        icon: Clock,
        color: "text-amber",
        bg: "bg-amber/10",
    },
    {
        key: "approved",
        label: "Approved & Public",
        icon: CheckCircle2,
        color: "text-emerald-700",
        bg: "bg-emerald-50",
    },
    {
        key: "rejected",
        label: "Rejected",
        icon: XCircle,
        color: "text-rose-700",
        bg: "bg-rose-50",
    },
] as const;

export default function CaseModerationStats({
    total,
    pending,
    approved,
    rejected,
}: CaseModerationStatsProps) {
    const values = { total, pending, approved, rejected };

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
                            <div
                                className={`flex size-11 items-center justify-center rounded-xl ${stat.bg}`}
                            >
                                <Icon className={`size-5 ${stat.color}`} />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-semibold tracking-tight text-navy tabular-nums">
                            {values[stat.key]}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
