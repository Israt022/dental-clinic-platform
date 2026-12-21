"use client";

import { useState } from "react";
import {
    UserRound,
    HeartPulse,
    ShieldCheck,
    Bell,
    Save,
} from "lucide-react";
import { PageHeading, Panel } from "@/components/dashboard/patient/PatientUI";

export default function PatientProfilePage() {
    const [form, setForm] = useState({
        firstName: "Israt",
        lastName: "Jahan",
        email: "israt@example.com",
        phone: "+880 1XXXXXXXXX",
        dateOfBirth: "2003-05-15",
        gender: "Female",
        bloodGroup: "B+",
        address: "Cumilla, Bangladesh",
        emergencyName: "Family Contact",
        emergencyPhone: "+880 1XXXXXXXXX",
        allergies: "No known allergies",
        conditions: "",
        medications: "",
        dentalAnxiety: "No",
    });

    const [reminders, setReminders] = useState({
        email: true,
        sms: true,
        appointment: true,
        payment: true,
    });

    function updateField(name: string, value: string) {
        setForm((current) => ({ ...current, [name]: value }));
    }

    const inputClass =
        "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

    return (
        <div className="space-y-7">
            <PageHeading
                title="My Profile"
                description="Manage your personal information, medical details, and preferences."
            />

            <Panel className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                        <UserRound size={30} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#0F2942]">
                            {form.firstName} {form.lastName}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Patient · Patient ID: PT-2026-001
                        </p>
                    </div>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <UserRound className="text-teal-700" size={21} />
                    <div>
                        <h2 className="font-bold text-[#0F2942]">Personal Information</h2>
                        <p className="text-sm text-slate-500">Your basic contact details.</p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        ["firstName", "First Name"],
                        ["lastName", "Last Name"],
                        ["email", "Email Address"],
                        ["phone", "Phone Number"],
                        ["dateOfBirth", "Date of Birth"],
                        ["address", "Address"],
                    ].map(([name, label]) => (
                        <label key={name} className="text-sm font-medium text-slate-600">
                            {label}
                            <input
                                type={name === "dateOfBirth" ? "date" : "text"}
                                value={form[name as keyof typeof form]}
                                onChange={(e) => updateField(name, e.target.value)}
                                className={inputClass}
                            />
                        </label>
                    ))}

                    <label className="text-sm font-medium text-slate-600">
                        Gender
                        <select
                            value={form.gender}
                            onChange={(e) => updateField("gender", e.target.value)}
                            className={inputClass}
                        >
                            <option>Female</option>
                            <option>Male</option>
                            <option>Other</option>
                            <option>Prefer not to say</option>
                        </select>
                    </label>

                    <label className="text-sm font-medium text-slate-600">
                        Blood Group
                        <select
                            value={form.bloodGroup}
                            onChange={(e) => updateField("bloodGroup", e.target.value)}
                            className={inputClass}
                        >
                            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
                                <option key={group}>{group}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <HeartPulse className="text-teal-700" size={21} />
                    <div>
                        <h2 className="font-bold text-[#0F2942]">Medical Information</h2>
                        <p className="text-sm text-slate-500">
                            Help your dentist understand your medical history.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        ["allergies", "Allergies"],
                        ["conditions", "Chronic Conditions"],
                        ["medications", "Current Medications"],
                    ].map(([name, label]) => (
                        <label key={name} className="text-sm font-medium text-slate-600">
                            {label}
                            <textarea
                                rows={3}
                                value={form[name as keyof typeof form]}
                                onChange={(e) => updateField(name, e.target.value)}
                                className={inputClass}
                                placeholder={`Enter ${label.toLowerCase()}`}
                            />
                        </label>
                    ))}

                    <label className="text-sm font-medium text-slate-600">
                        Dental Anxiety
                        <select
                            value={form.dentalAnxiety}
                            onChange={(e) => updateField("dentalAnxiety", e.target.value)}
                            className={inputClass}
                        >
                            <option>No</option>
                            <option>Mild</option>
                            <option>Moderate</option>
                            <option>Severe</option>
                        </select>
                    </label>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <ShieldCheck className="text-teal-700" size={21} />
                    <div>
                        <h2 className="font-bold text-[#0F2942]">Emergency Contact</h2>
                        <p className="text-sm text-slate-500">
                            Contact information for emergencies.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium text-slate-600">
                        Contact Name
                        <input
                            value={form.emergencyName}
                            onChange={(e) => updateField("emergencyName", e.target.value)}
                            className={inputClass}
                        />
                    </label>
                    <label className="text-sm font-medium text-slate-600">
                        Contact Phone
                        <input
                            value={form.emergencyPhone}
                            onChange={(e) => updateField("emergencyPhone", e.target.value)}
                            className={inputClass}
                        />
                    </label>
                </div>
            </Panel>

            <Panel className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <Bell className="text-teal-700" size={21} />
                    <div>
                        <h2 className="font-bold text-[#0F2942]">Notification Preferences</h2>
                        <p className="text-sm text-slate-500">
                            Choose which notifications you want to receive.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {[
                        ["email", "Email Notifications"],
                        ["sms", "SMS Notifications"],
                        ["appointment", "Appointment Reminders"],
                        ["payment", "Payment Reminders"],
                    ].map(([key, label]) => (
                        <label key={key} className="flex items-center justify-between gap-4">
                            <span className="text-sm text-slate-700">{label}</span>
                            <input
                                type="checkbox"
                                checked={reminders[key as keyof typeof reminders]}
                                onChange={(e) =>
                                    setReminders((current) => ({
                                        ...current,
                                        [key]: e.target.checked,
                                    }))
                                }
                                className="h-4 w-4 accent-teal-700"
                            />
                        </label>
                    ))}
                </div>
            </Panel>

            <div className="flex justify-end">
                <button
                    onClick={() => alert("Profile changes are currently in demo mode.")}
                    className="flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                >
                    <Save size={17} />
                    Save Changes
                </button>
            </div>
        </div>
    );
}