
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
    const router = useRouter();
    const [error, setError] = useState("");

    useEffect(() => {
        const handleCallback = async () => {
            const { error } = await supabase.auth.getSession();

            if (error) {
                setError(error.message);
                return;
            }

            router.replace("/");
            router.refresh();
        };

        handleCallback();
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            {error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <p>Completing Google login...</p>
            )}
        </div>
    );
}
