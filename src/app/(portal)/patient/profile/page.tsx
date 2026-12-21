
"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";

import { PageHeading } from "@/components/dashboard/patient/PatientUI";

import ProfileHeader from "@/components/dashboard/patient/profile/ProfileHeader";
import PersonalInformation from "@/components/dashboard/patient/profile/PersonalInformation";
import MedicalInformation from "@/components/dashboard/patient/profile/MedicalInformation";
import EmergencyContact from "@/components/dashboard/patient/profile/EmergencyContact";
import NotificationPreferences from "@/components/dashboard/patient/profile/NotificationPreferences";

import {
    getPatientProfile,
    updatePatientProfile as savePatientProfile,
    uploadPatientAvatar,
} from "@/services/patientProfileApi";


import type {
    PatientProfile,
    PatientProfileForm,
    UpdatePatientProfilePayload,
} from "@/types/patientProfile";

const initialForm: PatientProfileForm = {
    firstName: "",
    lastName: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    address: "",
    emergencyName: "",
    emergencyPhone: "",
    allergies: "",
    conditions: "",
    medications: "",
    dentalAnxiety: "",
    reminderEmail: true,
    reminderSms: true,
    reminderWhatsapp: true,
};

export default function PatientProfilePage() {
    const [form, setForm] = useState<PatientProfileForm>(initialForm);
    const [profile, setProfile] = useState<PatientProfile | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function loadProfile() {
        try {
            setIsLoading(true);
            setError(null);

            const response = await getPatientProfile();
            const patient = response.data;

            setProfile(patient);

            const nameParts = (patient.name || "").trim().split(/\s+/);

            setForm({
                firstName: nameParts[0] || "",
                lastName: nameParts.slice(1).join(" "),
                phone: patient.phone || "",
                dateOfBirth: patient.dateOfBirth
                    ? patient.dateOfBirth.slice(0, 10)
                    : "",
                gender: patient.gender || "",
                bloodGroup: patient.bloodGroup || "",
                address: patient.address || "",
                emergencyName: patient.emergencyContactName || "",
                emergencyPhone: patient.emergencyContactPhone || "",
                allergies: patient.medicalIntake?.drugAllergies || "",
                conditions: patient.medicalIntake?.chronicConditions || "",
                medications: patient.medicalIntake?.currentMedications || "",
                dentalAnxiety:
                    patient.medicalIntake?.dentalAnxietyLevel || "",
                reminderEmail: patient.reminderEmail,
                reminderSms: patient.reminderSms,
                reminderWhatsapp: patient.reminderWhatsapp,
            });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load your profile."
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        void loadProfile();
    }, []);

    function updateField(name: keyof PatientProfileForm, value: string) {
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    function updateReminder(
        name: "reminderEmail" | "reminderSms" | "reminderWhatsapp",
        value: boolean
    ) {
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    async function handleSave() {
        if (!profile) return;

        const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`
            .trim()
            .replace(/\s+/g, " ");

        if (!fullName) {
            toast.error("Please enter your name.");
            return;
        }

        const payload: UpdatePatientProfilePayload = {
            name: fullName,
            phone: form.phone.trim(),
            gender: form.gender || undefined,
            bloodGroup: form.bloodGroup || undefined,
            address: form.address,
            emergencyContactName: form.emergencyName,
            emergencyContactPhone: form.emergencyPhone,
            reminderEmail: form.reminderEmail,
            reminderSms: form.reminderSms,
            reminderWhatsapp: form.reminderWhatsapp,
            medicalIntake: {
                drugAllergies: form.allergies,
                chronicConditions: form.conditions,
                currentMedications: form.medications,
                dentalAnxietyLevel: form.dentalAnxiety || null,
            },
        };

        if (form.dateOfBirth) {
            payload.dateOfBirth = form.dateOfBirth;
        }

        try {
            setIsSaving(true);

            const response = await savePatientProfile(payload);

            if (response.success) {
                setProfile(response.data);
                toast.success("Profile updated successfully.");
                await loadProfile();
            } else {
                toast.error(response.message || "Failed to update profile.");
            }
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to update profile."
            );
        } finally {
            setIsSaving(false);
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-6">
                <PageHeading
                    title="My Profile"
                    description="Manage your personal information, medical details, and preferences."
                />

                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                    Loading profile...
                </div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="space-y-6">
                <PageHeading
                    title="My Profile"
                    description="Manage your personal information, medical details, and preferences."
                />

                <div className="rounded-xl border border-red-100 bg-white p-8 text-center">
                    <p className="text-sm text-red-600">
                        {error || "Unable to load your profile."}
                    </p>

                    <button
                        onClick={() => void loadProfile()}
                        className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    async function handleAvatarChange(file: File) {
        try {
            toast.loading("Uploading profile photo...", {
                id: "avatar-upload",
            });

            const response = await uploadPatientAvatar(file);

            setProfile(response.data);

            toast.success("Profile photo updated successfully.", {
                id: "avatar-upload",
            });
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to upload profile photo.",
                { id: "avatar-upload" }
            );
        }
    }

    const fullName = `${form.firstName} ${form.lastName}`.trim();

    return (
        <div className="space-y-7">
            <PageHeading
                title="My Profile"
                description="Manage your personal information, medical details, and preferences."
            />

            <ProfileHeader
                name={fullName}
                patientId={profile.id}
                avatar={profile.avatar}
                onAvatarChange={handleAvatarChange}
            />

            <PersonalInformation
                form={form}
                updateField={updateField}
                email={profile.email || ""}
            />

            <MedicalInformation
                form={form}
                updateField={updateField}
            />

            <EmergencyContact
                form={form}
                updateField={updateField}
            />

            <NotificationPreferences
                form={form}
                updateReminder={updateReminder}
            />

            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <Save size={17} />
                    {isSaving ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </div>
    );
}
