"use client";

interface WeekViewProps {
    selectedDate: Date;
    appointments: {
        appointmentDate: string;
    }[];
    onDateSelect: (date: Date) => void;
}

export default function WeekView({
    selectedDate,
    appointments,
    onDateSelect,
}: WeekViewProps) {
    const startOfWeek = new Date(selectedDate);
    const day = startOfWeek.getDay();

    startOfWeek.setDate(startOfWeek.getDate() - day);

    const weekDays = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + index);

        return date;
    });

    const getDateCount = (date: Date) =>
        appointments.filter((appointment) => {
            const appointmentDate = new Date(appointment.appointmentDate);

            return (
                appointmentDate.getFullYear() === date.getFullYear() &&
                appointmentDate.getMonth() === date.getMonth() &&
                appointmentDate.getDate() === date.getDate()
            );
        }).length;

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {weekDays.map((date) => {
                const isSelected =
                    date.toDateString() === selectedDate.toDateString();

                const isToday =
                    date.toDateString() === new Date().toDateString();

                return (
                    <button
                        key={date.toISOString()}
                        onClick={() => onDateSelect(date)}
                        className={`rounded-xl border p-4 text-left transition ${isSelected
                                ? "border-[#0D9488] bg-teal-50"
                                : "border-gray-100 bg-white hover:border-teal-200"
                            }`}
                    >
                        <p className="text-xs font-medium text-gray-500">
                            {date.toLocaleDateString("en-US", {
                                weekday: "short",
                            })}
                        </p>

                        <p className="mt-2 text-xl font-bold text-[#0F2942]">
                            {date.getDate()}
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            {getDateCount(date)} appointments
                        </p>

                        {isToday && (
                            <span className="mt-2 inline-block rounded-full bg-teal-100 px-2 py-1 text-[10px] font-semibold text-teal-700">
                                Today
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}