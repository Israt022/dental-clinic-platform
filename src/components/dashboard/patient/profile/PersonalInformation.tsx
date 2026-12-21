
import { UserRound } from "lucide-react";
import ProfileCard from "./ProfileCard";
import type { PatientProfileForm } from "@/types/patientProfile";

interface Props {
    form: PatientProfileForm;
    updateField: (name: keyof PatientProfileForm, value: string) => void;
    email: string;
}

const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function PersonalInformation({
    form,
    updateField,
    email,
}: Props) {
    return (
        <ProfileCard
            title="Personal Information"
            description="Your basic contact details."
            icon={<UserRound size={21} />}
        >
            <div className="grid gap-4 sm:grid-cols-2">
                {[
                    ["firstName", "First Name"],
                    ["lastName", "Last Name"],
                    ["phone", "Phone Number"],
                    ["dateOfBirth", "Date of Birth"],
                    ["address", "Address"],
                ].map(([name, label]) => (
                    <label
                        key={name}
                        className="text-sm font-medium text-slate-600"
                    >
                        {label}
                        <input
                            type={name === "dateOfBirth" ? "date" : "text"}
                            value={form[name as keyof PatientProfileForm] as string}
                            onChange={(e) =>
                                updateField(
                                    name as keyof PatientProfileForm,
                                    e.target.value
                                )
                            }
                            className={inputClass}
                        />
                    </label>
                ))}

                <label className="text-sm font-medium text-slate-600">
                    Email Address
                    <input
                        type="email"
                        value={email}
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-slate-50`}
                    />
                </label>

                <label className="text-sm font-medium text-slate-600">
                    Gender
                    <select
                        value={form.gender}
                        onChange={(e) => updateField("gender", e.target.value)}
                        className={inputClass}
                    >
                        <option value="">Select gender</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                        <option value="PreferNotToSay">Prefer not to say</option>
                    </select>
                </label>

                <label className="text-sm font-medium text-slate-600">
                    Blood Group
                    <select
                        value={form.bloodGroup}
                        onChange={(e) =>
                            updateField("bloodGroup", e.target.value)
                        }
                        className={inputClass}
                    >
                        <option value="">Select blood group</option>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                            (group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            )
                        )}
                    </select>
                </label>
            </div>
        </ProfileCard>
    );
}
