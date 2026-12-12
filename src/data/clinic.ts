import type { ClinicBranch, PatientReview } from "@/types/clinic";

export const CLINIC_BRAND = {
  name: "Serene Dental Care",
  tagline: "Clinical Dental Care, Oral Surgery & Orthodontics",
  emergencyPhone: "+1 (555) 019-9111 (Demo Hotline)",
  demoTrustMetric: "4.9★ Demo Rating • 1,200+ Sample Visits",
  acceptedPayments: [
    "Stripe Cards",
    "Apple / Google Pay",
    "SSLCommerz",
    "bKash",
    "Nagad",
  ],
} as const;

export const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: "branch-central",
    name: "Central Clinical Wing (Demo)",
    address: "100 Demo Clinical Plaza, Suite 200, Sample City",
    phone: "+1 (555) 010-1000",
    hoursSummary: "Open Today: 9:00 AM – 9:00 PM",
    dailyHours: [
      { day: "Mon – Fri", hours: "9:00 AM – 9:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 6:00 PM" },
      { day: "Sunday", hours: "10:00 AM – 4:00 PM (Urgent Care)" },
    ],
    parkingNote: "Demo patient parking available at Ground Level Bay A.",
    accessibilityNote: "Step-free elevator access and wheelchair-ready operatories.",
    isDemo: true,
  },
  {
    id: "branch-north",
    name: "Northside Orthodontics Studio (Demo)",
    address: "240 Sample Wellness Ave, Floor 3, Sample City",
    phone: "+1 (555) 010-2000",
    hoursSummary: "Open Today: 10:00 AM – 8:00 PM",
    dailyHours: [
      { day: "Mon – Fri", hours: "10:00 AM – 8:00 PM" },
      { day: "Saturday", hours: "10:00 AM – 5:00 PM" },
      { day: "Sunday", hours: "Closed" },
    ],
    parkingNote: "Dedicated 2-hour demo visitor parking behind North Building.",
    accessibilityNote: "Accessible reception desk and ground-level entry ramp.",
    isDemo: true,
  },
];

export const CARE_JOURNEY_STEPS = [
  {
    step: 1,
    title: "Book Online",
    description:
      "Select your treatment, preferred branch, and an open chair time slot in under a minute.",
    iconName: "CalendarCheck",
  },
  {
    step: 2,
    title: "3D CBCT Scan",
    description:
      "Low-dose digital imaging and intraoral scanning map your dental anatomy with clinical precision.",
    iconName: "ScanLine",
  },
  {
    step: 3,
    title: "Pain-Free Procedure",
    description:
      "Gentle local anesthesia protocols and calm operatories designed to minimize dental anxiety.",
    iconName: "ShieldCheck",
  },
  {
    step: 4,
    title: "Digital Follow-Up",
    description:
      "Clear post-op care checklists, digital treatment summaries, and scheduled hygiene recall reminders.",
    iconName: "ClipboardCheck",
  },
] as const;

export const STERILIZATION_HIGHLIGHTS = [
  {
    title: "Class-B Autoclave Sterilization",
    detail:
      "Every handpiece and surgical instrument undergoes vacuum steam sterilization cycles between patients.",
  },
  {
    title: "10-Minute Chair Sanitization Buffer",
    detail:
      "All scheduled appointments include a dedicated 10-minute operatory disinfection buffer.",
  },
  {
    title: "3D CBCT & Intraoral Scanners",
    detail:
      "Digital impressions and 3D diagnostics reduce chair time and eliminate messy traditional molds.",
  },
] as const;

export const DEMO_PATIENT_REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    authorAlias: "Demo Patient A.",
    serviceTag: "Dental Implants",
    doctorSlug: "dr-ariful-hassan",
    demoRating: 5,
    comment:
      "Demo feedback: The 3D scan walkthrough made the entire implant plan easy to understand with zero surprises on cost.",
    dateLabel: "Demo Entry • Oct 2026",
    isDemo: true,
  },
  {
    id: "rev-2",
    authorAlias: "Demo Patient B.",
    serviceTag: "Clear Aligners",
    doctorSlug: "dr-nadia-rahman",
    demoRating: 5,
    comment:
      "Demo feedback: Calm clinical environment, punctual chair schedule, and clear monthly installment breakdown.",
    dateLabel: "Demo Entry • Nov 2026",
    isDemo: true,
  },
  {
    id: "rev-3",
    authorAlias: "Demo Patient C.",
    serviceTag: "Root Canal Therapy",
    doctorSlug: "dr-tariq-mahmud",
    demoRating: 5,
    comment:
      "Demo feedback: Came in with severe toothache and was seen promptly with gentle anesthesia and clear post-op notes.",
    dateLabel: "Demo Entry • Nov 2026",
    isDemo: true,
  },
];
