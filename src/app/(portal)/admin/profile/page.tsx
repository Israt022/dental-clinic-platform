
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Activity,
    AlertCircle,
    Camera,
    CheckCircle2,
    Clock3,
    KeyRound,
    Loader2,
    LogOut,
    Mail,
    RefreshCw,
    Save,
    ShieldCheck,
    UserRound,
    X,
} from "lucide-react";
import toast from "react-hot-toast";

import {
    getAdminProfile,
    updateAdminProfile,
    uploadAdminAvatar,
    requestAdminPasswordReset,
    logoutAdminSession,
    type AdminProfile,
    type AdminProfileActivity,
} from "@/services/adminProfile";

const formatDate = (value: string) =>
    new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(value));

const getInitials = (name: string) =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");

const getActionLabel = (action: string) =>
    action
        .replaceAll("_", " ")
        .replaceAll(":", " · ")
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());

export default function AdminProfilePage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [profile, setProfile] = useState<AdminProfile | null>(null);
    const [activity, setActivity] = useState<AdminProfileActivity[]>([]);
    const [mfaVerified, setMfaVerified] = useState(false);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [sendingReset, setSendingReset] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const loadProfile = useCallback(async () => {
        try {
            setLoading(true);

            const result = await getAdminProfile();

            setProfile(result.profile);
            setName(result.profile.name ?? "");
            setPhone(result.profile.phone ?? "");
            setActivity(result.activity ?? []);
            setMfaVerified(result.security?.mfaVerified ?? false);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load admin profile.",
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadProfile();
    }, [loadProfile]);

    const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        try {
            setSaving(true);

            const updated = await updateAdminProfile({
                name: name.trim(),
                phone: phone.trim() || null,
            });

            setProfile(updated);
            setName(updated.name);
            setPhone(updated.phone ?? "");

            toast.success("Profile updated successfully.");
            await loadProfile();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update profile.",
            );
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            event.target.value = "";
            return;
        }

        try {
            setUploading(true);

            const updated = await uploadAdminAvatar(file);

            setProfile((current) =>
                current
                    ? {
                        ...current,
                        avatar: updated.avatar,
                    }
                    : current,
            );

            toast.success("Profile photo updated successfully.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to upload profile photo.",
            );
        } finally {
            setUploading(false);
            event.target.value = "";
        }
    };

    const handlePasswordReset = async () => {
        if (!profile?.email) return;

        try {
            setSendingReset(true);
            await requestAdminPasswordReset(profile.email);
            toast.success("Password reset email requested. Check your inbox.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Unable to request password reset.",
            );
        } finally {
            setSendingReset(false);
        }
    };

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            await logoutAdminSession();
        } catch {
            toast.error("Unable to complete logout.");
            setLoggingOut(false);
        }
    };

    if (loading) {
        return (
            <div className="space-y-6">
                <div>
                    <div className="h-7 w-52 animate-pulse rounded bg-slate-200" />
                    <div className="mt-2 h-4 w-72 animate-pulse rounded bg-slate-100" />
                </div>

                <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white" />

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
                    <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                <AlertCircle className="mx-auto h-9 w-9 text-red-500" />
                <h2 className="mt-3 text-lg font-semibold text-slate-900">
                    Unable to load profile
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Your profile information could not be retrieved.
                </p>
                <button
                    type="button"
                    onClick={() => void loadProfile()}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#173b5d]"
                >
                    <RefreshCw size={16} />
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6 pb-10">
            {/* Page heading */}
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#0F2942]">
                        My Profile
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage your administrator account and security settings.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void loadProfile()}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                    <RefreshCw size={15} />
                    Refresh
                </button>
            </div>

            {/* Profile overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-24 shrink-0">
                        {profile.avatar ? (
                            <img
                                src={profile.avatar}
                                alt={profile.name}
                                className="h-24 w-24 rounded-full border-4 border-slate-100 object-cover"
                            />
                        ) : (
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E6F4F3] text-2xl font-bold text-[#0F766E]">
                                {getInitials(profile.name)}
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                            aria-label="Change profile photo"
                            className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#0D9488] text-white shadow transition hover:bg-[#0F766E] disabled:opacity-60"
                        >
                            {uploading ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <Camera size={16} />
                            )}
                        </button>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleAvatarChange}
                        />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-xl font-bold text-[#0F2942]">
                                {profile.name}
                            </h2>

                            <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                                Clinic Admin
                            </span>
                        </div>

                        <p className="mt-1 break-all text-sm text-slate-500">
                            {profile.email}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${profile.isActive
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-red-50 text-red-700"
                                    }`}
                            >
                                <span
                                    className={`h-1.5 w-1.5 rounded-full ${profile.isActive
                                            ? "bg-emerald-500"
                                            : "bg-red-500"
                                        }`}
                                />
                                {profile.isActive ? "Active account" : "Inactive account"}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                <UserRound size={12} />
                                Administrator
                            </span>
                        </div>
                    </div>

                    <div className="text-left sm:text-right">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Member since
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                            {new Date(profile.createdAt).toLocaleDateString(
                                "en-GB",
                                {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                },
                            )}
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                    Select the camera icon to update your profile photo.
                </p>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Personal information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                            <UserRound size={19} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#0F2942]">
                                Personal Information
                            </h2>
                            <p className="text-xs text-slate-500">
                                Update your contact details.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSave} className="space-y-4">
                        <div>
                            <label
                                htmlFor="admin-name"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Full name
                            </label>
                            <input
                                id="admin-name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                maxLength={100}
                                required
                                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="admin-phone"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Phone number
                            </label>
                            <input
                                id="admin-phone"
                                type="tel"
                                value={phone}
                                onChange={(event) => setPhone(event.target.value)}
                                maxLength={30}
                                placeholder="Enter your phone number"
                                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="admin-email"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Email address
                            </label>
                            <div className="relative">
                                <Mail
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    id="admin-email"
                                    value={profile.email}
                                    readOnly
                                    className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3.5 text-sm text-slate-500 outline-none"
                                />
                            </div>
                            <p className="mt-1 text-xs text-slate-400">
                                Email is managed by your authentication account.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173b5d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {saving ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <Save size={16} />
                            )}
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </form>
                </section>

                {/* Account information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                            <ShieldCheck size={19} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#0F2942]">
                                Account Information
                            </h2>
                            <p className="text-xs text-slate-500">
                                Your account permissions and status.
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-slate-100">
                        <div className="flex items-center justify-between gap-4 py-4 first:pt-0">
                            <span className="text-sm text-slate-500">Account role</span>
                            <span className="text-sm font-semibold text-slate-800">
                                {profile.role}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 py-4">
                            <span className="text-sm text-slate-500">Account status</span>
                            <span
                                className={`text-sm font-semibold ${profile.isActive
                                        ? "text-emerald-700"
                                        : "text-red-600"
                                    }`}
                            >
                                {profile.isActive ? "Active" : "Inactive"}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 py-4">
                            <span className="text-sm text-slate-500">Account created</span>
                            <span className="text-right text-sm font-medium text-slate-800">
                                {new Date(profile.createdAt).toLocaleDateString(
                                    "en-GB",
                                )}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 py-4 last:pb-0">
                            <span className="text-sm text-slate-500">Last profile update</span>
                            <span className="text-right text-sm font-medium text-slate-800">
                                {new Date(profile.updatedAt).toLocaleDateString(
                                    "en-GB",
                                )}
                            </span>
                        </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                        <p className="text-xs leading-5 text-slate-500">
                            Your role, email address and account status are managed
                            by the clinic authentication system and cannot be edited
                            from this page.
                        </p>
                    </div>
                </section>

                {/* Security */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                            <KeyRound size={19} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#0F2942]">
                                Security
                            </h2>
                            <p className="text-xs text-slate-500">
                                Manage account access and authentication.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-100 p-4">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 text-emerald-600">
                                {mfaVerified ? (
                                    <CheckCircle2 size={19} />
                                ) : (
                                    <AlertCircle size={19} />
                                )}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-800">
                                    Staff multi-factor authentication
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    {mfaVerified
                                        ? "Your current session has passed the required staff MFA verification (AAL2)."
                                        : "This session has not confirmed the required MFA assurance."}
                                </p>
                                <span
                                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${mfaVerified
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "bg-amber-50 text-amber-700"
                                        }`}
                                >
                                    {mfaVerified
                                        ? "Verified for this session"
                                        : "Verification required"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-slate-100 p-4">
                        <div className="flex items-start gap-3">
                            <Mail size={18} className="mt-0.5 text-slate-500" />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-slate-800">
                                    Password reset
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Request a password reset email for your admin
                                    account at {profile.email}.
                                </p>
                                <button
                                    type="button"
                                    onClick={handlePasswordReset}
                                    disabled={sendingReset}
                                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                                >
                                    {sendingReset && (
                                        <Loader2 size={14} className="animate-spin" />
                                    )}
                                    {sendingReset
                                        ? "Requesting..."
                                        : "Request reset email"}
                                </button>
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 text-xs leading-5 text-slate-400">
                        MFA verification is enforced by the backend for this
                        profile and security activity endpoint. This page does
                        not enroll, disable or modify MFA factors.
                    </p>
                </section>

                {/* Session security */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                            <LogOut size={19} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#0F2942]">
                                Session Security
                            </h2>
                            <p className="text-xs text-slate-500">
                                Securely end your current session.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-100 p-4">
                        <p className="text-sm font-semibold text-slate-800">
                            Sign out of this account
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            Your current authenticated session will be signed out
                            and the local session credentials will be cleared.
                        </p>

                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                        >
                            {loggingOut ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <LogOut size={16} />
                            )}
                            {loggingOut ? "Signing out..." : "Log Out"}
                        </button>
                    </div>

                    <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5">
                        <Clock3 size={15} className="mt-0.5 shrink-0 text-slate-400" />
                        <p className="text-xs leading-5 text-slate-500">
                            Staff session idle-lock and MFA enforcement are
                            controlled by the authentication system.
                        </p>
                    </div>
                </section>
            </div>

            {/* Recent account activity */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                            <Activity size={19} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#0F2942]">
                                Recent Account Activity
                            </h2>
                            <p className="text-xs text-slate-500">
                                Recent security and account events for your account.
                            </p>
                        </div>
                    </div>

                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        Latest 10 events
                    </span>
                </div>

                {activity.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">
                        <Activity className="mx-auto h-8 w-8 text-slate-300" />
                        <p className="mt-2 text-sm font-medium text-slate-600">
                            No recent activity
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Account events will appear here when available.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {activity.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-2 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                        <Activity size={15} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="break-words text-sm font-medium text-slate-800">
                                            {getActionLabel(item.action)}
                                        </p>
                                        <p className="mt-1 break-all text-xs text-slate-400">
                                            {[
                                                item.ipAddress,
                                                item.device,
                                            ]
                                                .filter(Boolean)
                                                .join(" · ") ||
                                                "No additional device details"}
                                        </p>
                                    </div>
                                </div>

                                <time
                                    dateTime={item.createdAt}
                                    className="pl-11 text-xs text-slate-500 sm:pl-0 sm:text-right"
                                >
                                    {formatDate(item.createdAt)}
                                </time>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
