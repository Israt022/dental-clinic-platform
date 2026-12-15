import { CalendarCheck, Clock, Users, Wallet } from "lucide-react";

const stats = [
    { label: "Today's appointments", icon: CalendarCheck, tone: "text-teal bg-mint" },
    { label: "Patients waiting", icon: Clock, tone: "text-amber bg-ice" },
    { label: "Active patients", icon: Users, tone: "text-sky bg-ice" },
    { label: "Pending balance", icon: Wallet, tone: "text-emerald bg-ice" },
];

export default function DashboardOverviewPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-navy sm:text-3xl">Welcome back</h1>
                <p className="mt-1 text-sm text-navy-muted sm:text-base">
                    Here is an overview of clinic activity. Figures below are placeholders.
                </p>
            </div>

            <section aria-label="Key figures" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ label, icon: Icon, tone }) => (
                    <div key={label} className="rounded-xl border border-border-clinical bg-canvas p-5">
                        <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-medium text-navy-muted">{label}</p>
                            <span className={`flex size-9 items-center justify-center rounded-lg ${tone}`}>
                                <Icon className="size-5" aria-hidden />
                            </span>
                        </div>
                        <p className="mt-3 text-3xl font-bold tabular-nums text-navy">—</p>
                        <p className="mt-1 text-xs text-navy-muted">Placeholder</p>
                    </div>
                ))}
            </section>

            <section className="rounded-xl border border-border-clinical bg-canvas">
                <div className="border-b border-border-clinical px-5 py-4">
                    <h2 className="text-base font-bold text-navy">Recent activity</h2>
                    <p className="text-sm text-navy-muted">Live updates will appear here once data is connected.</p>
                </div>
                <ul className="divide-y divide-border-clinical">
                    {[0, 1, 2, 3].map((i) => (
                        <li key={i} className="flex items-center gap-4 px-5 py-4">
                            <span className="size-10 shrink-0 rounded-full bg-ice" />
                            <div className="min-w-0 flex-1 space-y-2">
                                <div className="h-3 w-2/3 max-w-xs rounded bg-ice" />
                                <div className="h-3 w-1/3 max-w-[10rem] rounded bg-ice" />
                            </div>
                            <span className="hidden h-6 w-20 rounded-full bg-mint sm:block" />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}