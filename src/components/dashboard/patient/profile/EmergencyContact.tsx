
import { ShieldCheck } from "lucide-react";
import ProfileCard from "./ProfileCard";
import type { PatientProfileForm } from "@/types/patientProfile";

interface Props {
    form: PatientProfileForm;
    updateField: (name: keyof PatientProfileForm, value: string) => void;
}

const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function EmergencyContact({
    form,
    updateField,
}: Props) {
    return (
        <ProfileCard
            title="Emergency Contact"
            description="Contact information for emergencies."
            icon={<ShieldCheck size={21} />}
        >
            <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-600">
                    Contact Name
                    <input
                        value={form.emergencyName}
                        onChange={(e) =>
                            updateField("emergencyName", e.target.value)
                        }
                        className={inputClass}
                    />
                </label>

                <label className="text-sm font-medium text-slate-600">
                    Contact Phone
                    <input
                        value={form.emergencyPhone}
                        onChange={(e) =>
                            updateField("emergencyPhone", e.target.value)
                        }
                        className={inputClass}
                    />
                </label>
            </div>
        </ProfileCard>
    );
}
