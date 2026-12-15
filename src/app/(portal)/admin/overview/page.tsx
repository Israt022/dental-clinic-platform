
import {
    Users,
    CalendarDays,
    Stethoscope,
    Wallet,
    ArrowUpRight,
    ArrowDownRight,
    Clock3,
    Plus,
    UserPlus,
    CalendarPlus,
    FileText,
} from "lucide-react";

const stats = [
    {
        title: "Total Patients",
        value: "1,248",
        change: "+12.5%",
        positive: true,
        description: "Compared to last month",
        icon: Users,
        iconStyle: "bg-blue-50 text-blue-600",
    },
    {
        title: "Today's Appointments",
        value: "24",
        change: "+8.2%",
        positive: true,
        description: "Compared to yesterday",
        icon: CalendarDays,
        iconStyle: "bg-teal-50 text-teal-600",
    },
    {
        title: "Total Doctors",
        value: "12",
        change: "+2",
        positive: true,
        description: "New doctors this month",
        icon: Stethoscope,
        iconStyle: "bg-violet-50 text-violet-600",
    },
    {
        title: "Monthly Revenue",
        value: "$18,450",
        change: "+15.3%",
        positive: true,
        description: "Compared to last month",
        icon: Wallet,
        iconStyle: "bg-emerald-50 text-emerald-600",
    },
];

const appointments = [
    {
        patient: "Olivia Martin",
        initials: "OM",
        treatment: "Dental Cleaning",
        doctor: "Dr. Sarah Wilson",
        time: "09:00 AM",
        status: "Confirmed",
    },
    {
        patient: "Ethan Thomas",
        initials: "ET",
        treatment: "Root Canal",
        doctor: "Dr. James Carter",
        time: "10:30 AM",
        status: "In Progress",
    },
    {
        patient: "Sophia Anderson",
        initials: "SA",
        treatment: "Teeth Whitening",
        doctor: "Dr. Sarah Wilson",
        time: "11:30 AM",
        status: "Pending",
    },
    {
        patient: "Noah Williams",
        initials: "NW",
        treatment: "Dental Implant",
        doctor: "Dr. Michael Brown",
        time: "01:00 PM",
        status: "Confirmed",
    },
    {
        patient: "Isabella Davis",
        initials: "ID",
        treatment: "Orthodontic Consultation",
        doctor: "Dr. James Carter",
        time: "02:30 PM",
        status: "Cancelled",
    },
];

const statusStyles: Record<string, string> = {
    Confirmed: "bg-emerald-50 text-emerald-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Pending: "bg-amber-50 text-amber-700",
    Cancelled: "bg-rose-50 text-rose-700",
};

const quickActions = [
    {
        label: "Add New Patient",
        description: "Register a new patient",
        icon: UserPlus,
        href: "/admin/management",
        style: "bg-blue-50 text-blue-600",
    },
    {
        label: "View Calendar",
        description: "Manage appointments",
        icon: CalendarPlus,
        href: "/admin/calendar",
        style: "bg-teal-50 text-teal-600",
    },
    {
        label: "Manage Services",
        description: "Update clinic services",
        icon: FileText,
        href: "/admin/cms",
        style: "bg-violet-50 text-violet-600",
    },
];

