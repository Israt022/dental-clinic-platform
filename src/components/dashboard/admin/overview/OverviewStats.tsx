
import {
    Users,
    CalendarDays,
    Stethoscope,
    Wallet,
    type LucideIcon,
} from "lucide-react";
import type { AdminOverviewStats } from "@/services/adminOverview";

interface OverviewStatsProps {
    stats: AdminOverviewStats;
    currency?: string;
}

const formatNumber = (value: number) =>
    new Intl.NumberFormat("en-BD").format(value);

const formatCurrency = (value: number, currency: string) =>
    new Intl.NumberFormat("en-BD", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(value);

export default function OverviewStats({
    stats,
    currency = "BDT",
}: OverviewStatsProps) {
    const cards: {
        title: string;
        value: string;
        description: string;
        icon: LucideIcon;
        iconStyle: string;
    }[] = [
            {
                title: "Total Patients",
                value: formatNumber(stats.totalPatients),
                description: "Registered patient accounts",
                icon: Users,
                iconStyle: "bg-blue-50 text-blue-600",
            },
            {
                title: "Today's Appointments",
                value: formatNumber(stats.todayAppointments),
                description: "Scheduled for today",
                icon: CalendarDays,
                iconStyle: "bg-teal-50 text-teal-600",
            },
            {
                title: "Active Doctors",
                value: formatNumber(stats.activeDoctors),
                description: "Currently active dentists",
                icon: Stethoscope,
                iconStyle: "bg-violet-50 text-violet-600",
            },
            {
                title: "Monthly Revenue",
                value: formatCurrency(stats.monthlyRevenue, currency),
                description: "Paid transactions this month",
                icon: Wallet,
                iconStyle: "bg-emerald-50 text-emerald-600",
            },
        ];

    return (
        <section>
            <div className="mb-4">
                <h2 className="text-base font-bold text-navy">
                    Clinic Statistics
                </h2>
                <p className="mt-1 text-xs text-navy-muted">
                    A snapshot of your clinic&apos;s current performance
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <article
                            key={card.title}
                            className="rounded-2xl border border-border-clinical bg-canvas p-5 transition-shadow hover:shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-navy-muted">
                                        {card.title}
                                    </p>
                                    <p className="mt-3 break-words text-2xl font-bold tracking-tight text-navy">
                                        {card.value}
                                    </p>
                                </div>

                                <div
                                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
                                >
                                    <Icon className="size-5" />
                                </div>
                            </div>

                            <p className="mt-4 text-xs text-navy-muted">
                                {card.description}
                            </p>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
