import { Calculator, CheckCircle2, CreditCard, Stethoscope } from "lucide-react";

interface ServicesStatsProps {
    total: number;
    active: number;
    depositEnabled: number;
    calculatorConfigured: number;
}

const statsConfig = [
    {
        key: "total",
        label: "Total Services",
        icon: Stethoscope,
        color: "text-navy",
        bg: "bg-ice",
    },
    {
        key: "active",
        label: "Active Services",
        icon: CheckCircle2,
        color: "text-emerald-700",
        bg: "bg-emerald-50",
    },
    {
        key: "depositEnabled",
        label: "Deposit Required",
        icon: CreditCard,
        color: "text-sky-700",
        bg: "bg-sky-50",
    },
    {
        key: "calculatorConfigured",
        label: "Calculator Enabled",
        icon: Calculator,
        color: "text-teal",
        bg: "bg-mint",
    },
] as const;

export default function ServicesStats({
    total,
    active,
    depositEnabled,
    calculatorConfigured,
}: ServicesStatsProps) {
    const values = { total, active, depositEnabled, calculatorConfigured };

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
