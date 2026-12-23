
"use client";

import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    LoaderCircle,
} from "lucide-react";

interface BookingNavigationProps {
    currentStep: number;
    onPrevious: () => void;
    onNext: () => void;
    onConfirm?: () => void;
    nextDisabled?: boolean;
    isLoading?: boolean;
}

export function BookingNavigation({
    currentStep,
    onPrevious,
    onNext,
    onConfirm,
    nextDisabled = false,
    isLoading = false,
}: BookingNavigationProps) {
    const isLastStep = currentStep === 4;

    return (
        <div className="flex items-center justify-between gap-3 border-t border-border-clinical pt-4">
            <button
                type="button"
                onClick={onPrevious}
                disabled={currentStep === 1 || isLoading}
                className="inline-flex min-h-touch items-center gap-2 rounded-lg border border-border-clinical bg-canvas px-4 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-45"
            >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                <span>Back</span>
            </button>

            <button
                type="button"
                onClick={isLastStep ? onConfirm : onNext}
                disabled={
                    nextDisabled ||
                    isLoading ||
                    (isLastStep && !onConfirm)
                }
                className="inline-flex min-h-touch items-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-canvas transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isLoading ? (
                    <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        <span>Booking...</span>
                    </>
                ) : isLastStep ? (
                    <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Confirm Booking</span>
                    </>
                ) : (
                    <>
                        <span>Continue</span>
                        <ArrowRight className="h-4 w-4" />
                    </>
                )}
            </button>
        </div>
    );
}
