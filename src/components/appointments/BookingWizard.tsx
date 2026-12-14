"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BookingSummaryCard } from "@/components/appointments/BookingSummaryCard";
import { DemoReceiptScreen } from "@/components/appointments/DemoReceiptScreen";
import { DoctorSlotStep } from "@/components/appointments/DoctorSlotStep";
import {
  PatientDetailsStep,
  type PatientValidationErrors,
} from "@/components/appointments/PatientDetailsStep";
import { ServiceBranchStep } from "@/components/appointments/ServiceBranchStep";
import { StepProgress } from "@/components/appointments/StepProgress";
import { CLINIC_BRANCHES } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { DENTAL_SERVICES } from "@/data/services";
import type { BookingDraft } from "@/types/clinic";

const BUFFER_MINS = 10;

interface Dentist {
  id: string;
  name: string;
  avatar: string | null;
  email: string | null;
  phone: string | null;
}

export function BookingWizard() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<Dentist[]>([]);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(true);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [doctorFetchError, setDoctorFetchError] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/appointments/doctors`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch doctors.");
        }

        setDoctors(result.data);

        if (result.data.length > 0) {
          setSelectedDoctorId(result.data[0].id);
          setDraft((prev) => ({
            ...prev,
            doctorId: result.data[0].id,
          }));
        }
      } catch (error) {
        console.error("DOCTOR FETCH ERROR:", error);
        setDoctorFetchError("Unable to load doctors. Please try again.");
      } finally {
        setIsLoadingDoctors(false);
      }
    }

    fetchDoctors();
  }, []);

  const initialDraft = useMemo((): {
    draft: BookingDraft;
    initialStep: number;
  } => {
    const paramService = searchParams.get("service");
    const paramBranch = searchParams.get("branch");
    const paramDoctor = searchParams.get("doctor");
    const paramDate = searchParams.get("date");
    const paramTime = searchParams.get("time");
    const paramStep = Number(searchParams.get("step") ?? "1");

    const validService = DENTAL_SERVICES.find((s) => s.slug === paramService);
    const validBranch = CLINIC_BRANCHES.find((b) => b.id === paramBranch);
    const validDoctor = DOCTORS.find((d) => d.slug === paramDoctor);

    const doctorObj = validDoctor ?? DOCTORS[0];
    const defaultDate =
      paramDate &&
        doctorObj.weeklySchedule.some((day) => day.dateLabel === paramDate)
        ? paramDate
        : doctorObj.weeklySchedule[0].dateLabel;

    const clampedStep =
      Number.isFinite(paramStep) && paramStep >= 1 && paramStep <= 4
        ? paramStep
        : 1;

    return {
      draft: {
        serviceSlugs: validService ? [validService.slug] : [DENTAL_SERVICES[0].slug],
        isGeneralExam: false,
        branchId: validBranch ? validBranch.id : CLINIC_BRANCHES[0].id,
        doctorSlug: doctorObj.slug,
        doctorId: "",
        selectedDate: defaultDate,
        selectedSlotTime: paramTime ?? "",
        patientName: "",
        patientPhone: "",
        patientEmail: "",
        chiefComplaint: "",
        painScale: 3,
        hasMedicalAlert: false,
        paymentOption: "deposit",
      },
      initialStep: clampedStep,
    };
  }, [searchParams]);

  const [draft, setDraft] = useState<BookingDraft>(initialDraft.draft);
  const [currentStep, setCurrentStep] = useState<number>(
    initialDraft.initialStep
  );
  const [stepError, setStepError] = useState<string>("");
  const [patientErrors, setPatientErrors] = useState<PatientValidationErrors>(
    {}
  );
  const [showDemoReceipt, setShowDemoReceipt] = useState(false);

  const selectedServices = useMemo(
    () =>
      DENTAL_SERVICES.filter((srv) => draft.serviceSlugs.includes(srv.slug)),
    [draft.serviceSlugs]
  );

  const activeBranch =
    CLINIC_BRANCHES.find((b) => b.id === draft.branchId) ?? CLINIC_BRANCHES[0];

  const activeDoctor = DOCTORS.find((d) => d.slug === draft.doctorSlug);

  const totalDurationMins = draft.isGeneralExam
    ? 30
    : selectedServices.reduce((sum, s) => sum + s.durationMins, 0);

  const totalBasePrice = draft.isGeneralExam
    ? 60
    : selectedServices.reduce((sum, s) => sum + s.basePrice, 0);

  const totalDeposit = draft.isGeneralExam
    ? 0
    : selectedServices.reduce((sum, s) => sum + s.depositRequired, 0);

  function handleToggleService(slug: string) {
    setStepError("");
    setDraft((prev) => {
      const exists = prev.serviceSlugs.includes(slug);
      const nextSlugs = exists
        ? prev.serviceSlugs.filter((item) => item !== slug)
        : [...prev.serviceSlugs, slug];
      return {
        ...prev,
        isGeneralExam: false,
        serviceSlugs: nextSlugs,
      };
    });
  }

  function handleToggleGeneralExam() {
    setStepError("");
    setDraft((prev) => ({
      ...prev,
      isGeneralExam: !prev.isGeneralExam,
      serviceSlugs: !prev.isGeneralExam ? [] : [DENTAL_SERVICES[0].slug],
    }));
  }

  function validatePatientFields(): boolean {
    const errors: PatientValidationErrors = {};
    if (!draft.patientName.trim()) {
      errors.patientName = "Please enter a patient name.";
    }
    if (!draft.patientPhone.trim() || draft.patientPhone.trim().length < 7) {
      errors.patientPhone = "Please enter a valid demo phone number.";
    }
    if (!draft.patientEmail.trim() || !draft.patientEmail.includes("@")) {
      errors.patientEmail = "Please enter a valid email address.";
    }
    if (!draft.chiefComplaint.trim()) {
      errors.chiefComplaint = "Please describe your reason for visiting.";
    }
    setPatientErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleNextStep() {
    setStepError("");

    if (currentStep === 1) {
      if (!draft.isGeneralExam && draft.serviceSlugs.length === 0) {
        setStepError(
          "Please select at least one treatment or choose General Exam."
        );
        return;
      }
      setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      if (!draft.selectedSlotTime) {
        setStepError("Please choose an available time slot to continue.");
        return;
      }
      setCurrentStep(3);
      return;
    }

    if (currentStep === 3) {
      if (!validatePatientFields()) {
        return;
      }
      setCurrentStep(4);
      return;
    }

    if (currentStep === 4) {
      setShowDemoReceipt(true);
    }
  }

  function handlePrevStep() {
    setStepError("");
    setCurrentStep((prev) => Math.max(1, prev - 1));
  }

  function handleResetWizard() {
    setShowDemoReceipt(false);
    setCurrentStep(1);
    setStepError("");
    setPatientErrors({});
    setDraft(initialDraft.draft);
  }

  if (showDemoReceipt) {
    return (
      <DemoReceiptScreen
        branch={activeBranch}
        doctor={activeDoctor}
        selectedServices={selectedServices}
        isGeneralExam={draft.isGeneralExam}
        selectedDate={draft.selectedDate}
        selectedSlotTime={draft.selectedSlotTime}
        totalDurationMins={totalDurationMins}
        bufferMins={BUFFER_MINS}
        patientName={draft.patientName}
        paymentOption={draft.paymentOption}
        onReset={handleResetWizard}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* S1: 4-Step Booking Progress */}
      <StepProgress
        currentStep={currentStep}
        onStepSelect={(step) => {
          setStepError("");
          setCurrentStep(step);
        }}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Active Step Content */}
        <div className="space-y-6 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              {currentStep === 1 && (
                <ServiceBranchStep
                  selectedServiceSlugs={draft.serviceSlugs}
                  isGeneralExam={draft.isGeneralExam}
                  selectedBranchId={draft.branchId}
                  onToggleService={handleToggleService}
                  onToggleGeneralExam={handleToggleGeneralExam}
                  onSelectBranch={(branchId) =>
                    setDraft((prev) => ({ ...prev, branchId }))
                  }
                  errorMessage={stepError}
                />
              )}

              {currentStep === 2 && (
                <DoctorSlotStep
                  doctors={doctors}
                  isLoadingDoctors={isLoadingDoctors}
                  selectedDoctorId={selectedDoctorId}
                  selectedDate={draft.selectedDate}
                  selectedSlotTime={draft.selectedSlotTime}
                  totalDurationMins={totalDurationMins}
                  bufferMins={BUFFER_MINS}
                  onSelectDoctor={(doctorId) => {
                    setSelectedDoctorId(doctorId);
                    setDraft((prev) => ({
                      ...prev,
                      doctorId,
                      selectedSlotTime: "",
                    }));
                  }}
                  onSelectDate={(selectedDate) =>
                    setDraft((prev) => ({ ...prev, selectedDate }))
                  }
                  onSelectSlot={(selectedSlotTime) => {
                    setStepError("");
                    setDraft((prev) => ({ ...prev, selectedSlotTime }));
                  }}
                  errorMessage={stepError || doctorFetchError}
                />
              )}

              {currentStep === 3 && (
                <PatientDetailsStep
                  patientName={draft.patientName}
                  patientPhone={draft.patientPhone}
                  patientEmail={draft.patientEmail}
                  chiefComplaint={draft.chiefComplaint}
                  painScale={draft.painScale}
                  hasMedicalAlert={draft.hasMedicalAlert}
                  errors={patientErrors}
                  onChangeField={(field, value) => {
                    setPatientErrors((prev) => ({ ...prev, [field]: undefined }));
                    setDraft((prev) => ({ ...prev, [field]: value }));
                  }}
                />
              )}

              {currentStep === 4 && (
                <div className="rounded-card border border-border-clinical bg-canvas p-5 space-y-4">
                  <h2 className="text-lg font-bold text-navy">
                    Review &amp; Confirm Demo Preview
                  </h2>
                  <p className="text-sm text-navy-muted">
                    Verify your selected treatment, specialist, slot time, and
                    demo payment preference on the summary card before viewing
                    the illustrative confirmation receipt.
                  </p>
                  <div className="grid grid-cols-1 gap-3 rounded-lg bg-ice p-4 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-navy-muted/75">Patient</span>
                      <p className="font-bold text-navy">{draft.patientName}</p>
                    </div>
                    <div>
                      <span className="text-navy-muted/75">Contact</span>
                      <p className="font-bold text-navy tabular-nums">
                        {draft.patientPhone} • {draft.patientEmail}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-navy-muted/75">
                        Complaint &amp; Pain Scale
                      </span>
                      <p className="font-semibold text-navy">
                        {draft.chiefComplaint} (Pain: {draft.painScale}/10
                        {draft.hasMedicalAlert ? " • Medical Alert Flagged" : ""}
                        )
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Back / Continue Controls */}
          <div className="flex items-center justify-between gap-3 border-t border-border-clinical pt-4">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={currentStep === 1}
              className="inline-flex min-h-touch items-center gap-2 rounded-lg border border-border-clinical bg-canvas px-4 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover"
            >
              {currentStep < 4 ? (
                <>
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  <span>Preview Demo Confirmation</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* S5: Sticky Summary Card */}
        <div className="lg:col-span-4">
          <BookingSummaryCard
            selectedServices={selectedServices}
            isGeneralExam={draft.isGeneralExam}
            branch={activeBranch}
            doctor={activeDoctor}
            selectedDate={draft.selectedDate}
            selectedSlotTime={draft.selectedSlotTime}
            totalDurationMins={totalDurationMins}
            bufferMins={BUFFER_MINS}
            totalBasePrice={totalBasePrice}
            totalDeposit={totalDeposit}
            paymentOption={draft.paymentOption}
            onChangePaymentOption={(paymentOption) =>
              setDraft((prev) => ({ ...prev, paymentOption }))
            }
            showPaymentToggle={currentStep === 4}
          />
        </div>
      </div>
    </div>
  );
}
