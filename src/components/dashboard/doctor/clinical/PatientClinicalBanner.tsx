import { AlertTriangle, Droplets, HeartPulse, ShieldAlert, UserRound } from "lucide-react";
import type { ClinicalPatientProfile } from "@/services/doctorClinical";

function calculateAge(dob: string | null): string {
    if (!dob) return "Age N/A";
    const birth = new Date(dob);
    if (Number.isNaN(birth.getTime())) return "Age N/A";
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return `${age} yrs`;
}

export default function PatientClinicalBanner({
    patient,
}: {
    patient: ClinicalPatientProfile;
}) {
    const intake = patient.medicalIntake;
    const alerts: string[] = [];
    if (intake?.drugAllergies) alerts.push(`Allergies: ${intake.drugAllergies}`);
    if (intake?.bloodThinners) alerts.push("Blood Thinners");
    if (intake?.hasBloodPressure) alerts.push("Hypertension / BP");
    if (intake?.hasDiabetes) alerts.push("Diabetes");
    if (intake?.isPregnant) alerts.push("Pregnant");

    return (
        <section className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-mint text-teal">
                        <UserRound className="size-6" />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h2 className="text-xl font-bold text-navy">
                                {patient.name}
                            </h2>
                            <span className="rounded-full bg-ice px-2.5 py-0.5 text-xs font-semibold text-navy-muted tabular-nums">
                                {calculateAge(patient.dateOfBirth)}
                            </span>
                            {patient.gender && (
                                <span className="rounded-full bg-ice px-2.5 py-0.5 text-xs font-medium text-navy-muted">
                                    {patient.gender}
                                </span>
                            )}
                            {patient.bloodGroup && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                                    <Droplets className="size-3" />
                                    {patient.bloodGroup}
                                </span>
                            )}
                        </div>
                        <p className="mt-1 text-xs text-navy-muted">
                            {patient.phone || "No phone"} ·{" "}
                            {patient.email || "No email"}
                        </p>
                    </div>
                </div>

                {/* Anxiety & Medical Alerts */}
                <div className="flex flex-wrap items-center gap-2">
                    {intake?.dentalAnxietyLevel && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                            <HeartPulse className="size-3.5" />
                            Anxiety: {intake.dentalAnxietyLevel}
                        </span>
                    )}

                    {alerts.length > 0 ? (
                        alerts.map((alert) => (
                            <span
                                key={alert}
                                className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-200"
                            >
                                <AlertTriangle className="size-3.5" />
                                {alert}
                            </span>
                        ))
                    ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <ShieldAlert className="size-3.5" />
                            No Critical Medical Alerts
                        </span>
                    )}
                </div>
            </div>

            {(intake?.currentMedications || intake?.chronicConditions) && (
                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border-clinical pt-4 text-xs sm:grid-cols-2">
                    {intake.currentMedications && (
                        <div className="rounded-xl bg-ice p-3">
                            <span className="font-semibold text-navy">
                                Current Medications:{" "}
                            </span>
                            <span className="text-navy-muted">
                                {intake.currentMedications}
                            </span>
                        </div>
                    )}
                    {intake.chronicConditions && (
                        <div className="rounded-xl bg-ice p-3">
                            <span className="font-semibold text-navy">
                                Chronic Conditions:{" "}
                            </span>
                            <span className="text-navy-muted">
                                {intake.chronicConditions}
                            </span>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
