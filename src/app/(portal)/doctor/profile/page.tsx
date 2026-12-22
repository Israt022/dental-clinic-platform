
"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Save, UserRound } from "lucide-react";
import toast from "react-hot-toast";

import { PageHeading } from "@/components/dashboard/patient/PatientUI";

import {
    getDoctorProfile,
    updateDoctorProfile,
    uploadDoctorAvatar,
} from "@/services/doctorProfileApi";

import type {
    DoctorProfile,
    UpdateDoctorProfilePayload,
} from "@/services/doctorProfileApi";

type DoctorForm = {
    name: string;
    phone: string;
    dateOfBirth: string;
    gender: DoctorProfile["gender"];
    address: string;
};

const initialForm: DoctorForm = {
    name: "",
    phone: "",
    dateOfBirth: "",
    gender: null,
    address: "",
};

export default function DoctorProfilePage() {
    const [profile, setProfile] = useState<DoctorProfile | null>(null);
    const [form, setForm] = useState<DoctorForm>(initialForm);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    async function loadProfile() {
        try {
            setIsLoading(true);
            setError(null);

            const response = await getDoctorProfile();
            const doctor = response.data;

            setProfile(doctor);

            setForm({
                name: doctor.name || "",
                phone: doctor.phone || "",
                dateOfBirth: doctor.dateOfBirth
                    ? doctor.dateOfBirth.slice(0, 10)
                    : "",
                gender: doctor.gender,
                address: doctor.address || "",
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

    function updateField<K extends keyof DoctorForm>(
        name: K,
        value: DoctorForm[K]
    ) {
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    }

    async function handleSave() {
        if (!form.name.trim()) {
            toast.error("Please enter your name.");
            return;
        }

        const payload: UpdateDoctorProfilePayload = {
            name: form.name.trim(),
            phone: form.phone.trim() || null,
            dateOfBirth: form.dateOfBirth || null,
            gender: form.gender,
            address: form.address.trim() || null,
        };

        try {
            setIsSaving(true);

            const response = await updateDoctorProfile(payload);

            if (response.success) {
                setProfile(response.data);

                setForm({
                    name: response.data.name || "",
                    phone: response.data.phone || "",
                    dateOfBirth: response.data.dateOfBirth
                        ? response.data.dateOfBirth.slice(0, 10)
                        : "",
                    gender: response.data.gender,
                    address: response.data.address || "",
                });
                window.dispatchEvent(new Event("profile-updated"));
                toast.success("Profile updated successfully.");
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

    async function handleAvatarChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = event.target.files?.[0];

        if (!file) return;

        try {
            setIsUploading(true);

            const response = await uploadDoctorAvatar(file);

            setProfile(response.data);
            window.dispatchEvent(new Event("profile-updated"));
            toast.success("Profile photo updated successfully.");
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to upload profile photo."
            );
        } finally {
            setIsUploading(false);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-6">
                <PageHeading
                    title="My Profile"
                    description="Manage your professional account information."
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
                    description="Manage your professional account information."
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

    return (
        <div className="space-y-7">
            <PageHeading
                title="My Profile"
                description="Manage your personal and professional account information."
            />

            {/* Profile Header */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-24 shrink-0">
                        {profile.avatar ? (
                            <img
                                src={profile.avatar}
                                alt={profile.name}
                                className="h-24 w-24 rounded-full border-4 border-slate-100 object-cover"
                            />
                        ) : (
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                                <UserRound size={38} />
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            aria-label="Change profile photo"
                            className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60"
                        >
                            <Camera size={16} />
                        </button>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleAvatarChange}
                            className="hidden"
                        />
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-xl font-bold text-[#0F2942]">
                            {profile.name}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {profile.email || "No email available"}
                        </p>

                        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                            Dentist
                        </p>

                        {isUploading && (
                            <p className="mt-2 text-xs text-teal-700">
                                Uploading profile photo...
                            </p>
                        )}

                        <p className="mt-2 text-xs text-slate-400">
                            JPG, PNG or WebP
                        </p>
                    </div>
                </div>
            </section>

            {/* Personal Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-[#0F2942]">
                        Personal Information
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Update your basic personal details.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) =>
                                updateField("name", e.target.value)
                            }
                            placeholder="Enter your full name"
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={profile.email || ""}
                            disabled
                            className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) =>
                                updateField("phone", e.target.value)
                            }
                            placeholder="Enter your phone number"
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Date of Birth
                        </label>
                        <input
                            type="date"
                            value={form.dateOfBirth}
                            onChange={(e) =>
                                updateField("dateOfBirth", e.target.value)
                            }
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Gender
                        </label>
                        <select
                            value={form.gender || ""}
                            onChange={(e) =>
                                updateField(
                                    "gender",
                                    (e.target.value || null) as DoctorProfile["gender"]
                                )
                            }
                            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="PreferNotToSay">
                                Prefer not to say
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Doctor ID
                        </label>
                        <input
                            type="text"
                            value={profile.id}
                            disabled
                            className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Address
                        </label>
                        <textarea
                            rows={3}
                            value={form.address}
                            onChange={(e) =>
                                updateField("address", e.target.value)
                            }
                            placeholder="Enter your address"
                            className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>
                </div>
            </section>

            {/* Save Changes */}
            <div className="flex justify-end">
                <button
                    type="button"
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
