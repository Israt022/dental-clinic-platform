
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AcceptInvitePage() {
    const router = useRouter();

    const [tokenHash, setTokenHash] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const token = params.get("token_hash");
        const type = params.get("type");

        if (!token || type !== "signup") {
            setError("This invitation link is invalid or incomplete.");
            return;
        }

        setTokenHash(token);
    }, []);

    const handleAcceptInvitation = async () => {
        if (!tokenHash || isLoading) return;

        setIsLoading(true);
        setError("");

        try {
            const { data, error: verifyError } =
                await supabase.auth.verifyOtp({
                    token_hash: tokenHash,
                    type: "signup",
                });

            if (verifyError) throw verifyError;

            if (!data.user) {
                throw new Error("Unable to verify your invitation.");
            }

            const role = data.user.user_metadata?.role;

            if (!["Dentist", "Receptionist"].includes(role)) {
                throw new Error("This invitation is not valid for a staff account.");
            }

            const { error: signOutError } =
                await supabase.auth.signOut({ scope: "local" });

            if (signOutError) {
                console.error("LOCAL SIGN OUT ERROR:", signOutError);
            }

            router.replace("/staff-login");
            router.refresh();
        } catch (err) {
            console.error("STAFF INVITATION ACCEPT ERROR:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to accept the invitation."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <h1 className="text-2xl font-semibold text-slate-900">
                    Accept Staff Invitation
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                    You have been invited to join our clinic team.
                    Accept the invitation to activate your staff account.
                </p>

                {error && (
                    <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <button
                    type="button"
                    onClick={handleAcceptInvitation}
                    disabled={!tokenHash || isLoading || !!error}
                    className="mt-7 w-full rounded-lg bg-teal-700 px-5 py-3 font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isLoading
                        ? "Accepting Invitation..."
                        : "Accept Invitation"}
                </button>
            </div>
        </main>
    );
}
