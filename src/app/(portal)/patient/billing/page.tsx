import { CreditCard, Wallet, ReceiptText, Download } from "lucide-react";
import { PageHeading, Panel, StatCard, StatusBadge } from "@/components/dashboard/patient/PatientUI";
import InvoiceTable from "@/components/dashboard/patient/InvoiceTable";

const invoices = [
    {
        id: "INV-2026-001",
        date: "November 12, 2026",
        description: "Dental Cleaning",
        amount: "$120.00",
        paid: "$120.00",
        due: "$0.00",
        status: "Paid",
    },
    {
        id: "INV-2026-002",
        date: "September 18, 2026",
        description: "Dental Consultation",
        amount: "$200.00",
        paid: "$100.00",
        due: "$100.00",
        status: "Partial",
    },
    {
        id: "INV-2026-003",
        date: "August 05, 2026",
        description: "Dental X-Ray",
        amount: "$80.00",
        paid: "$0.00",
        due: "$80.00",
        status: "Pending",
    },
];

export default function PatientBillingPage() {
    return (
        <div className="space-y-7">
            <PageHeading
                title="Billing & Payments"
                description="Track your payments, outstanding balances, and invoice history."
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard title="Total Paid" value="$420" icon={Wallet} />
                <StatCard title="Outstanding Balance" value="$180" icon={CreditCard} />
                <StatCard title="Total Invoices" value="8" icon={ReceiptText} />
                <StatCard title="Next Payment Due" value="Jan 08" icon={CreditCard} />
            </div>

            <Panel className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-slate-500">Outstanding Balance</p>
                        <h2 className="mt-2 text-3xl font-bold text-[#0F2942]">
                            $180.00
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Your pending balance across clinic visits.
                        </p>
                    </div>

                    <button className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">
                        Pay Now
                    </button>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-bold text-[#0F2942]">
                            Invoice History
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            View your previous clinic invoices.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-semibold text-teal-700">
                        <Download size={16} />
                        Export
                    </button>
                </div>

                <InvoiceTable invoices={invoices} />
            </Panel>
        </div>
    );
}