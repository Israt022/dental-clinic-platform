import { BarChart3, Images } from "lucide-react";

export default function DoctorCasesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Images className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-navy">
                        Case Gallery &amp; Stats
                    </h1>
                    <p className="text-xs text-navy-muted">
                        Doctor performance KPIs and standardized Before/After
                        case submissions (Static UI · P26).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <BarChart3 className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Doctor Performance KPIs
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Completed procedures, patient satisfaction score, and
                        return visit rate.
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <Images className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Submit Before/After Clinical Case
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Upload paired 16:10 images with signed patient consent
                        reference to the Admin CMS moderation queue.
                    </p>
                </div>
            </div>
        </div>
    );
}