export default function AdminOverviewPage() {
    return (
        <div className="space-y-6">
            {/* Welcome section */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-medium text-teal">
                        Welcome back!
                    </p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                        Admin Overview
                    </h2>
                    <p className="mt-1 text-sm text-navy-muted">
                        Here's what's happening at your clinic today.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-border-clinical bg-canvas px-3 py-2 text-sm text-navy-muted">
                    <CalendarDays className="size-4" />
                    <span>Monday, December 15, 2026</span>
                </div>
            </section>

            {/* Statistics */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-bold text-navy">
                        Clinic Statistics
                    </h3>
                    <span className="text-xs text-navy-muted">
                        Sample data
                    </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        const TrendIcon = stat.positive
                            ? ArrowUpRight
                            : ArrowDownRight;

                        return (
                            <div
                                key={stat.title}
                                className="rounded-2xl border border-border-clinical bg-canvas p-5 transition-shadow hover:shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-navy-muted">
                                            {stat.title}
                                        </p>
                                        <h4 className="mt-3 text-2xl font-bold tracking-tight text-navy">
                                            {stat.value}
                                        </h4>
                                    </div>

                                    <div className={`flex size-11 items-center justify-center rounded-xl ${stat.iconStyle}`}>
                                        <Icon className="size-5" />
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                                    <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
                                        <TrendIcon className="size-3.5" />
                                        {stat.change}
                                    </span>
                                    <span className="text-xs text-navy-muted">
                                        {stat.description}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Main content */}
            <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
                {/* Appointments table */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-border-clinical bg-canvas">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-clinical p-5">
                        <div>
                            <h3 className="font-bold text-navy">
                                Today's Appointments
                            </h3>
                            <p className="mt-1 text-xs text-navy-muted">
                                Overview of scheduled appointments
                            </p>
                        </div>

                        <a
                            href="/admin/calendar"
                            className="text-sm font-semibold text-teal transition-colors hover:text-navy"
                        >
                            View Calendar
                        </a>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead>
                                <tr className="bg-ice/50 text-xs font-semibold text-navy-muted">
                                    <th className="px-5 py-3">Patient</th>
                                    <th className="px-5 py-3">Treatment</th>
                                    <th className="px-5 py-3">Doctor</th>
                                    <th className="px-5 py-3">Time</th>
                                    <th className="px-5 py-3">Status</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border-clinical">
                                {appointments.map((appointment) => (
                                    <tr
                                        key={appointment.patient}
                                        className="transition-colors hover:bg-ice/30"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ice text-xs font-bold text-navy">
                                                    {appointment.initials}
                                                </span>
                                                <span className="whitespace-nowrap text-sm font-semibold text-navy">
                                                    {appointment.patient}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-navy-muted">
                                            {appointment.treatment}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-navy-muted">
                                            {appointment.doctor}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-navy-muted">
                                            {appointment.time}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[appointment.status]}`}>
                                                {appointment.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick actions */}
                <div className="space-y-4">
                    <div className="rounded-2xl border border-border-clinical bg-canvas p-5">
                        <h3 className="font-bold text-navy">
                            Quick Actions
                        </h3>
                        <p className="mt-1 text-xs text-navy-muted">
                            Frequently used shortcuts
                        </p>

                        <div className="mt-5 space-y-3">
                            {quickActions.map((action) => {
                                const Icon = action.icon;

                                return (
                                    <a
                                        key={action.label}
                                        href={action.href}
                                        className="group flex items-center gap-3 rounded-xl border border-border-clinical p-3 transition-colors hover:border-teal/40 hover:bg-ice/40"
                                    >
                                        <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${action.style}`}>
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

                                        <ArrowUpRight className="size-4 text-navy-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Clinic activity */}
                    <div className="rounded-2xl border border-border-clinical bg-canvas p-5">
                        <div className="flex items-center gap-2">
                            <Clock3 className="size-4 text-teal" />
                            <h3 className="font-bold text-navy">
                                Clinic Activity
                            </h3>
                        </div>

                        <div className="mt-4 space-y-4">
                            <div className="flex gap-3">
                                <span className="mt-1 size-2 shrink-0 rounded-full bg-emerald-500" />
                                <div>
                                    <p className="text-sm font-medium text-navy">
                                        Clinic is operational
                                    </p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        Sample activity
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <span className="mt-1 size-2 shrink-0 rounded-full bg-blue-500" />
                                <div>
                                    <p className="text-sm font-medium text-navy">
                                        Staff management available
                                    </p>
                                    <p className="mt-1 text-xs text-navy-muted">
                                        Manage your clinical team
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
