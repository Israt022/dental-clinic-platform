import { ClipboardList, FileText, Pill } from "lucide-react";

export default function DoctorPlansPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <ClipboardList className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-navy">
                        Treatment Plans &amp; Digital Rx
                    </h1>
                    <p className="text-xs text-navy-muted">
                        Multi-step treatment plan builder, digital prescription
                        writer, and post-op care templates (Static UI · P24).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <ClipboardList className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Multi-Step Treatment Plan Builder
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Sequence procedures per tooth into Visit 1 / Visit 2 /
                        Visit 3 with auto-pulled clinic pricing.
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <Pill className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Digital Prescription (Rx) Writer
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Searchable dental formulary templates generating signed
                        PDF prescriptions.
                    </p>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5">
                    <FileText className="size-6 text-teal" />
                    <h2 className="mt-3 text-base font-bold text-navy">
                        Post-Op Care Templates
                    </h2>
                    <p className="mt-1 text-xs text-navy-muted">
                        Attach procedure-specific post-op instructions directly
                        to the Patient Portal.
                    </p>
                </div>
            </div>
        </div>
    );
}
