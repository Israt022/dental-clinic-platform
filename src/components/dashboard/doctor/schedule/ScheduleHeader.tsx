import { CalendarDays } from "lucide-react";

interface ScheduleHeaderProps {
    selectedDate: Date;
    view: "day" | "week";
}

function isSameDhakaDay(a: Date, b: Date) {
    return (
        a.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }) ===
        b.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" })
    );
}

export default function ScheduleHeader({
    selectedDate,
    view,
}: ScheduleHeaderProps) {
    const isToday = isSameDhakaDay(selectedDate, new Date());

    const formattedDate = selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "Asia/Dhaka",
    });

    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold text-[#0F2942]">
                    My Schedule
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage your appointments and daily patient queue.
                </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-2.5 text-sm font-medium text-[#0F2942] shadow-sm">
                <CalendarDays size={17} className="text-[#0D9488]" />
                {view === "day" && isToday && (
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                        Today
                    </span>
                )}
                <span>{formattedDate}</span>
            </div>
        </div>
    );
}
