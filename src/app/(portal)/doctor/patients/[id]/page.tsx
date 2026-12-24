import Link from "next/link";
import {
    AlertTriangle,
    ClipboardList,
    FileSpreadsheet,
    ImagePlus,
    Stethoscope,
} from "lucide-react";

export default async function DoctorPatientEdrPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <FileSpreadsheet className="size-5" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-navy">
                            Electronic Dental Record &amp; Odontogram
                        </h1>
                        <p className="text-xs text-navy-muted">
                            Patient ID: {id} · Static UI Preview (P23)
                        </p>
                    </div>
                </div>

                <Link
                    href="/doctor/plans"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-teal px-4 text-xs font-semibold text-white hover:bg-teal-hover"
                >
                    <ClipboardList className="size-4" />
                    Open Treatment Plan &amp; Rx
                </Link>
            </div>

            {/* S1: Patient Clinical Banner */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-700">
                    <AlertTriangle className="size-4" />
                    <span>
                        Clinical Alert Banner (Static Preview) — Allergy /
                        Medical Alerts &amp; Anxiety Flag
                    </span>
                </div>
            </div>

            {/* S2 & S3: Interactive 32-Tooth Odontogram + SOAP Notes */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-border-clinical bg-white p-5 lg:col-span-7">
                    <h2 className="flex items-center gap-2 text-base font-bold text-navy">
                        <Stethoscope className="size-4 text-teal" />
                        Interactive 32-Tooth Odontogram (Universal / FDI)
                    </h2>
                    <p className="mt-2 text-xs text-navy-muted">
                        Tooth-level surface charting (Mesial, Distal, Occlusal,
                        Buccal, Lingual) will be connected in the P23 dynamic
                        phase.
                    </p>
                    <div className="mt-4 grid grid-cols-8 gap-2">
                        {Array.from({ length: 16 }, (_, i) => i + 1).map(
                            (tooth) => (
                                <div
                                    key={tooth}
                                    className="flex h-11 items-center justify-center rounded-lg border border-border-clinical bg-ice text-xs font-semibold text-navy tabular-nums"
                                >
                                    #{tooth}
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <div className="rounded-2xl border border-border-clinical bg-white p-5 lg:col-span-5">
                    <h2 className="text-base font-bold text-navy">
                        Structured SOAP Clinical Notes
                    </h2>
                    <div className="mt-3 space-y-2.5 text-xs text-navy-muted">
                        <div className="rounded-xl bg-ice p-3">
                            <strong>S:</strong> Subjective Complaint
                        </div>
                        <div className="rounded-xl bg-ice p-3">
                            <strong>O:</strong> Objective Findings
                        </div>
                        <div className="rounded-xl bg-ice p-3">
                            <strong>A:</strong> Assessment / Diagnosis
                        </div>
                        <div className="rounded-xl bg-ice p-3">
                            <strong>P:</strong> Procedure Performed
                        </div>
                    </div>
                </div>
            </div>

            {/* S4 & S5: Diagnostic Uploader & Visit Timeline */}
            <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-6 text-center">
                <ImagePlus className="mx-auto size-8 text-teal" />
                <p className="mt-2 text-sm font-semibold text-navy">
                    Diagnostic X-Ray / OPG / Intraoral Photo Uploader
                </p>
                <p className="mt-1 text-xs text-navy-muted">
                    Encrypted private storage upload &amp; visit timeline
                    scheduled for P23 implementation.
                </p>
            </div>
        </div>
    );
}
