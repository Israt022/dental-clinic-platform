
import { Armchair } from "lucide-react";

interface Props {
    onManageChairs: () => void;
}

export default function CalendarHeader({
    onManageChairs,
}: Props) {
    return (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-2xl font-bold text-navy">
                    Clinic Calendar
                </h1>
                <p className="mt-1 text-sm text-navy-muted">
                    Manage patient appointments, doctors and chairs.
                </p>
            </div>

            <button
                onClick={onManageChairs}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-navy hover:bg-slate-50"
            >
                <Armchair size={17} />
                Manage Chairs
            </button>
        </div>
    );
}
