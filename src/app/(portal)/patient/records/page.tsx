import { FileText, Image as ImageIcon, Activity } from "lucide-react";
import { PageHeading, Panel, StatCard } from "@/components/dashboard/patient/PatientUI";
import Odontogram from "@/components/dashboard/patient/Odontogram";

const records = [
    {
        title: "Dental X-Ray",
        date: "November 12, 2026",
        doctor: "Dr. Sarah Ahmed",
        type: "X-Ray",
    },
    {
        title: "Panoramic Dental Scan",
        date: "September 18, 2026",
        doctor: "Dr. James Wilson",
        type: "CBCT",
    },
    {
        title: "Clinical Examination Report",
        date: "August 05, 2026",
        doctor: "Dr. Sarah Ahmed",
        type: "Report",
    },
];

export default function PatientRecordsPage() {
    return (
        <div className="space-y-7">
            <PageHeading
                title="Medical Records"
                description="View your dental health records, tooth chart, and diagnostic images."
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <StatCard title="Total Records" value="18" icon={FileText} />
                <StatCard title="Diagnostic Images" value="8" icon={ImageIcon} />
                <StatCard title="Treatment History" value="6" icon={Activity} />
            </div>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5">
                    <h2 className="text-lg font-bold text-[#0F2942]">
                        Dental Odontogram
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Your current dental condition and tooth treatment overview.
                    </p>
                </div>
                <Odontogram />
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded bg-emerald-500" />
                        Healthy
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded bg-amber-400" />
                        Under Treatment
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded bg-red-500" />
                        Needs Attention
                    </span>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <h2 className="mb-5 text-lg font-bold text-[#0F2942]">
                    Diagnostic Records
                </h2>

                <div className="space-y-3">
                    {records.map((record) => (
                        <div
                            key={record.title}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#0F2942]">
                                        {record.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {record.date} · {record.doctor}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                                    {record.type}
                                </span>
                                <button className="text-sm font-semibold text-teal-700 hover:text-teal-800">
                                    View
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </Panel>
        </div>
    );
}