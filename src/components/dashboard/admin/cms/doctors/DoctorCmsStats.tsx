import { Building2, Eye, Stethoscope, UserCheck } from "lucide-react";

interface DoctorCmsStatsProps {
    totalDentists: number;
    configuredProfiles: number;
    publiclyVisible: number;
    totalBranches: number;
}

const statsConfig = [
    {
        key: "totalDentists",
        label: "Existing Dentists",
        icon: Stethoscope,
        color: "text-navy",
        bg: "bg-ice",
    },
    {
        key: "configuredProfiles",
        label: "Profiles Configured",
        icon: UserCheck,
        color: "text-teal",
        bg: "bg-mint",
    },
    {
        key: "publiclyVisible",
        label: "Public on /doctors",
        icon: Eye,
        color: "text-emerald-700",
        bg: "bg-emerald-50",
    },
    {
        key: "totalBranches",
        label: "Clinic Branches",
        icon: Building2,
        color: "text-sky-700",
        bg: "bg-sky-50",
    },
] as const;

export default function DoctorCmsStats({
    totalDentists,
    configuredProfiles,
    publiclyVisible,
    totalBranches,
}: DoctorCmsStatsProps) {
    const values = {
        totalDentists,
        configuredProfiles,
        publiclyVisible,
        totalBranches,
    };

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
