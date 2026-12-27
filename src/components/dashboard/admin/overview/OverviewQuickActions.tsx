
import Link from "next/link";
import {
    ArrowUpRight,
    CalendarDays,
    CreditCard,
    FileText,
    ShieldCheck,
    Stethoscope,
    Users,
} from "lucide-react";

const actions = [
    {
        label: "Manage Calendar",
        description: "Appointments and chair schedules",
        href: "/admin/calendar",
        icon: CalendarDays,
        style: "bg-teal-50 text-teal-600",
    },
    {
        label: "Patient Billing",
        description: "Invoices and payment records",
        href: "/admin/billing",
        icon: CreditCard,
        style: "bg-emerald-50 text-emerald-600",
    },
    {
        label: "Staff Management",
        description: "Manage clinic team members",
        href: "/admin/staff",
        icon: Users,
        style: "bg-blue-50 text-blue-600",
    },
    {
        label: "Services & CMS",
        description: "Manage services and clinic content",
        href: "/admin/cms",
        icon: FileText,
        style: "bg-violet-50 text-violet-600",
    },
    {
        label: "Revenue Analytics",
        description: "Financial and operational insights",
        href: "/admin/analytics",
        icon: Stethoscope,
        style: "bg-amber-50 text-amber-600",
    },
];

export default function OverviewQuickActions() {
    return (
        <section className="rounded-2xl border border-border-clinical bg-canvas p-5">
            <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-ice text-teal">
                    <ShieldCheck className="size-5" />
                </div>
                <div>
                    <h2 className="font-bold text-navy">Quick Actions</h2>
                    <p className="mt-0.5 text-xs text-navy-muted">
                        Frequently used admin shortcuts
                    </p>
                </div>
            </div>

            <div className="mt-5 space-y-2.5">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Link
                            key={action.href}
                            href={action.href}
                            className="group flex items-center gap-3 rounded-xl border border-border-clinical p-3 transition-colors hover:border-teal/40 hover:bg-ice/40"
                        >
                            <span
                                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${action.style}`}
                            >
                                <Icon className="size-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold text-navy">
                                    {action.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-navy-muted">
                                    {action.description}
                                </span>
                            </span>

                            <ArrowUpRight className="size-4 shrink-0 text-navy-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
