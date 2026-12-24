import { CalendarClock, CalendarOff } from "lucide-react";

export default function DoctorAvailabilityPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <CalendarClock className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-navy">
                        Availability &amp; Leave Control
                    </h1>
                    <p className="text-xs text-navy-muted">
                        Weekly recurring shift templates and date-specific leave
                        block-outs (Static UI · P25).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <CalendarClock className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Weekly Recurring Shift Template
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Configure start/end hours and lunch/sterilization breaks
                        per clinic branch.
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <CalendarOff className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Leave &amp; Conference Block-Out Manager
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Prevent future public bookings and alert reception if
                        existing appointments require rescheduling.
                    </p>
                </div>
            </div>
        </div>
    );
}
