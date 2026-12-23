"use client";

import { useState } from "react";
import { Save, Stethoscope, X } from "lucide-react";
import type {
    AdminDoctorRecord,
    ShiftRuleItem,
} from "@/components/dashboard/admin/cms/doctors/DoctorCmsTable";
import type { CmsClinicBranch } from "@/services/cmsClinic";
import type { ServiceCategory } from "@/types/clinic";

interface DoctorProfileModalProps {
    isOpen: boolean;
    doctor: AdminDoctorRecord | null;
    allDoctors: AdminDoctorRecord[];
    branches: CmsClinicBranch[];
    onClose: () => void;
    onSave: (updated: AdminDoctorRecord) => Promise<void>;
}

const SPECIALTIES: ServiceCategory[] = [
    "Preventive",
    "Cosmetic",
    "Implants",
    "Orthodontics",
    "Endodontics",
    "Pediatric",
    "Emergency",
];

const PORTRAIT_PRESETS = [
    "/images/doctors/doctor-1.jpg",
    "/images/doctors/doctor-2.jpg",
    "/images/doctors/doctor-3.jpg",
    "/images/doctors/doctor-4.jpg",
];

function slugify(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

export default function DoctorProfileModal({
    isOpen,
    doctor,
    allDoctors,
    branches,
    onClose,
    onSave,
}: DoctorProfileModalProps) {
    const [selectedUserId, setSelectedUserId] = useState(
        doctor?.userId ?? allDoctors[0]?.userId ?? "",
    );

    const activeDentist =
        allDoctors.find((d) => d.userId === selectedUserId) ?? doctor;

    const [credentials, setCredentials] = useState(
        activeDentist?.credentials ?? "",
    );
    const [specialty, setSpecialty] = useState<ServiceCategory>(
        activeDentist?.specialty ?? "Preventive",
    );
    const [licenseNo, setLicenseNo] = useState(activeDentist?.licenseNo ?? "");
    const [yearsExperience, setYearsExperience] = useState(
        activeDentist?.yearsExperience ?? 0,
    );
    const [bio, setBio] = useState(activeDentist?.bio ?? "");
    const [portraitUrl, setPortraitUrl] = useState(
        activeDentist?.portraitUrl ?? PORTRAIT_PRESETS[0],
    );
    const [languagesText, setLanguagesText] = useState(
        activeDentist?.languages.join(", ") ?? "",
    );
    const [branchIds, setBranchIds] = useState<string[]>(
        activeDentist?.branchIds ?? [],
    );
    const [shiftRules, setShiftRules] = useState<ShiftRuleItem[]>(
        activeDentist?.shiftRules ?? [],
    );
    const [isPublic, setIsPublic] = useState(
        activeDentist?.isPublic ?? false,
    );
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    if (!isOpen || !activeDentist) return null;

    const handleSelectDentist = (userId: string) => {
        setSelectedUserId(userId);
        const found = allDoctors.find((d) => d.userId === userId);
        if (!found) return;
        setCredentials(found.credentials);
        setSpecialty(found.specialty);
        setLicenseNo(found.licenseNo);
        setYearsExperience(found.yearsExperience);
        setBio(found.bio);
        setPortraitUrl(found.portraitUrl);
        setLanguagesText(found.languages.join(", "));
        setBranchIds(found.branchIds);
        setShiftRules(found.shiftRules);
        setIsPublic(found.isPublic);
    };

    const toggleBranch = (id: string) => {
        setBranchIds((prev) =>
            prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id],
        );
    };

    const updateShift = (
        weekday: number,
        patch: Partial<ShiftRuleItem>,
    ) => {
        setShiftRules((prev) =>
            prev.map((row) =>
                row.weekday === weekday ? { ...row, ...patch } : row,
            ),
        );
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isSaving) return;

        setError("");

        if (!credentials.trim() || !licenseNo.trim() || !bio.trim()) {
            setError(
                "Credentials, license/registration number, and clinical bio are required.",
            );
            return;
        }

        if (branchIds.length === 0) {
            setError("Assign at least one clinic branch.");
            return;
        }

        const languages = languagesText
            .split(",")
            .map((language) => language.trim())
            .filter(Boolean);

        setIsSaving(true);

        try {
            await onSave({
                ...activeDentist,
                profileConfigured: true,
                slug: activeDentist.slug || slugify(activeDentist.name),
                credentials: credentials.trim(),
                specialty,
                licenseNo: licenseNo.trim(),
                yearsExperience: Math.max(0, yearsExperience),
                bio: bio.trim(),
                portraitUrl: portraitUrl.trim() || PORTRAIT_PRESETS[0],
                languages,
                branchIds,
                shiftRules,
                isPublic,
            });

            // Parent save successful হলে modal close হবে।
            onClose();
        } catch {
            setError("Failed to save clinical profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-mint text-teal">
                            <Stethoscope className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-navy">
                                Manage Doctor Clinical Profile
                            </h2>
                            <p className="text-xs text-navy-muted">
                                Linked to existing Staff Management Dentist
                                account (No duplicate account created).
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted hover:bg-ice hover:text-navy"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 p-6">
                    {/* Linked Existing Dentist Account */}
                    <div className="rounded-xl border border-border-clinical bg-ice p-4">
                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Linked Dentist Account (from Staff Management)
                            </span>
                            {doctor ? (
                                <div className="flex items-center justify-between rounded-xl border border-border-clinical bg-white px-4 py-2.5 text-sm">
                                    <div>
                                        <span className="font-bold text-navy">
                                            {activeDentist.name}
                                        </span>
                                        <span className="ml-2 text-xs text-navy-muted">
                                            ({activeDentist.email})
                                        </span>
                                    </div>
                                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                                        Existing Dentist
                                    </span>
                                </div>
                            ) : (
                                <select
                                    value={selectedUserId}
                                    onChange={(e) =>
                                        handleSelectDentist(e.target.value)
                                    }
                                    className="h-11 w-full rounded-xl border border-border-clinical bg-white px-3.5 text-sm text-navy outline-none focus:border-teal"
                                >
                                    {allDoctors.map((d) => (
                                        <option key={d.userId} value={d.userId}>
                                            {d.name} ({d.email})
                                        </option>
                                    ))}
                                </select>
                            )}
                        </label>
                    </div>

                    {/* Clinical Profile Fields */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Credentials / Degrees *
                            </span>
                            <input
                                type="text"
                                value={credentials}
                                onChange={(e) => setCredentials(e.target.value)}
                                placeholder="e.g., BDS, MDS (Implantology)"
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Primary Specialty
                            </span>
                            <select
                                value={specialty}
                                onChange={(e) =>
                                    setSpecialty(
                                        e.target.value as ServiceCategory,
                                    )
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            >
                                {SPECIALTIES.map((spec) => (
                                    <option key={spec} value={spec}>
                                        {spec}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Registration / License No. *
                            </span>
                            <input
                                type="text"
                                value={licenseNo}
                                onChange={(e) => setLicenseNo(e.target.value)}
                                placeholder="DEMO-LIC-005"
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Years of Experience
                            </span>
                            <input
                                type="number"
                                min={0}
                                max={60}
                                value={yearsExperience}
                                onChange={(e) =>
                                    setYearsExperience(Number(e.target.value))
                                }
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy tabular-nums outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Spoken Languages (comma-separated)
                            </span>
                            <input
                                type="text"
                                value={languagesText}
                                onChange={(e) =>
                                    setLanguagesText(e.target.value)
                                }
                                placeholder="English, Bengali"
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-xs font-semibold text-navy">
                                Portrait Asset (4:5 Demo Preset)
                            </span>
                            <select
                                value={portraitUrl}
                                onChange={(e) => setPortraitUrl(e.target.value)}
                                className="h-11 w-full rounded-xl border border-border-clinical bg-canvas px-3.5 text-sm text-navy outline-none focus:border-teal"
                            >
                                {PORTRAIT_PRESETS.map((url, idx) => (
                                    <option key={url} value={url}>
                                        Demo Portrait {idx + 1} ({url})
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-navy">
                            Clinical Bio *
                        </span>
                        <textarea
                            rows={2}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Brief specialist clinical focus..."
                            className="w-full rounded-xl border border-border-clinical bg-canvas p-3.5 text-sm text-navy outline-none focus:border-teal"
                        />
                    </label>

                    {/* Branch Assignment */}
                    <div className="space-y-2.5 rounded-xl border border-border-clinical bg-ice p-4">
                        <span className="block text-xs font-bold text-navy">
                            Assign Clinic Branches
                        </span>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {branches.map((branch) => {
                                const checked = branchIds.includes(branch.id);

                                return (
                                    <label
                                        key={branch.id}
                                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-medium transition ${checked
                                            ? "border-teal bg-mint text-navy"
                                            : "border-border-clinical bg-white text-navy-muted"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleBranch(branch.id)}
                                            className="size-4 accent-teal"
                                        />
                                        <span>{branch.name}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Default Weekly Shift Rules */}
                    <div className="space-y-3 rounded-xl border border-border-clinical bg-ice p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-xs font-bold text-navy">
                                    Default Weekly Shift Rules
                                </h3>
                                <p className="text-[11px] text-navy-muted">
                                    Start/End hours &amp; Lunch/Sterilization
                                    break for future Calendar &amp; Slot Engine.
                                </p>
                            </div>

                            <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                                <input
                                    type="checkbox"
                                    checked={isPublic}
                                    onChange={(e) =>
                                        setIsPublic(e.target.checked)
                                    }
                                    className="size-4 accent-teal"
                                />
                                Publicly Visible on /doctors
                            </label>
                        </div>

                        <div className="space-y-2">
                            {shiftRules.map((shift) => (
                                <div
                                    key={shift.weekday}
                                    className="grid grid-cols-1 items-center gap-2 rounded-lg border border-border-clinical bg-white p-2.5 text-xs sm:grid-cols-6"
                                >
                                    <label className="inline-flex items-center gap-2 font-semibold text-navy sm:col-span-2">
                                        <input
                                            type="checkbox"
                                            checked={shift.enabled}
                                            onChange={(e) =>
                                                updateShift(shift.weekday, {
                                                    enabled: e.target.checked,
                                                })
                                            }
                                            className="size-4 accent-teal"
                                        />
                                        <span>{shift.dayLabel}</span>
                                    </label>

                                    <input
                                        type="time"
                                        value={shift.startTime}
                                        disabled={!shift.enabled}
                                        onChange={(e) =>
                                            updateShift(shift.weekday, {
                                                startTime: e.target.value,
                                            })
                                        }
                                        aria-label={`${shift.dayLabel} shift start`}
                                        className="h-8 rounded border border-border-clinical px-2 tabular-nums disabled:opacity-40"
                                    />
                                    <input
                                        type="time"
                                        value={shift.endTime}
                                        disabled={!shift.enabled}
                                        onChange={(e) =>
                                            updateShift(shift.weekday, {
                                                endTime: e.target.value,
                                            })
                                        }
                                        aria-label={`${shift.dayLabel} shift end`}
                                        className="h-8 rounded border border-border-clinical px-2 tabular-nums disabled:opacity-40"
                                    />
                                    <input
                                        type="time"
                                        value={shift.breakStart}
                                        disabled={!shift.enabled}
                                        onChange={(e) =>
                                            updateShift(shift.weekday, {
                                                breakStart: e.target.value,
                                            })
                                        }
                                        aria-label={`${shift.dayLabel} break start`}
                                        className="h-8 rounded border border-border-clinical px-2 tabular-nums disabled:opacity-40"
                                    />
                                    <input
                                        type="time"
                                        value={shift.breakEnd}
                                        disabled={!shift.enabled}
                                        onChange={(e) =>
                                            updateShift(shift.weekday, {
                                                breakEnd: e.target.value,
                                            })
                                        }
                                        aria-label={`${shift.dayLabel} break end`}
                                        className="h-8 rounded border border-border-clinical px-2 tabular-nums disabled:opacity-40"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy hover:bg-ice"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Save className="size-4" />
                            {isSaving ? "Saving..." : "Save Clinical Profile"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
