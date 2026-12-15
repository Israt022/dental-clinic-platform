"use client";

import { useState } from "react";
import { X, UserPlus, Loader2 } from "lucide-react";

interface StaffInviteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (payload: {
        name: string;
        email: string;
        role: "Dentist" | "Receptionist";
    }) => Promise<void>;
}

export default function StaffInviteModal({
    isOpen,
    onClose,
    onSubmit,
}: StaffInviteModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<"Dentist" | "Receptionist">("Dentist");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!isOpen) return null;

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!name.trim() || !email.trim()) {
            setError("Please fill in all required fields.");
            return;
        }

        try {
            setLoading(true);

            await onSubmit({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                role,
            });

            setName("");
            setEmail("");
            setRole("Dentist");
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to send invitation.");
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
                        <h2 className="text-lg font-semibold text-navy">Invite Staff Member</h2>
                        <p className="mt-1 text-sm text-navy-muted">
                            Send an email invitation to join your clinic.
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
                        <label htmlFor="staff-name" className="mb-2 block text-sm font-medium text-navy">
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
                        <label htmlFor="staff-email" className="mb-2 block text-sm font-medium text-navy">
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
                        <label htmlFor="staff-role" className="mb-2 block text-sm font-medium text-navy">
                            Staff Role
                        </label>
                        <select
                            id="staff-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value as "Dentist" | "Receptionist")}
                            disabled={loading}
                            className="h-12 w-full rounded-xl border border-border-clinical bg-canvas px-4 text-sm text-navy outline-none focus:border-teal"
                        >
                            <option value="Dentist">Dentist</option>
                            <option value="Receptionist">Receptionist</option>
                        </select>
                    </div>

                    {error && (
                        <p role="alert" className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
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
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <UserPlus className="size-4" />
                                    Send Invitation
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}