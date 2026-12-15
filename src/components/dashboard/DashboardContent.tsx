import type { ReactNode } from "react";

export default function DashboardContent({ children }: { children: ReactNode }) {
    return (
        <main id="main-content" className="min-w-0 flex-1 bg-ice">
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</div>
        </main>
    );
}