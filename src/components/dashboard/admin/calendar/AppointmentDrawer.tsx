
// "use client";

// import { useState } from "react";
// import { X, LoaderCircle } from "lucide-react";
// import { toast } from "react-hot-toast";
// import { createGuestBooking } from "@/services/appointments";
// import type { AppointmentDrawerProps } from "./calendar.types";

// export default function AppointmentDrawer({
//     open,
//     onClose,
//     doctors,
//     selectedDate,
//     onCreated,
// }: AppointmentDrawerProps) {
//     const [loading, setLoading] = useState(false);
//     const [form, setForm] = useState({
//         name: "",
//         email: "",
//         phone: "",
//         dentistId: "",
//         time: "09:00",
//         reason: "",
//     });

//     if (!open) return null;

//     const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//         event.preventDefault();

//         if (!form.dentistId) {
//             toast.error("Please select a dentist.");
//             return;
//         }

//         setLoading(true);

//         try {
//             await createGuestBooking({
//                 name: form.name.trim(),
//                 email: form.email.trim(),
//                 phone: form.phone.trim(),
//                 dentistId: form.dentistId,
//                 appointmentDate: `${selectedDate}T${form.time}:00`,
//                 reason: form.reason.trim(),
//             });

//             toast.success("Appointment created successfully.");
//             onCreated();
//             onClose();
//             setForm({
//                 name: "",
//                 email: "",
//                 phone: "",
//                 dentistId: "",
//                 time: "09:00",
//                 reason: "",
//             });
//         } catch (error) {
//             toast.error(
//                 error instanceof Error
//                     ? error.message
//                     : "Failed to create appointment."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     const inputClass =
//         "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-600";

//     return (
//         <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
//             <button
//                 type="button"
//                 className="absolute inset-0 cursor-default"
//                 onClick={onClose}
//                 aria-label="Close drawer"
//             />

//             <div className="relative flex h-full w-full max-w-lg flex-col bg-white shadow-xl">
//                 <div className="flex items-center justify-between border-b border-slate-200 p-5">
//                     <div>
//                         <h2 className="text-lg font-bold text-navy">
//                             New Appointment
//                         </h2>
//                         <p className="mt-1 text-xs text-slate-500">
//                             Create a guest appointment.
//                         </p>
//                     </div>

//                     <button
//                         onClick={onClose}
//                         className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
//                     >
//                         <X size={20} />
//                     </button>
//                 </div>

//                 <form
//                     onSubmit={handleSubmit}
//                     className="flex-1 space-y-4 overflow-y-auto p-5"
//                 >
//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Patient Name *
//                         </label>
//                         <input
//                             required
//                             value={form.name}
//                             onChange={(e) =>
//                                 setForm({ ...form, name: e.target.value })
//                             }
//                             className={inputClass}
//                             placeholder="Enter patient name"
//                         />
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Email *
//                         </label>
//                         <input
//                             required
//                             type="email"
//                             value={form.email}
//                             onChange={(e) =>
//                                 setForm({ ...form, email: e.target.value })
//                             }
//                             className={inputClass}
//                             placeholder="patient@example.com"
//                         />
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Phone *
//                         </label>
//                         <input
//                             required
//                             value={form.phone}
//                             onChange={(e) =>
//                                 setForm({ ...form, phone: e.target.value })
//                             }
//                             className={inputClass}
//                             placeholder="Patient phone number"
//                         />
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Dentist *
//                         </label>
//                         <select
//                             required
//                             value={form.dentistId}
//                             onChange={(e) =>
//                                 setForm({ ...form, dentistId: e.target.value })
//                             }
//                             className={inputClass}
//                         >
//                             <option value="">Select dentist</option>
//                             {doctors.map((doctor) => (
//                                 <option key={doctor.id} value={doctor.id}>
//                                     {doctor.name}
//                                 </option>
//                             ))}
//                         </select>
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Appointment Date
//                         </label>
//                         <input
//                             type="date"
//                             readOnly
//                             value={selectedDate}
//                             className={`${inputClass} bg-slate-50`}
//                         />
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Appointment Time *
//                         </label>
//                         <input
//                             required
//                             type="time"
//                             value={form.time}
//                             onChange={(e) =>
//                                 setForm({ ...form, time: e.target.value })
//                             }
//                             className={inputClass}
//                         />
//                     </div>

//                     <div>
//                         <label className="mb-1.5 block text-sm font-medium text-navy">
//                             Reason for Visit
//                         </label>
//                         <textarea
//                             rows={3}
//                             value={form.reason}
//                             onChange={(e) =>
//                                 setForm({ ...form, reason: e.target.value })
//                             }
//                             className={inputClass}
//                             placeholder="Describe the patient's concern..."
//                         />
//                     </div>

//                     <div className="sticky bottom-0 flex gap-3 border-t border-slate-200 bg-white pt-4">
//                         <button
//                             type="button"
//                             onClick={onClose}
//                             className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={loading}
//                             className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
//                         >
//                             {loading && (
//                                 <LoaderCircle size={16} className="animate-spin" />
//                             )}
//                             Create Appointment
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }
import type { AppointmentDrawerProps } from "./calendar.types";

export default function AppointmentDrawer(
    _props: AppointmentDrawerProps
) {
    return null;
}