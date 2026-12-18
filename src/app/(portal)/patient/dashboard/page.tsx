import Link from "next/link";
import {
    CalendarDays,
    Activity,
    Wallet,
    Brush,
    Clock3,
    MapPin,
    ArrowRight,
    FileText,
    Scan,
} from "lucide-react";

import {
    PageHeading,
    Panel,
    StatCard,
    StatusBadge,
} from "@/components/dashboard/patient/PatientUI";

const prescriptions = [
    {
        name: "Amoxicillin 500mg",
        date: "Dec 12, 2026",
        doctor: "Dr. Sarah Ahmed",
    },
    {
        name: "Ibuprofen 400mg",
        date: "Dec 12, 2026",
        doctor: "Dr. Sarah Ahmed",
    },
];

export default function PatientDashboardPage() {
    return (
        <div>
            <PageHeading
                title="Welcome back, John!"
                description="Here's an overview of your dental health and upcoming care."
            />

            {/* Next Appointment */}
            <section className="mb-6 rounded-2xl bg-[#0F2942] p-6 text-white sm:p-8">
                <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
                    <div>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-200">
                            Your next appointment
                        </span>

                        <h2 className="mt-4 text-2xl font-bold">
                            Dental Check-up
                        </h2>

                        <p className="mt-2 text-sm text-slate-300">
                            Dr. Sarah Ahmed · General Dentistry
                        </p>

                        <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-300">
                            <span className="flex items-center gap-2">
                                <CalendarDays size={17} />
                                December 22, 2026
                            </span>

                            <span className="flex items-center gap-2">
                                <Clock3 size={17} />
                                10:30 AM
                            </span>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                href="/patient/appointments"
                                className="rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F766E]"
                            >
                                View Appointment
                            </Link>

                            <button className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
                                Check In
                            </button>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <p className="text-sm text-slate-300">
                            Clinic Location
                        </p>

                        <div className="mt-4 flex items-start gap-3">
                            <MapPin className="mt-1 text-teal-300" />

                            <div>
                                <p className="font-semibold">
                                    DentalCare Main Branch
                                </p>

                                <p className="mt-1 text-sm text-slate-300">
                                    123 Medical Road, Dhaka, Bangladesh
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex h-28 items-center justify-center rounded-xl bg-white/10 text-sm text-slate-300">
                            Clinic location map preview
                        </div>
                    </div>
                </div>
            </section>

            {/* KPI Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Total Visits"
                    value="18"
                    detail="Since joining the clinic"
                    icon={CalendarDays}
                />

                <StatCard
                    label="Treatment Progress"
                    value="65%"
                    detail="13 of 20 milestones completed"
                    icon={Activity}
                />

                <StatCard
                    label="Pending Balance"
                    value="$240"
                    detail="Across 2 invoices"
                    icon={Wallet}
                />

                <StatCard
                    label="Next Cleaning Due"
                    value="Mar 22"
                    detail="Within the next 6 months"
                    icon={Brush}
                />
            </div>

            {/* Allergy Alert */}
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-3">
                    <span className="rounded-lg bg-amber-100 p-2 text-amber-700">
                        !
                    </span>

                    <div>
                        <h3 className="font-semibold text-amber-900">
                            Medical Allergy Alert
                        </h3>

                        <p className="mt-1 text-sm text-amber-800">
                            Your profile indicates a Penicillin allergy.
                            Please inform your dentist before any treatment.
                        </p>
                    </div>
                </div>
            </div>

            {/* Dashboard Sections */}
            <div className="grid gap-6 xl:grid-cols-2">
                <Panel
                    title="Active Treatment Plan"
                    description="Orthodontic treatment progress"
                    action={<StatusBadge status="Upcoming" />}
                >
                    <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[#0F2942]">
                            Braces Adjustment Plan
                        </span>

                        <span className="font-semibold text-[#0F766E]">
                            65%
                        </span>
                    </div>

                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-[65%] rounded-full bg-[#0F766E]" />
                    </div>

                    <div className="mt-4 flex justify-between text-xs text-slate-500">
                        <span>13 completed</span>
                        <span>20 total visits</span>
                    </div>

                    <Link
                        href="/patient/records"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]"
                    >
                        View treatment details
                        <ArrowRight size={16} />
                    </Link>
                </Panel>

                <Panel
                    title="Recent Prescriptions"
                    action={
                        <Link
                            href="/patient/prescriptions"
                            className="text-sm font-semibold text-[#0F766E]"
                        >
                            View all
                        </Link>
                    }
                >
                    <div className="space-y-4">
                        {prescriptions.map((item) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-3 border-b border-slate-100 pb-4 last:border-0"
                            >
                                <div className="rounded-xl bg-[#E8F5F3] p-3 text-[#0F766E]">
                                    <FileText size={20} />
                                </div>

                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-[#0F2942]">
                                        {item.name}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {item.doctor} · {item.date}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Panel>

                <Panel
                    title="Latest X-Ray Scans"
                    action={
                        <Link
                            href="/patient/records"
                            className="text-sm font-semibold text-[#0F766E]"
                        >
                            View records
                        </Link>
                    }
                >
                    <div className="grid grid-cols-2 gap-3">
                        {["Panoramic X-Ray", "Dental CBCT Scan"].map(
                            (name) => (
                                <div
                                    key={name}
                                    className="rounded-xl bg-slate-50 p-5 text-center"
                                >
                                    <Scan
                                        className="mx-auto text-[#0F766E]"
                                        size={30}
                                    />

                                    <p className="mt-3 text-sm font-semibold text-[#0F2942]">
                                        {name}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Dec 12, 2026
                                    </p>
                                </div>
                            )
                        )}
                    </div>
                </Panel>

                <Panel title="Quick Follow-up">
                    <p className="text-sm text-slate-500">
                        Need another appointment? Find a suitable time for
                        your next dental visit.
                    </p>

                    <Link
                        href="/book"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white"
                    >
                        Book New Appointment
                        <ArrowRight size={16} />
                    </Link>
                </Panel>
            </div>
        </div>
    );
}