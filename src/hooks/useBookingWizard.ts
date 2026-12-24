
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import {
    getBookingBranches,
    getBookingServices,
    getBookingDoctors,
    getBookingAvailability,
    createPatientBooking,
    createGuestBooking,
    initSslCommerzPayment,
    getSslCommerzPaymentStatus,
    getBookingAccessToken,
    type BookingBranch,
    type BookingService,
    type BookingDoctor,
    type BookingAvailability,
    type PatientBookingResult,
} from "@/services/appointments";

import type { BookingDraft } from "@/types/clinic";
import type { PatientValidationErrors } from "@/components/appointments/PatientDetailsStep";

const BUFFER_MINS = 10;
const DAYS_TO_SHOW = 7;

function getLocalDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function createInitialDraft(
    service: string | null,
    branch: string | null,
    date: string | null,
    time: string | null
): BookingDraft {
    return {
        serviceSlugs: service ? [service] : [],
        isGeneralExam: false,
        branchId: branch ?? "",
        doctorSlug: "",
        doctorId: "",
        selectedDate: date || getLocalDate(new Date()),
        selectedSlotTime: time ?? "",
        patientName: "",
        patientPhone: "",
        patientEmail: "",
        chiefComplaint: "",
        painScale: 3,
        hasMedicalAlert: false,
        paymentOption: "deposit",
    };
}

