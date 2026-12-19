import { CalendarDays, Clock, UserRound } from "lucide-react";
import {
    PageHeading,
    Panel,
    StatusBadge,
    OutlineButton,
} from "@/components/dashboard/patient/PatientUI";
import AppointmentCard from "@/components/dashboard/patient/AppointmentCard";

const appointments = [
    {
        id: "APT-001",
        doctor: "Dr. Sarah Ahmed",
        specialty: "General Dentistry",
        procedure: "Dental Cleaning",
        date: "December 24, 2026",
        time: "10:30 AM",
        duration: "45 minutes",
        status: "Confirmed",
    },
    {
        id: "APT-002",
        doctor: "Dr. James Wilson",
        specialty: "Orthodontics",
        procedure: "Orthodontic Consultation",
        date: "January 08, 2027",
        time: "02:00 PM",
        duration: "30 minutes",
        status: "Pending",
    },
];

const pastAppointments = [
    {
        id: "APT-003",
        doctor: "Dr. Sarah Ahmed",
        specialty: "General Dentistry",
        procedure: "Routine Checkup",
        date: "November 12, 2026",
        time: "11:00 AM",
        duration: "30 minutes",
        status: "Completed",
    },
];

export default function PatientAppointmentsPage() {
    return (
        <div className="space-y-7">
            <PageHeading
                title="My Appointments"
                description="Manage your upcoming visits and review your appointment history."
            />

            <div className="grid gap-4 sm:grid-cols-3">
                <Panel className="p-5">
                    <CalendarDays className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Total Appointments</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">12</h3>
                </Panel>

                <Panel className="p-5">
                    <Clock className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Upcoming</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">2</h3>
                </Panel>

                <Panel className="p-5">
                    <UserRound className="mb-3 text-teal-600" size={22} />
                    <p className="text-sm text-slate-500">Completed Visits</p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F2942]">10</h3>
                </Panel>
            </div>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-bold text-[#0F2942]">
                            Upcoming Appointments
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Your scheduled dental visits.
                        </p>
                    </div>
                    <OutlineButton>Book Appointment</OutlineButton>
                </div>

                <div className="space-y-4">
                    {appointments.map((appointment) => (
                        <AppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                        />
                    ))}
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <h2 className="mb-5 text-lg font-bold text-[#0F2942]">
                    Appointment History
                </h2>

                <div className="space-y-4">
                    {pastAppointments.map((appointment) => (
                        <AppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                        />
                    ))}
                </div>
            </Panel>
        </div>
    );
}