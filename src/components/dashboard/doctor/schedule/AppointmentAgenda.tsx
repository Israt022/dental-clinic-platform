import AppointmentRow, {
    type AppointmentRowData,
} from "./AppointmentRow";

interface AppointmentAgendaProps {
    appointments: AppointmentRowData[];
    busyId?: string | null;
    onStartConsultation: (appointment: AppointmentRowData) => void;
    onMarkCompleted?: (appointment: AppointmentRowData) => void;
    onBookFollowUp?: (appointment: AppointmentRowData) => void;
}

export default function AppointmentAgenda({
    appointments,
    busyId,
    onStartConsultation,
    onMarkCompleted,
    onBookFollowUp,
}: AppointmentAgendaProps) {
    if (appointments.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-12 text-center">
                <p className="font-semibold text-[#0F2942]">
                    No appointments scheduled
                </p>
                <p className="mt-1 text-sm text-gray-500">
                    There are no appointments for this date.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {appointments.map((appointment) => (
                <AppointmentRow
                    key={appointment.id}
                    appointment={appointment}
                    busyId={busyId}
                    onStartConsultation={onStartConsultation}
                    onMarkCompleted={onMarkCompleted}
                    onBookFollowUp={onBookFollowUp}
                />
            ))}
        </div>
    );
}