export function useBookingWizard() {
    const searchParams = useSearchParams();

    const initialDraft = useMemo(
        () =>
            createInitialDraft(
                searchParams.get("service"),
                searchParams.get("branch"),
                searchParams.get("date"),
                searchParams.get("time")
            ),
        [searchParams]
    );

    const [draft, setDraft] = useState<BookingDraft>(initialDraft);
    const [currentStep, setCurrentStep] = useState(1);
    const [stepError, setStepError] = useState("");
    const [doctorFetchError, setDoctorFetchError] = useState("");
    const [patientErrors, setPatientErrors] =
        useState<PatientValidationErrors>({});

    const [branches, setBranches] = useState<BookingBranch[]>([]);
    const [services, setServices] = useState<BookingService[]>([]);
    const [doctors, setDoctors] = useState<BookingDoctor[]>([]);
    const [availability, setAvailability] =
        useState<BookingAvailability | null>(null);

    const [dateAvailability, setDateAvailability] = useState<
        Record<string, boolean>
    >({});
    const [isLoadingDateAvailability, setIsLoadingDateAvailability] =
        useState(false);

    const [isLoadingBranches, setIsLoadingBranches] = useState(true);
    const [isLoadingServices, setIsLoadingServices] = useState(true);
    const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);
    const [isLoadingAvailability, setIsLoadingAvailability] = useState(false);

    const [dataError, setDataError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingResult, setBookingResult] =
        useState<PatientBookingResult | null>(null);
    const [bookingError, setBookingError] = useState("");
    const [bookingMode, setBookingMode] = useState<"patient" | "guest">("guest");
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const availableDates = useMemo(
        () =>
            Array.from({ length: DAYS_TO_SHOW }, (_, index) => {
                const date = new Date();
                date.setDate(date.getDate() + index);
                return getLocalDate(date);
            }),
        []
    );

    const selectedServices = useMemo(
        () => services.filter((service) => draft.serviceSlugs.includes(service.slug)),
        [services, draft.serviceSlugs]
    );

    const activeBranch = branches.find(
        (branch) => branch.id === draft.branchId
    );

    const activeDoctor = doctors.find(
        (doctor) => doctor.id === draft.doctorId
    );

    const totalDurationMins = selectedServices.reduce(
        (total, service) => total + service.durationMins,
        0
    );

    const totalBufferMins = selectedServices.reduce(
        (total, service) =>
            total + Math.max(service.bufferMins, BUFFER_MINS),
        0
    );


    const totalBasePrice = selectedServices.reduce(
        (total, service) => total + Number(service.basePrice),
        0
    );

    const totalDeposit = selectedServices.reduce(
        (total, service) => total + Number(service.depositAmount),
        0
    );

    // Load active branches and services.
    useEffect(() => {
        let cancelled = false;

        async function checkPaymentCallback() {
            const paymentState = searchParams.get("payment");
            const appointmentId = searchParams.get("appointmentId");
            const tranId = searchParams.get("tranId");

            if (!paymentState) return;

            if (paymentState === "success" && appointmentId && tranId) {
                setIsSubmitting(true);
                setBookingError("");

                try {
                    const verified = await getSslCommerzPaymentStatus(
                        appointmentId,
                        tranId
                    );

                    if (cancelled) return;

                    if (verified.payment.status === "Paid") {
                        setBookingResult(verified);
                    } else {
                        setBookingError(
                            "Payment could not be verified. Your appointment was not confirmed."
                        );
                    }
                } catch (err) {
                    if (!cancelled) {
                        setBookingError(
                            err instanceof Error
                                ? err.message
                                : "Unable to verify payment status."
                        );
                    }
                } finally {
                    if (!cancelled) setIsSubmitting(false);
                }
                return;
            }

            if (paymentState === "expired") {
                setBookingError(
                    "Your temporary slot lock expired before payment completed. Please choose a slot again."
                );
                return;
            }

            if (paymentState === "cancelled") {
                setBookingError(
                    "Deposit payment was cancelled and the temporary slot lock was released."
                );
                return;
            }

            if (paymentState === "failed") {
                setBookingError(
                    "Deposit payment failed and the temporary slot lock was released. Please try again or select Pay at Clinic."
                );
            }
        }

        void checkPaymentCallback();

        return () => {
            cancelled = true;
        };
    }, [searchParams]);

    useEffect(() => {
        let cancelled = false;

        async function loadBookingData() {
            setDataError("");

            try {
                const [branchData, serviceData] = await Promise.all([
                    getBookingBranches(),
                    getBookingServices(),
                ]);

                if (cancelled) return;

                setBranches(branchData);
                setServices(serviceData);

                setDraft((previous) => ({
                    ...previous,
                    branchId: branchData.some(
                        (item) => item.id === previous.branchId
                    )
                        ? previous.branchId
                        : "",
                    serviceSlugs: previous.serviceSlugs.filter((slug) =>
                        serviceData.some((item) => item.slug === slug)
                    ),
                }));
            } catch (error) {
                if (!cancelled) {
                    console.error("BOOKING DATA ERROR:", error);
                    setDataError(
                        error instanceof Error
                            ? error.message
                            : "Unable to load booking information."
                    );
                }
            } finally {
                if (!cancelled) {
                    setIsLoadingBranches(false);
                    setIsLoadingServices(false);
                }
            }
        }

        loadBookingData();

        return () => {
            cancelled = true;
        };
    }, []);
    const selectedServiceIds = useMemo(
        () => selectedServices.map((service) => service.id),
        [selectedServices]
    );
    const serviceIdsKey = selectedServiceIds.join(",");

    // Load dentists assigned to the selected branch.
    useEffect(() => {
        let cancelled = false;

        async function loadDoctors() {
            setDoctors([]);
            setAvailability(null);
            setDoctorFetchError("");

            if (!draft.branchId) {
                setIsLoadingDoctors(false);
                return;
            }

            setIsLoadingDoctors(true);

            try {
                const result = await getBookingDoctors(draft.branchId, selectedServiceIds);

                if (cancelled) return;

                setDoctors(result);

                setDraft((previous) => {
                    const doctorExists = result.some(
                        (doctor) => doctor.id === previous.doctorId
                    );

                    return {
                        ...previous,
                        doctorId: doctorExists ? previous.doctorId : "",
                        doctorSlug: "",
                        selectedSlotTime: "",
                    };
                });
            } catch (error) {
                if (!cancelled) {
                    console.error("DOCTOR FETCH ERROR:", error);
                    setDoctorFetchError(
                        error instanceof Error
                            ? error.message
                            : "Unable to load dentists for this branch."
                    );
                }
            } finally {
                if (!cancelled) setIsLoadingDoctors(false);
            }
        }

        loadDoctors();

        return () => {
            cancelled = true;
        };
    }, [draft.branchId, serviceIdsKey]);

    useEffect(() => {
        let cancelled = false;

        async function checkAuthentication() {
            try {
                const token = await getBookingAccessToken();

                if (!cancelled) {
                    setIsAuthenticated(Boolean(token));

                    if (token) {
                        setBookingMode("patient");
                    }
                }
            } catch (error) {
                console.error("BOOKING AUTH CHECK ERROR:", error);
            }
        }

        checkAuthentication();

        return () => {
            cancelled = true;
        };
    }, []);



    // const serviceIdsKey = selectedServiceIds.join(",");

    // Check availability for each date in the weekly calendar.
    useEffect(() => {
        let cancelled = false;

        async function loadDateAvailability() {
            setDateAvailability({});

            if (
                !draft.branchId ||
                !draft.doctorId ||
                selectedServiceIds.length === 0
            ) {
                setIsLoadingDateAvailability(false);
                return;
            }

            setIsLoadingDateAvailability(true);

            try {
                const results = await Promise.all(
                    availableDates.map(async (date) => {
                        try {
                            const result = await getBookingAvailability({
                                branchId: draft.branchId,
                                dentistId: draft.doctorId,
                                date,
                                serviceIds: selectedServiceIds,
                            });

                            return [
                                date,
                                result.slots.some(
                                    (slot) => slot.availableChairs.length > 0
                                )
                            ] as const;
                        } catch (error) {
                            console.error(
                                `DATE AVAILABILITY ERROR (${date}):`,
                                error
                            );

                            return [date, false] as const;
                        }
                    })
                );

                if (!cancelled) {
                    setDateAvailability(Object.fromEntries(results));
                }
            } finally {
                if (!cancelled) {
                    setIsLoadingDateAvailability(false);
                }
            }
        }

        loadDateAvailability();

        return () => {
            cancelled = true;
        };
    }, [
        draft.branchId,
        draft.doctorId,
        serviceIdsKey,
        availableDates,
    ]);

    // Fetch live availability for the selected dentist, date and services.
    useEffect(() => {
        let cancelled = false;

        async function loadAvailability() {
            setAvailability(null);

            if (
                !draft.branchId ||
                !draft.doctorId ||
                !draft.selectedDate ||
                selectedServiceIds.length === 0
            ) {
                setIsLoadingAvailability(false);
                return;
            }

            setIsLoadingAvailability(true);
            setStepError("");

            try {
                const result = await getBookingAvailability({
                    branchId: draft.branchId,
                    dentistId: draft.doctorId,
                    date: draft.selectedDate,
                    serviceIds: selectedServiceIds,
                });

                if (!cancelled) setAvailability(result);
            } catch (error) {
                if (!cancelled) {
                    console.error("AVAILABILITY ERROR:", error);
                    setStepError(
                        error instanceof Error
                            ? error.message
                            : "Unable to load available slots."
                    );
                }
            } finally {
                if (!cancelled) setIsLoadingAvailability(false);
            }
        }

        loadAvailability();

        return () => {
            cancelled = true;
        };
    }, [
        draft.branchId,
        draft.doctorId,
        draft.selectedDate,
        serviceIdsKey,
    ]);

    const handleToggleService = useCallback((slug: string) => {
        setStepError("");

        setDraft((previous) => {
            const exists = previous.serviceSlugs.includes(slug);

            return {
                ...previous,
                isGeneralExam: false,
                serviceSlugs: exists
                    ? previous.serviceSlugs.filter((item) => item !== slug)
                    : [...previous.serviceSlugs, slug],
                selectedSlotTime: "",
            };
        });
    }, []);

    const handleToggleGeneralExam = useCallback(() => {
        const generalExam = services.find(
            (service) => service.slug === "general-exam"
        );

        if (!generalExam) {
            setStepError(
                "General Exam is not configured as an active service yet. Please contact the clinic."
            );
            return;
        }

        setStepError("");

        setDraft((previous) => {
            const isSelected = previous.isGeneralExam;

            return {
                ...previous,
                isGeneralExam: !isSelected,
                serviceSlugs: isSelected ? [] : [generalExam.slug],
                selectedSlotTime: "",
            };
        });
    }, [services]);

    const handleSelectBranch = useCallback((branchId: string) => {
        setStepError("");

        setDraft((previous) => ({
            ...previous,
            branchId,
            doctorId: "",
            doctorSlug: "",
            selectedSlotTime: "",
        }));
    }, []);

    const handleSelectDoctor = useCallback((doctorId: string) => {
        setStepError("");

        setDraft((previous) => ({
            ...previous,
            doctorId,
            doctorSlug: "",
            selectedSlotTime: "",
        }));
    }, []);

    const handleSelectDate = useCallback((date: string) => {
        setStepError("");

        setDraft((previous) => ({
            ...previous,
            selectedDate: date,
            selectedSlotTime: "",
        }));
    }, []);

    const handleSelectSlot = useCallback((slot: string) => {
        setStepError("");

        setDraft((previous) => ({
            ...previous,
            selectedSlotTime: slot,
        }));
    }, []);

    const handleChangePatientField = useCallback(
        (field: string, value: string | number | boolean) => {
            setPatientErrors((previous) => ({
                ...previous,
                [field]: undefined,
            }));

            setDraft((previous) => ({
                ...previous,
                [field]: value,
            }));
        },
        []
    );

    const handlePatientLogin = useCallback(() => {
        window.location.href = "/login?redirect=/book";
    }, []);

    const handleBookingModeChange = useCallback(
        (mode: "patient" | "guest") => {
            setBookingMode(mode);

            if (mode === "patient") {
                handlePatientLogin();
            }
        },
        [handlePatientLogin]
    );

    const validatePatientFields = useCallback(() => {
        const errors: PatientValidationErrors = {};

        if (bookingMode === "guest") {
            if (!draft.patientName.trim()) {
                errors.patientName = "Please enter a patient name.";
            }

            if (
                !draft.patientPhone.trim() ||
                draft.patientPhone.trim().length < 7
            ) {
                errors.patientPhone = "Please enter a valid phone number.";
            }
        }

        if (
            draft.patientEmail.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.patientEmail.trim())
        ) {
            errors.patientEmail = "Please enter a valid email address.";
        }

        if (!draft.chiefComplaint.trim()) {
            errors.chiefComplaint = "Please describe your reason for visiting.";
        }

        setPatientErrors(errors);

        return Object.keys(errors).length === 0;
    }, [draft, bookingMode]);

    const handleNextStep = useCallback(() => {
        setStepError("");

        if (currentStep === 1) {
            if (!draft.branchId) {
                setStepError("Please select a clinic branch.");
                return;
            }

            if (draft.serviceSlugs.length === 0) {
                setStepError("Please select at least one treatment or General Exam.");
                return;
            }

            if (selectedServices.length !== draft.serviceSlugs.length) {
                setStepError("One or more selected treatments are unavailable.");
                return;
            }

            setCurrentStep(2);
            return;
        }

        if (currentStep === 2) {
            if (!draft.doctorId) {
                setStepError("Please select a dentist.");
                return;
            }

            if (!draft.selectedSlotTime) {
                setStepError("Please choose an available time slot.");
                return;
            }

            setCurrentStep(3);
            return;
        }

        if (currentStep === 3) {
            if (!validatePatientFields()) return;

            setCurrentStep(4);
            return;
        }
    }, [
        currentStep,
        draft,
        selectedServices,
        validatePatientFields,
    ]);

    const handlePreviousStep = useCallback(() => {
        setStepError("");
        setCurrentStep((previous) => Math.max(1, previous - 1));
    }, []);


    const handleStepSelect = useCallback((step: number) => {
        setStepError("");
        setCurrentStep(step);
    }, []);

    const handleSubmitBooking = useCallback(async () => {
        if (isSubmitting) return;

        setBookingError("");
        setBookingResult(null);

        if (
            !draft.branchId ||
            !draft.doctorId ||
            !draft.selectedDate ||
            !draft.selectedSlotTime ||
            selectedServiceIds.length === 0
        ) {
            setBookingError("Please complete your appointment selection.");
            setCurrentStep(2);
            return;
        }

        if (!validatePatientFields()) {
            setCurrentStep(3);
            return;
        }

        setIsSubmitting(true);

        try {
            const accessToken = await getBookingAccessToken();

            if (bookingMode === "patient" && !accessToken) {
                throw new Error("Please log in to your patient account before booking.");
            }

            let appointmentDate: string;

            const rawSlot = draft.selectedSlotTime.trim();
            const isoCandidate = new Date(rawSlot);

            if (
                rawSlot.includes("T") &&
                !Number.isNaN(isoCandidate.getTime()) &&
                (rawSlot.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(rawSlot))
            ) {
                appointmentDate = isoCandidate.toISOString();
            } else {
                const timeMatch = rawSlot.match(
                    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
                );

                if (!timeMatch) {
                    throw new Error("Invalid appointment time.");
                }

                let hours = Number(timeMatch[1]);
                const minutes = Number(timeMatch[2]);
                const meridiem = timeMatch[3]?.toUpperCase();

                if (meridiem === "PM" && hours !== 12) hours += 12;
                if (meridiem === "AM" && hours === 12) hours = 0;

                const hh = String(hours).padStart(2, "0");
                const mm = String(minutes).padStart(2, "0");
                appointmentDate = new Date(
                    `${draft.selectedDate}T${hh}:${mm}:00+06:00`
                ).toISOString();
            }

            if (draft.paymentOption === "deposit" && totalDeposit <= 0) {
                throw new Error(
                    "The selected treatment(s) do not require a deposit. Please select Pay at Clinic."
                );
            }

            const payload = {
                branchId: draft.branchId,
                dentistId: draft.doctorId,
                serviceIds: selectedServiceIds,
                appointmentDate,
                reason: draft.chiefComplaint.trim(),
                painScale: draft.painScale,
                hasMedicalAlert: draft.hasMedicalAlert,
                paymentOption:
                    draft.paymentOption === "deposit"
                        ? ("Deposit" as const)
                        : ("PayAtClinic" as const),
            };

            const result =
                bookingMode === "patient"
                    ? await createPatientBooking(payload)
                    : await createGuestBooking({
                        ...payload,
                        guestName: draft.patientName.trim(),
                        guestPhone: draft.patientPhone.trim(),
                        guestEmail: draft.patientEmail.trim() || undefined,
                    });

            if (draft.paymentOption === "deposit") {
                const sslSession = await initSslCommerzPayment(
                    result.appointment.id
                );
                window.location.href = sslSession.gatewayPageUrl;
                return;
            }

            setBookingResult(result);
        } catch (error) {
            console.error("BOOKING SUBMISSION ERROR:", error);

            setBookingError(
                error instanceof Error
                    ? error.message
                    : "Unable to create appointment."
            );
        } finally {
            setIsSubmitting(false);
        }
    }, [isSubmitting, draft, selectedServiceIds, validatePatientFields, bookingMode, totalDeposit]);

    const handleChangePaymentOption = useCallback(
        (paymentOption: BookingDraft["paymentOption"]) => {
            setDraft((previous) => ({
                ...previous,
                paymentOption,
            }));
        },
        []
    );

    return {
        draft,
        bookingMode,
        handleBookingModeChange,
        isAuthenticated,
        handlePatientLogin,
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

        dateAvailability,
        isLoadingDateAvailability,

        availableDates,
        selectedServices,
        activeBranch,
        activeDoctor,

        totalDurationMins,
        totalBufferMins,
        totalBasePrice,
        totalDeposit,

        isSubmitting,
        bookingResult,
        bookingError,
        handleSubmitBooking,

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
    };
}
