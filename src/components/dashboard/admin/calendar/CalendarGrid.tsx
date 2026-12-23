
import type {
    CalendarAppointment,
    CalendarChair,
    CalendarScheduleData,
} from "./calendar.types";

import {
    CALENDAR_ROW_HEIGHT,
    getCalendarSlots,
    formatCalendarTime,
    getMinutes,
    STATUS_LABELS,
    STATUS_STYLES,
} from "./calendar.data";

import CalendarAppointmentCard from "./CalendarAppointmentCard";

interface Props {
    appointments: CalendarAppointment[];
    chairs: CalendarChair[];
    schedule: CalendarScheduleData | null;
    onAppointmentClick: (appointment: CalendarAppointment) => void;
}

export default function CalendarGrid({
    appointments,
    chairs,
    schedule,
    onAppointmentClick,
}: Props) {
    const startMinute = schedule?.startMinute;
    const endMinute = schedule?.endMinute;

    const activeChairs = chairs.filter((chair) => chair.isActive);

    const slots =
        startMinute !== null &&
            startMinute !== undefined &&
            endMinute !== null &&
            endMinute !== undefined
            ? getCalendarSlots(startMinute, endMinute)
            : [];

    const hasSchedule = slots.length > 0;

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-4">
                <h3 className="font-semibold text-navy">Daily Schedule</h3>

                <p className="mt-1 text-xs text-slate-500">
                    {hasSchedule
                        ? `15-minute intervals · ${formatCalendarTime(startMinute!)} – ${formatCalendarTime(endMinute!)}`
                        : "No working schedule available for this date"}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {Object.entries(STATUS_LABELS)
                        .filter(([status]) => status !== "PendingLock")
                        .map(([status, label]) => (
                            <div key={status} className="flex items-center gap-2">
                                <span
                                    className={`h-2.5 w-2.5 rounded-full ${STATUS_STYLES[
                                        status as keyof typeof STATUS_STYLES
                                    ].split(" ")[1]
                                        }`}
                                />
                                <span className="text-xs text-slate-600">
                                    {label}
                                </span>
                            </div>
                        ))}
                </div>
            </div>

            {schedule && schedule.doctors.length > 0 && (
                <div className="border-b border-slate-200 bg-slate-50/70 p-4">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Doctor Daily Schedule
                    </h4>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {schedule.doctors.map((doctor) => (
                            <div
                                key={doctor.id}
                                className="rounded-lg border border-slate-200 bg-white p-3"
                            >
                                <p className="text-sm font-semibold text-navy">
                                    {doctor.name}
                                </p>

                                {doctor.schedules.length === 0 ? (
                                    <p className="mt-1 text-xs text-slate-500">
                                        No shift scheduled
                                    </p>
                                ) : (
                                    doctor.schedules.map((shift) => (
                                        <div key={shift.id} className="mt-2">
                                            <p className="text-xs text-slate-600">
                                                {formatCalendarTime(shift.startMinute)}
                                                {" – "}
                                                {formatCalendarTime(shift.endMinute)}
                                            </p>

                                            {shift.breaks.map((breakItem) => (
                                                <p
                                                    key={breakItem.id}
                                                    className="mt-1 text-xs text-amber-700"
                                                >
                                                    Break:{" "}
                                                    {formatCalendarTime(breakItem.startMinute)}
                                                    {" – "}
                                                    {formatCalendarTime(breakItem.endMinute)}
                                                </p>
                                            ))}
                                        </div>
                                    ))
                                )}

                                {doctor.leaves.map((leave, index) => (
                                    <p
                                        key={`${doctor.id}-leave-${index}`}
                                        className="mt-1 text-xs text-red-600"
                                    >
                                        Leave:{" "}
                                        {new Date(leave.startAt).toLocaleTimeString(
                                            "en-US",
                                            { hour: "2-digit", minute: "2-digit" }
                                        )}
                                        {" – "}
                                        {new Date(leave.endAt).toLocaleTimeString(
                                            "en-US",
                                            { hour: "2-digit", minute: "2-digit" }
                                        )}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeChairs.length === 0 ? (
                <div className="p-12 text-center">
                    <p className="font-medium text-navy">
                        No active chairs found.
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Add chairs to this branch using Manage Chairs.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <div
                        className="min-w-max"
                        style={{
                            width: `${76 + activeChairs.length * 200}px`,
                        }}
                    >
                        <div
                            className="sticky top-0 z-10 grid border-b border-slate-200 bg-slate-50"
                            style={{
                                gridTemplateColumns: `76px repeat(${activeChairs.length}, minmax(200px, 1fr))`,
                            }}
                        >
                            <div className="p-3 text-xs font-semibold text-slate-500">
                                TIME
                            </div>

                            {activeChairs.map((chair) => (
                                <div
                                    key={chair.id}
                                    className="border-l border-slate-200 p-3 text-center"
                                >
                                    <p className="text-sm font-semibold text-navy">
                                        {chair.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {chair.code}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div
                            className="grid"
                            style={{
                                gridTemplateColumns: `76px repeat(${activeChairs.length}, minmax(200px, 1fr))`,
                            }}
                        >
                            <div>
                                {slots.map((slot, index) => (
                                    <div
                                        key={`${slot}-${index}`}
                                        className="border-b border-slate-100 pr-2 text-right text-[10px] text-slate-400"
                                        style={{ height: CALENDAR_ROW_HEIGHT }}
                                    >
                                        {slot.endsWith("00 AM") ||
                                            slot.endsWith("00 PM")
                                            ? slot
                                            : ""}
                                    </div>
                                ))}
                            </div>

                            {activeChairs.map((chair) => (
                                <div
                                    key={chair.id}
                                    className="relative border-l border-slate-200"
                                    style={{
                                        height: Math.max(
                                            slots.length * CALENDAR_ROW_HEIGHT,
                                            100
                                        ),
                                    }}
                                >
                                    {slots.map((slot, index) => (
                                        <div
                                            key={`${slot}-${index}`}
                                            className="border-b border-slate-100"
                                            style={{
                                                height: CALENDAR_ROW_HEIGHT,
                                            }}
                                        />
                                    ))}

                                    {/* No schedule overlay */}
                                    {!hasSchedule && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/70 p-3 text-center">
                                            <p className="text-xs text-slate-500">
                                                No dentist working schedule
                                            </p>
                                        </div>
                                    )}

                                    {/* Appointment cards */}
                                    {hasSchedule &&
                                        appointments
                                            .filter(
                                                (appointment) => appointment.chairId === chair.id
                                            )
                                            .map((appointment) => (
                                                <CalendarAppointmentCard
                                                    key={appointment.id}
                                                    appointment={appointment}
                                                    startMinute={startMinute!}
                                                    onClick={onAppointmentClick}
                                                />
                                            ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
