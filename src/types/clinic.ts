export type ServiceCategory =
  | "Preventive"
  | "Cosmetic"
  | "Implants"
  | "Orthodontics"
  | "Endodontics"
  | "Pediatric"
  | "Emergency";

export type CaseCategory =
  | "Veneers"
  | "Aligners"
  | "Implants"
  | "Whitening"
  | "Full Rehab";

export type SlotPeriod = "Morning" | "Afternoon" | "Evening";

export interface ClinicBranch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hoursSummary: string;
  dailyHours: { day: string; hours: string }[];
  parkingNote: string;
  accessibilityNote: string;
  isDemo: true;
}

export interface ProcedureStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface CalculatorMaterialTier {
  id: string;
  label: string;
  priceMultiplier: number;
}

export interface CalculatorMeta {
  supportsQuantity: boolean;
  unitLabel: string;
  maxQuantity: number;
  materialTiers?: CalculatorMaterialTier[];
  supportsOrthoDuration?: boolean;
  orthoDurationsMonths?: number[];
}

export interface DentalService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  overview: string;
  anesthesiaNote: string;
  durationMins: number;
  bufferMins: number;
  basePrice: number;
  depositRequired: number;
  iconName: string;
  symptoms: string[];
  steps: ProcedureStep[];
  faqs: ServiceFaq[];
  contraindications: string[];
  postOpSummary: string;
  calculatorMeta: CalculatorMeta;
}

export interface MockTimeSlot {
  id: string;
  time: string;
  period: SlotPeriod;
  isAvailable: boolean;
  isDemo: true;
}

export interface DoctorDaySchedule {
  dayLabel: string;
  dateLabel: string;
  slots: MockTimeSlot[];
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  credentials: string;
  specialty: ServiceCategory;
  demoLicenseId: string;
  yearsExperience: number;
  branchId: string;
  gender: "Female" | "Male";
  languages: string[];
  bio: string;
  portraitPlaceholderLabel: string;
  demoRating: number;
  demoNextSlotLabel: string;
  availableToday: boolean;
  serviceSlugs: string[];
  weeklySchedule: DoctorDaySchedule[];
  isDemo: true;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: CaseCategory;
  serviceSlug: string;
  doctorSlug: string;
  diagnosis: string;
  treatmentTime: string;
  procedureTags: string[];
  demoConsentRefId: string;
  beforePlaceholderLabel: string;
  afterPlaceholderLabel: string;
  isDemo: true;
}

export interface PatientReview {
  id: string;
  authorAlias: string;
  serviceTag: string;
  doctorSlug: string;
  demoRating: number;
  comment: string;
  dateLabel: string;
  isDemo: true;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  authorDoctorSlug: string;
  authorName: string;
  readTimeMins: number;
  publishedLabel: string;
  imagePlaceholderLabel: string;
  isDemo: true;
}

export interface OralCareProduct {
  id: string;
  name: string;
  category: "Electric Brushes" | "Toothpaste" | "Whitening Kits" | "Accessories";
  price: number;
  shortDescription: string;
  usageNote: string;
  imagePlaceholderLabel: string;
  isDemo: true;
}

export interface BookingDraft {
  serviceSlugs: string[];
  isGeneralExam: boolean;
  branchId: string;
  doctorSlug: string;
  doctorId: string; // Add this
  selectedDate: string;
  selectedSlotTime: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  chiefComplaint: string;
  painScale: number;
  hasMedicalAlert: boolean;
  paymentOption: "deposit" | "pay-at-clinic";
}
