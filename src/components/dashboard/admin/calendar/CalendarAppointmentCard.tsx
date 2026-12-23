
import type { CalendarAppointment } from "./calendar.types";
import {
    STATUS_LABELS,
    STATUS_STYLES,
    getAppointmentDuration,
    getMinutes,
} from "./calendar.data";

interface Props {
    appointment: CalendarAppointment;
    startMinute: number;
    onClick: (appointment: CalendarAppointment) => void;
}

export default function CalendarAppointmentCard({
    appointment,
    startMinute,
    onClick,
}: Props) {
    const offset = getMinutes(appointment.appointmentDate) - startMinute;
    const duration = getAppointmentDuration(
        appointment.appointmentDate,
        appointment.appointmentEnd
    );

    const top = (offset / 15) * 24;
    const height = (duration / 15) * 24;

    return (
        <button
            type="button"
            onClick={() => onClick(appointment)}
            title={`${appointment.patientName} · ${appointment.serviceName}`}
            className={`absolute left-1 right-1 z-[1] overflow-hidden rounded-md border p-2 text-left transition hover:z-10 hover:shadow-md ${STATUS_STYLES[appointment.status]}`}
            style={{
                top,
                height: Math.max(height - 2, 24),
            }}
        >
            <p className="truncate text-xs font-bold">
                {appointment.patientName}
            </p>
            <p className="mt-1 truncate text-[10px]">
                {new Date(appointment.appointmentDate).toLocaleTimeString(
                    "en-US",
                    { hour: "2-digit", minute: "2-digit" }
                )}
                {" · "}
                {appointment.serviceName}
            </p>
            <p className="truncate text-[10px]">
                {appointment.dentistName}
            </p>
            <p className="mt-1 truncate text-[9px] font-semibold">
                {STATUS_LABELS[appointment.status]}
            </p>
        </button>
    );
}
