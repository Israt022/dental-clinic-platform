
"use client";

import { useState } from "react";
import { X, UserPlus, Loader2, Eye, EyeOff } from "lucide-react";

interface StaffInviteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (payload: {
        name: string;
        email: string;
        password: string;
        role: "Dentist" | "Receptionist";
    }) => Promise<void>;
}

const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function StaffInviteModal({
    isOpen,
    onClose,
    onSubmit,
}: StaffInviteModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState<"Dentist" | "Receptionist">("Dentist");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!isOpen) return null;

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            setError("Please fill in all required fields.");
            return;
        }

        if (!passwordRegex.test(password)) {
            setError(
                "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
            );
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await onSubmit({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password,
                role,
            });

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setRole("Dentist");
            setShowPassword(false);
            setShowConfirmPassword(false);
            onClose();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to create staff account."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) onClose();
            }}
        >
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border-clinical px-6 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-navy">
                            Create Staff Account
                        </h2>
                        <p className="mt-1 text-sm text-navy-muted">
                            Set up login credentials for a new staff member.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-navy-muted transition hover:bg-ice hover:text-navy disabled:opacity-50"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                    <div>
                        <label
                            htmlFor="staff-name"
                            className="mb-2 block text-sm font-medium text-navy"
                        >
                            Full Name
                        </label>
                        <input
                            id="staff-name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Enter full name"
                            required
                            disabled={loading}
                            className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="staff-email"
                            className="mb-2 block text-sm font-medium text-navy"
                        >
                            Email Address
                        </label>
                        <input
                            id="staff-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="name@example.com"
                            required
                            disabled={loading}
                            className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="staff-password"
                            className="mb-2 block text-sm font-medium text-navy"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="staff-password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Create a password"
                                required
                                disabled={loading}
                                autoComplete="new-password"
                                className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 pr-12 text-sm text-navy outline-none placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                disabled={loading}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-muted hover:text-navy"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-5" />
                                ) : (
                                    <Eye className="size-5" />
                                )}
                            </button>
                        </div>
                        <p className="mt-2 text-xs text-navy-muted">
                            Minimum 8 characters, including uppercase, lowercase, number
                            and special character.
                        </p>
                    </div>

                    <div>
                        <label
                            htmlFor="staff-confirm-password"
                            className="mb-2 block text-sm font-medium text-navy"
                        >
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                id="staff-confirm-password"
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(event) =>
                                    setConfirmPassword(event.target.value)
                                }
                                placeholder="Re-enter password"
                                required
                                disabled={loading}
                                autoComplete="new-password"
                                className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 pr-12 text-sm text-navy outline-none placeholder:text-navy-muted focus:border-teal focus:ring-2 focus:ring-teal/10"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword((prev) => !prev)
                                }
                                disabled={loading}
                                aria-label={
                                    showConfirmPassword
                                        ? "Hide confirm password"
                                        : "Show confirm password"
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-muted hover:text-navy"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="size-5" />
                                ) : (
                                    <Eye className="size-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="staff-role"
                            className="mb-2 block text-sm font-medium text-navy"
                        >
                            Staff Role
                        </label>
                        <select
                            id="staff-role"
                            value={role}
                            onChange={(event) =>
                                setRole(
                                    event.target.value as "Dentist" | "Receptionist"
                                )
                            }
                            disabled={loading}
                            className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal"
                        >
                            <option value="Dentist">Dentist</option>
                            <option value="Receptionist">Receptionist</option>
                        </select>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="h-11 rounded-xl border border-border-clinical px-5 text-sm font-medium text-navy transition hover:bg-ice disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white transition hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <UserPlus className="size-4" />
                                    Create & Send Invitation
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
