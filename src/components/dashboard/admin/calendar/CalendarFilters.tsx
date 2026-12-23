
import type {
    CalendarBranch,
    CalendarChair,
    CalendarDoctor,
} from "./calendar.types";

interface Props {
    branches: CalendarBranch[];
    doctors: CalendarDoctor[];
    chairs: CalendarChair[];
    branchId: string;
    dentistId: string;
    chairId: string;
    onBranchChange: (value: string) => void;
    onDoctorChange: (value: string) => void;
    onChairChange: (value: string) => void;
}

const selectClass =
    "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-teal-600";

export default function CalendarFilters({
    branches,
    doctors,
    chairs,
    branchId,
    dentistId,
    chairId,
    onBranchChange,
    onDoctorChange,
    onChairChange,
}: Props) {
    return (
        <div className="flex flex-wrap gap-2">
            <select
                value={branchId}
                onChange={(e) => onBranchChange(e.target.value)}
                className={selectClass}
            >
                <option value="">All Branches</option>
                {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                        {branch.name}
                    </option>
                ))}
            </select>

            <select
                value={dentistId}
                onChange={(e) => onDoctorChange(e.target.value)}
                className={selectClass}
            >
                <option value="">All Doctors</option>
                {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                        {doctor.name}
                    </option>
                ))}
            </select>

            <select
                value={chairId}
                onChange={(e) => onChairChange(e.target.value)}
                className={selectClass}
            >
                <option value="">All Chairs</option>
                {chairs.map((chair) => (
                    <option key={chair.id} value={chair.id}>
                        {chair.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
