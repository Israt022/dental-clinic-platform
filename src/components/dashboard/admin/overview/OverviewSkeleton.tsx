
export default function OverviewSkeleton() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div className="space-y-3">
                    <div className="h-4 w-28 rounded bg-ice" />
                    <div className="h-8 w-56 rounded bg-ice" />
                    <div className="h-3 w-72 max-w-full rounded bg-ice" />
                </div>
                <div className="h-10 w-48 rounded-xl bg-ice" />
            </div>

            <section>
                <div className="mb-4 h-5 w-36 rounded bg-ice" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-border-clinical bg-canvas p-5"
                        >
                            <div className="h-4 w-28 rounded bg-ice" />
                            <div className="mt-4 h-8 w-32 rounded bg-ice" />
                            <div className="mt-5 h-3 w-36 rounded bg-ice" />
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                <div className="h-[420px] rounded-2xl border border-border-clinical bg-canvas" />
                <div className="space-y-6">
                    <div className="h-[340px] rounded-2xl border border-border-clinical bg-canvas" />
                    <div className="h-[280px] rounded-2xl border border-border-clinical bg-canvas" />
                </div>
            </div>
        </div>
    );
}
