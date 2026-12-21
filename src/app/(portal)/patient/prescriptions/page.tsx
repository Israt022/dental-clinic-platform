import { FileText, Pill, CalendarDays, Download } from "lucide-react";
import {
    PageHeading,
    Panel,
    StatusBadge,
} from "@/components/dashboard/patient/PatientUI";
import PostOpChecklist from "@/components/dashboard/patient/PostOpChecklist";

const prescriptions = [
    {
        id: "RX-2026-001",
        doctor: "Dr. Sarah Ahmed",
        date: "November 12, 2026",
        diagnosis: "Post Dental Cleaning",
        medicines: [
            { name: "Chlorhexidine Mouthwash", dosage: "10ml", frequency: "Twice daily", duration: "7 days" },
            { name: "Paracetamol", dosage: "500mg", frequency: "As needed", duration: "3 days" },
        ],
        status: "Active",
    },
    {
        id: "RX-2026-002",
        doctor: "Dr. James Wilson",
        date: "September 18, 2026",
        diagnosis: "Dental Sensitivity",
        medicines: [
            { name: "Fluoride Toothpaste", dosage: "Standard", frequency: "Twice daily", duration: "30 days" },
        ],
        status: "Completed",
    },
];

export default function PatientPrescriptionsPage() {
    return (
        <div className="space-y-7">
            <PageHeading
                title="Prescriptions"
                description="Review your prescribed medications and post-treatment instructions."
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <Panel className="p-5">
                    <Pill className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Total Prescriptions</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">8</h3>
                </Panel>
                <Panel className="p-5">
                    <CalendarDays className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Active Prescriptions</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">1</h3>
                </Panel>
                <Panel className="p-5">
                    <FileText className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Post-op Instructions</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">3</h3>
                </Panel>
            </div>

            <div className="space-y-4">
                {prescriptions.map((prescription) => (
                    <Panel key={prescription.id} className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <p className="text-xs font-semibold text-slate-400">
                                    {prescription.id}
                                </p>
                                <h2 className="mt-1 text-lg font-bold text-[#0F2942]">
                                    {prescription.diagnosis}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {prescription.doctor} · {prescription.date}
                                </p>
                            </div>
                            <StatusBadge status={prescription.status} />
                        </div>

                        <div className="mt-5 space-y-3">
                            {prescription.medicines.map((medicine) => (
                                <div
                                    key={medicine.name}
                                    className="rounded-xl bg-slate-50 p-4"
                                >
                                    <h3 className="font-semibold text-[#0F2942]">
                                        {medicine.name}
                                    </h3>
                                    <div className="mt-2 grid gap-2 text-sm text-slate-500 sm:grid-cols-3">
                                        <p>Dosage: {medicine.dosage}</p>
                                        <p>Frequency: {medicine.frequency}</p>
                                        <p>Duration: {medicine.duration}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-teal-700">
                            <Download size={16} />
                            Download Prescription
                        </button>
                    </Panel>
                ))}
            </div>

            <Panel className="p-5 sm:p-6">
                <h2 className="mb-2 text-lg font-bold text-[#0F2942]">
                    Post-Treatment Care
                </h2>
                <p className="mb-5 text-sm text-slate-500">
                    Follow these instructions after your dental procedure.
                </p>
                <PostOpChecklist />
            </Panel>
        </div>
    );
}