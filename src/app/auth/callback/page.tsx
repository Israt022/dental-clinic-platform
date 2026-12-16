
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
    const router = useRouter();
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const completeAuthentication = async () => {
            try {
                const url = new URL(window.location.href);
                const hashParams = new URLSearchParams(
                    url.hash.slice(1)
                );

                const callbackError =
                    hashParams.get("error_description");
                const errorCode = hashParams.get("error_code");

                if (callbackError) {
                    throw new Error(
                        `${errorCode ? `${errorCode}: ` : ""}${callbackError}`
                    );
                }

                const code = url.searchParams.get("code");
                const tokenHash = url.searchParams.get("token_hash");
                const type = url.searchParams.get("type");

                // PKCE callback
                if (code) {
                    const { error } =
                        await supabase.auth.exchangeCodeForSession(code);

                    if (error) throw error;
                }

                // Explicitly establish session from invitation hash
                else {
                    const accessToken =
                        hashParams.get("access_token");
                    const refreshToken =
                        hashParams.get("refresh_token");

                    if (accessToken && refreshToken) {
                        const { error } =
                            await supabase.auth.setSession({
                                access_token: accessToken,
                                refresh_token: refreshToken,
                            });

                        if (error) throw error;
                    } else if (tokenHash && type) {
                        const { error } =
                            await supabase.auth.verifyOtp({
                                token_hash: tokenHash,
                                type: type as
                                    | "invite"
                                    | "recovery"
                                    | "signup"
                                    | "email",
                            });

                        if (error) throw error;
                    }
                }

                const {
                    data: { user },
                    error: userError,
                } = await supabase.auth.getUser();

                if (userError) throw userError;

                if (!user) {
                    throw new Error(
                        "Invitation verification failed. Please accept the invitation again."
                    );
                }

                if (type === "recovery") {
                    sessionStorage.setItem(
                        "passwordRecoveryPending",
                        "true"
                    );

                    if (!cancelled) {
                        router.replace("/reset-password");
                    }
                    return;
                }

                const role = user.user_metadata?.role;

                if (
                    ["Dentist", "Receptionist", "ClinicAdmin"].includes(role)
                ) {
                    await supabase.auth.signOut({ scope: "local" });

                    if (!cancelled) {
                        router.replace("/staff-login");
                    }
                    return;
                }

                if (!cancelled) {
                    router.replace("/");
                }
            } catch (err) {
                console.error("AUTH CALLBACK ERROR:", err);

                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Authentication could not be completed."
                    );
                }
            }
        };

        void completeAuthentication();

        return () => {
            cancelled = true;
        };
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            {error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <p>
                    Verifying invitation and completing authentication...
                </p>
            )}
        </div>
    );
}
