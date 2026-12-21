
import { Bell } from "lucide-react";
import ProfileCard from "./ProfileCard";
import type { PatientProfileForm } from "@/types/patientProfile";

interface Props {
    form: PatientProfileForm;
    updateReminder: (
        name: "reminderEmail" | "reminderSms" | "reminderWhatsapp",
        value: boolean
    ) => void;
}

export default function NotificationPreferences({
    form,
    updateReminder,
}: Props) {
    const options = [
        ["reminderEmail", "Email Notifications"],
        ["reminderSms", "SMS Notifications"],
        ["reminderWhatsapp", "WhatsApp Notifications"],
    ] as const;

    return (
        <ProfileCard
            title="Notification Preferences"
            description="Choose which notifications you want to receive."
            icon={<Bell size={21} />}
        >
            <div className="space-y-4">
                {options.map(([key, label]) => (
                    <label
                        key={key}
                        className="flex items-center justify-between gap-4"
                    >
                        <span className="text-sm text-slate-700">{label}</span>

                        <input
                            type="checkbox"
                            checked={form[key]}
                            onChange={(e) =>
                                updateReminder(key, e.target.checked)
                            }
                            className="h-4 w-4 accent-teal-700"
                        />
                    </label>
                ))}
            </div>
        </ProfileCard>
    );
}
