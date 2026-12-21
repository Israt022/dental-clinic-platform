import { StatusBadge } from "./PatientUI";

interface Invoice {
    id: string;
    date: string;
    description: string;
    amount: string;
    paid: string;
    due: string;
    status: string;
}

export default function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                        <th className="px-3 py-3">Invoice</th>
                        <th className="px-3 py-3">Date</th>
                        <th className="px-3 py-3">Description</th>
                        <th className="px-3 py-3">Amount</th>
                        <th className="px-3 py-3">Paid</th>
                        <th className="px-3 py-3">Due</th>
                        <th className="px-3 py-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {invoices.map((invoice) => (
                        <tr key={invoice.id} className="border-b border-slate-100 last:border-0">
                            <td className="px-3 py-4 font-semibold text-[#0F2942]">
                                {invoice.id}
                            </td>
                            <td className="px-3 py-4 text-slate-500">{invoice.date}</td>
                            <td className="px-3 py-4 text-slate-600">{invoice.description}</td>
                            <td className="px-3 py-4 text-slate-600">{invoice.amount}</td>
                            <td className="px-3 py-4 text-emerald-700">{invoice.paid}</td>
                            <td className="px-3 py-4 text-slate-600">{invoice.due}</td>
                            <td className="px-3 py-4">
                                <StatusBadge status={invoice.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}