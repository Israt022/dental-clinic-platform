
import { Activity, Stethoscope } from "lucide-react";

export default function Loading() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-ice px-4">
            <div className="flex w-full max-w-sm flex-col items-center text-center">

                {/* Logo Icon */}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-mint">
                    <Stethoscope
                        size={38}
                        strokeWidth={1.5}
                        className="text-teal"
                    />

                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-teal text-white">
                        <Activity size={13} />
                    </span>
                </div>

                {/* Loading Text */}
                <h2 className="mt-7 text-lg font-bold text-navy">
                    Preparing Your Experience
                </h2>

                <p className="mt-2 text-sm leading-6 text-navy-muted">
                    Please wait while we get everything ready for you.
                </p>

                {/* Loading Animation */}
                <div
                    className="mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-border-clinical"
                    role="progressbar"
                    aria-label="Loading"
                >
                    <div className="h-full w-1/3 animate-[loading_1.4s_ease-in-out_infinite] rounded-full bg-teal" />
                </div>

                <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-muted">
                    Loading...
                </span>
            </div>

            <style>{`
                @keyframes loading {
                    0% {
                        transform: translateX(-110%);
                    }
                    100% {
                        transform: translateX(400%);
                    }
                }
            `}</style>
        </main>
    );
}
