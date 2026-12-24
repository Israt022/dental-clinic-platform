
"use client";

import { ServiceBranchStep } from "@/components/appointments/ServiceBranchStep";
import { DoctorSlotStep } from "@/components/appointments/DoctorSlotStep";
import { PatientDetailsStep, type PatientValidationErrors } from "@/components/appointments/PatientDetailsStep";
import { BookingReviewStep } from "./BookingReviewStep";
import type { BookingDraft } from "@/types/clinic";
import type {
    BookingBranch,
    BookingDoctor,
    BookingService,
    BookingAvailability,
} from "@/services/appointments";


interface BookingStepContentProps {
    currentStep: number;
    draft: BookingDraft;
    branches: BookingBranch[];
    services: BookingService[];
    doctors: BookingDoctor[];
    availability: BookingAvailability | null;
    availableDates: string[];
    isLoadingBranches: boolean;
    isLoadingServices: boolean;
    isLoadingDoctors: boolean;
    isLoadingAvailability: boolean;
    totalDurationMins: number;
    bufferMins: number;
    patientErrors: PatientValidationErrors;
    errorMessage: string;
    doctorFetchError: string;
    dateAvailability: Record<string, boolean>;
    isLoadingDateAvailability: boolean;

    onToggleService: (slug: string) => void;
    onToggleGeneralExam: () => void;
    onSelectBranch: (branchId: string) => void;
    onSelectDoctor: (doctorId: string) => void;
    onSelectDate: (date: string) => void;
    onSelectSlot: (slot: string) => void;
    onChangePatientField: (field: string, value: string | number | boolean) => void;
    bookingMode: "patient" | "guest";
    onBookingModeChange: (mode: "patient" | "guest") => void;
    isAuthenticated: boolean;
    onPatientLogin: () => void;
}

export function BookingStepContent({
    currentStep,
    draft,
    branches,
    services,
    doctors,
    availability,
    availableDates,
    isLoadingBranches,
    isLoadingServices,
    isLoadingDoctors,
    isLoadingAvailability,
    totalDurationMins,
    bufferMins,
    patientErrors,
    errorMessage,
    doctorFetchError,
    dateAvailability,
    isLoadingDateAvailability,

    onToggleService,
    onToggleGeneralExam,
    onSelectBranch,
    onSelectDoctor,
    onSelectDate,
    onSelectSlot,
    onChangePatientField,
    bookingMode,
    onBookingModeChange,
    isAuthenticated,
    onPatientLogin,
}: BookingStepContentProps) {
    if (currentStep === 1) {
        return (
            <ServiceBranchStep
                branches={branches}
                services={services}
                isLoadingBranches={isLoadingBranches}
                isLoadingServices={isLoadingServices}
                selectedServiceSlugs={draft.serviceSlugs}
                isGeneralExam={draft.isGeneralExam}
                selectedBranchId={draft.branchId}
                onToggleService={onToggleService}
                onToggleGeneralExam={onToggleGeneralExam}
                onSelectBranch={onSelectBranch}
                errorMessage={errorMessage}
            />
        );
    }

    if (currentStep === 2) {
        return (
            <DoctorSlotStep
                doctors={doctors}
                isLoadingDoctors={isLoadingDoctors}
                isLoadingAvailability={isLoadingAvailability}
                selectedDoctorId={draft.doctorId}
                selectedDate={draft.selectedDate}
                selectedSlotTime={draft.selectedSlotTime}
                availableDates={availableDates}
                availability={availability}
                totalDurationMins={totalDurationMins}
                bufferMins={bufferMins}
                dateAvailability={dateAvailability}
                isLoadingDateAvailability={isLoadingDateAvailability}
                onSelectDoctor={onSelectDoctor}
                onSelectDate={onSelectDate}
                onSelectSlot={onSelectSlot}
                errorMessage={errorMessage || doctorFetchError}
            />
        );
    }

    if (currentStep === 3) {
        return (
            <PatientDetailsStep
                patientName={draft.patientName}
                patientPhone={draft.patientPhone}
                patientEmail={draft.patientEmail}
                chiefComplaint={draft.chiefComplaint}
                painScale={draft.painScale}
                hasMedicalAlert={draft.hasMedicalAlert}
                errors={patientErrors}
                onChangeField={onChangePatientField}
                bookingMode={bookingMode}
                onBookingModeChange={onBookingModeChange}
                isAuthenticated={isAuthenticated}
                onPatientLogin={onPatientLogin}
            />
        );
    }

    if (currentStep === 4) {
        return (
            <BookingReviewStep
                patientName={draft.patientName}
                patientPhone={draft.patientPhone}
                patientEmail={draft.patientEmail}
                chiefComplaint={draft.chiefComplaint}
                painScale={draft.painScale}
                hasMedicalAlert={draft.hasMedicalAlert}
                paymentOption={draft.paymentOption}
            />
        );
    }

    return null;
}
