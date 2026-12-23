
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { CalendarBranch, CalendarChair, CalendarDoctor } from "./calendar.types";
import CalendarFilters from "./CalendarFilters";

interface Props {
    date: Date;
    activeTab: "calendar" | "waiting";
    waitingCount: number;
    search: string;
    branches: CalendarBranch[];
    doctors: CalendarDoctor[];
    chairs: CalendarChair[];
    branchId: string;
    dentistId: string;
    chairId: string;
    onDateChange: (days: number) => void;
    onToday: () => void;
    onTabChange: (tab: "calendar" | "waiting") => void;
    onSearchChange: (value: string) => void;
    onBranchChange: (value: string) => void;
    onDoctorChange: (value: string) => void;
    onChairChange: (value: string) => void;
}

export default function CalendarToolbar(props: Props) {
    const {
        date,
        activeTab,
        waitingCount,
        search,
        onDateChange,
        onToday,
        onTabChange,
        onSearchChange,
    } = props;

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-lg border border-slate-200">
                        <button
                            onClick={() => onDateChange(-1)}
                            className="p-2.5 hover:bg-slate-50"
                            aria-label="Previous day"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={onToday}
                            className="border-x border-slate-200 px-3 py-2 text-sm font-semibold text-navy"
                        >
                            Today
                        </button>
                        <button
                            onClick={() => onDateChange(1)}
                            className="p-2.5 hover:bg-slate-50"
                            aria-label="Next day"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>

                    <h2 className="text-sm font-semibold text-navy">
                        {date.toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                        })}
                    </h2>
                </div>

                <CalendarFilters
                    branches={props.branches}
                    doctors={props.doctors}
                    chairs={props.chairs}
                    branchId={props.branchId}
                    dentistId={props.dentistId}
                    chairId={props.chairId}
                    onBranchChange={props.onBranchChange}
                    onDoctorChange={props.onDoctorChange}
                    onChairChange={props.onChairChange}
                />
            </div>

            <div className="mt-5 flex flex-col justify-between gap-3 border-b border-slate-200 sm:flex-row sm:items-center">
                <div className="flex gap-5">
                    <button
                        onClick={() => onTabChange("calendar")}
                        className={`border-b-2 pb-3 text-sm font-semibold ${activeTab === "calendar"
                                ? "border-teal-700 text-teal-700"
                                : "border-transparent text-slate-500"
                            }`}
                    >
                        Calendar View
                    </button>

                    <button
                        onClick={() => onTabChange("waiting")}
                        className={`border-b-2 pb-3 text-sm font-semibold ${activeTab === "waiting"
                                ? "border-teal-700 text-teal-700"
                                : "border-transparent text-slate-500"
                            }`}
                    >
                        Waiting Room ({waitingCount})
                    </button>
                </div>

                {activeTab === "calendar" && (
                    <div className="relative mb-2 sm:mb-0">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Search patient..."
                            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-600 sm:w-56"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
