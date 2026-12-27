
import { Clock3, Activity, UserRound } from "lucide-react";
import type { AdminOverviewActivity } from "@/services/adminOverview";

interface ClinicActivityProps {
    activities: AdminOverviewActivity[];
}

function formatAction(action: string) {
    return action
        .replace(/[_-]/g, " ")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatActivityDate(value: string) {
    return new Intl.DateTimeFormat("en-BD", {
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
    }).format(new Date(value));
}

export default function ClinicActivity({
    activities,
}: ClinicActivityProps) {
    return (
        <section className="rounded-2xl border border-border-clinical bg-canvas p-5">
            <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-ice text-teal">
                    <Clock3 className="size-5" />
                </div>

                <div>
                    <h2 className="font-bold text-navy">
                        Recent Clinic Activity
                    </h2>
                    <p className="mt-0.5 text-xs text-navy-muted">
                        Latest recorded system activities
                    </p>
                </div>
            </div>

            {activities.length === 0 ? (
                <div className="flex flex-col items-center py-9 text-center">
                    <Activity className="size-8 text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-navy">
                        No recent activity
                    </p>
                    <p className="mt-1 text-xs text-navy-muted">
                        New recorded activities will appear here.
                    </p>
                </div>
            ) : (
                <div className="mt-5 space-y-4">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex gap-3">
                            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-ice text-navy-muted">
                                <UserRound className="size-4" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-navy">
                                    {formatAction(activity.action)}
                                </p>

                                <p className="mt-1 text-xs text-navy-muted">
                                    {activity.actor?.name ?? "System / Unknown user"}
                                    {activity.actor?.role
                                        ? ` · ${activity.actor.role}`
                                        : ""}
                                </p>

                                <p className="mt-1 text-[11px] text-navy-muted">
                                    {formatActivityDate(activity.createdAt)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
