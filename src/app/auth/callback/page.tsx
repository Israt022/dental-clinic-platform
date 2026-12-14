"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
    const router = useRouter();
    const [error, setError] = useState("");

    useEffect(() => {
        let isRedirecting = false;

        const redirect = (path: string) => {
            if (isRedirecting) return;

            isRedirecting = true;
            router.replace(path);
            router.refresh();
        };

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === "PASSWORD_RECOVERY" && session) {
                sessionStorage.setItem("passwordRecoveryPending", "true");
                redirect("/reset-password");
                return;
            }

            if (event === "SIGNED_IN" && session) {
                redirect("/");
            }
        });

        const verifySession = async () => {
            if (isRedirecting) return;
            const { data, error } = await supabase.auth.getSession();

            if (error) {
                setError(error.message);
                return;
            }

            if (!data.session) {
                setError("Authentication session could not be established.");
                return;
            }

            const { data: authData, error: userError } =
                await supabase.auth.getUser();

            if (userError || !authData.user) {
                setError("Unable to verify your account.");
            }
        };

        verifySession();

        return () => {
            subscription.unsubscribe();
        };
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            {error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <p>Completing authentication...</p>
            )}
        </div>
    );
}