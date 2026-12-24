"use client";

import { AnimatePresence, motion } from "motion/react";

import { StepProgress } from "@/components/appointments/StepProgress";
import { BookingStepContent } from "@/components/appointments/booking/BookingStepContent";
import { BookingNavigation } from "@/components/appointments/booking/BookingNavigation";
import { BookingWizardSummary } from "@/components/appointments/booking/BookingWizardSummary";
import { BookingConfirmationScreen } from "@/components/appointments/booking/BookingConfirmationScreen";

import { useBookingWizard } from "@/hooks/useBookingWizard";

export function BookingWizard() {
  const {
    draft,
    currentStep,
    stepError,
    doctorFetchError,
    patientErrors,

    branches,
    services,
    doctors,
    availability,

    isLoadingBranches,
    isLoadingServices,
    isLoadingDoctors,
    isLoadingAvailability,
    dataError,

    availableDates,
    selectedServices,
    activeBranch,
    activeDoctor,

    totalDurationMins,
    totalBufferMins,
    totalBasePrice,
    totalDeposit,

    dateAvailability,
    isLoadingDateAvailability,

    handleToggleService,
    handleToggleGeneralExam,
    handleSelectBranch,
    handleSelectDoctor,
    handleSelectDate,
    handleSelectSlot,
    handleChangePatientField,
    handleNextStep,
    handlePreviousStep,
    handleStepSelect,
    handleChangePaymentOption,
    bookingMode,
    handleBookingModeChange,
    isAuthenticated,
    handlePatientLogin,
    isSubmitting,
    bookingResult,
    bookingError,
    handleSubmitBooking,
  } = useBookingWizard();

  if (bookingResult) {
    return (
      <BookingConfirmationScreen
        result={bookingResult}
        bookingMode={bookingMode}
        totalDurationMins={totalDurationMins}
        bufferMins={totalBufferMins}
        onBookAnother={() => window.location.reload()}
      />
    );
  }

  return (
    <div className="space-y-8">
      <StepProgress
        currentStep={currentStep}
        onStepSelect={handleStepSelect}
      />

      {dataError && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {dataError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              <BookingStepContent
                currentStep={currentStep}
                draft={draft}
                branches={branches}
                services={services}
                doctors={doctors}
                availability={availability}
                availableDates={availableDates}
                isLoadingBranches={isLoadingBranches}
                isLoadingServices={isLoadingServices}
                isLoadingDoctors={isLoadingDoctors}
                isLoadingAvailability={isLoadingAvailability}
                totalDurationMins={totalDurationMins}
                bufferMins={totalBufferMins}
                patientErrors={patientErrors}
                errorMessage={stepError}
                doctorFetchError={doctorFetchError}
                dateAvailability={dateAvailability}
                isLoadingDateAvailability={isLoadingDateAvailability}

                onToggleService={handleToggleService}
                onToggleGeneralExam={handleToggleGeneralExam}
                onSelectBranch={handleSelectBranch}
                onSelectDoctor={handleSelectDoctor}
                onSelectDate={handleSelectDate}
                onSelectSlot={handleSelectSlot}
                onChangePatientField={handleChangePatientField}
                bookingMode={bookingMode}
                onBookingModeChange={handleBookingModeChange}
                isAuthenticated={isAuthenticated}
                onPatientLogin={handlePatientLogin}
              />
            </motion.div>
          </AnimatePresence>

          {bookingError && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              {bookingError}
            </div>
          )}

          <BookingNavigation
            currentStep={currentStep}
            onPrevious={handlePreviousStep}
            onNext={handleNextStep}
            onConfirm={handleSubmitBooking}
            isLoading={isSubmitting}
            nextDisabled={
              (currentStep === 1 &&
                (isLoadingBranches ||
                  isLoadingServices ||
                  branches.length === 0 ||
                  services.length === 0)) ||
              (currentStep === 2 &&
                (isLoadingDoctors || isLoadingAvailability))
            }
          />
        </div>

        <BookingWizardSummary
          currentStep={currentStep}
          selectedServices={selectedServices}
          isGeneralExam={draft.isGeneralExam}
          branch={activeBranch}
          doctor={activeDoctor}
          selectedDate={draft.selectedDate}
          selectedSlotTime={draft.selectedSlotTime}
          totalDurationMins={totalDurationMins}
          bufferMins={totalBufferMins}
          totalBasePrice={totalBasePrice}
          totalDeposit={totalDeposit}
          paymentOption={draft.paymentOption}
          onChangePaymentOption={handleChangePaymentOption}
        />
      </div>
    </div>
  );
}
