
import { ClipboardList } from "lucide-react";

export default function PlansHeader() {
    return (
        <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <ClipboardList className="size-5" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-navy sm:text-2xl">
                    Treatment Plans & Digital Rx
                </h1>
                <p className="mt-1 text-xs text-navy-muted">
                    Manage treatment plans, prescriptions and post-operative care.
                </p>
            </div>
        </div>
    );
}
