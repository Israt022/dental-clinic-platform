
import { HeartPulse } from "lucide-react";
import ProfileCard from "./ProfileCard";
import type { PatientProfileForm } from "@/types/patientProfile";

interface Props {
    form: PatientProfileForm;
    updateField: (name: keyof PatientProfileForm, value: string) => void;
}

const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function MedicalInformation({
    form,
    updateField,
}: Props) {
    return (
        <ProfileCard
            title="Medical Information"
            description="Help your dentist understand your medical history."
            icon={<HeartPulse size={21} />}
        >
            <div className="grid gap-4 sm:grid-cols-2">
                {[
                    ["allergies", "Allergies"],
                    ["conditions", "Chronic Conditions"],
                    ["medications", "Current Medications"],
                ].map(([name, label]) => (
                    <label
                        key={name}
                        className="text-sm font-medium text-slate-600"
                    >
                        {label}
                        <textarea
                            rows={3}
                            value={form[name as keyof PatientProfileForm] as string}
                            onChange={(e) =>
                                updateField(
                                    name as keyof PatientProfileForm,
                                    e.target.value
                                )
                            }
                            className={inputClass}
                            placeholder={`Enter ${label.toLowerCase()}`}
                        />
                    </label>
                ))}

                <label className="text-sm font-medium text-slate-600">
                    Dental Anxiety
                    <select
                        value={form.dentalAnxiety}
                        onChange={(e) =>
                            updateField("dentalAnxiety", e.target.value)
                        }
                        className={inputClass}
                    >
                        <option value="">Not specified</option>
                        <option value="Low">Low</option>
                        <option value="Moderate">Moderate</option>
                        <option value="High">High</option>
                    </select>
                </label>
            </div>
        </ProfileCard>
    );
}
