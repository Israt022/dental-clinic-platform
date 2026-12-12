import type { DentalService } from "@/types/clinic";

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "srv-general-cleaning",
    slug: "general-dentistry-exam-cleaning",
    name: "General Dentistry & Ultrasonic Cleaning",
    category: "Preventive",
    shortDescription:
      "Comprehensive 32-tooth oral exam, digital X-ray screening, and gentle ultrasonic scaling & polishing.",
    overview:
      "Preventive checkups establish a complete baseline of your enamel, gums, and bite alignment while removing plaque and tartar buildup comfortably.",
    anesthesiaNote: "Topical numbing gel available on request for sensitive gums.",
    durationMins: 30,
    bufferMins: 10,
    basePrice: 85,
    depositRequired: 0,
    iconName: "Stethoscope",
    symptoms: ["bleeding gums", "plaque", "checkup", "cleaning", "bad breath"],
    steps: [
      {
        stepNumber: 1,
        title: "Digital Exam & Screening",
        description: "Full 32-tooth assessment and periodontal gum health check.",
      },
      {
        stepNumber: 2,
        title: "Ultrasonic Scaling & Polish",
        description: "Gentle removal of calculus and surface stains.",
      },
      {
        stepNumber: 3,
        title: "Preventive Care Plan",
        description: "Personalized hygiene guidance and 6-month recall scheduling.",
      },
    ],
    faqs: [
      {
        question: "How often should I schedule a preventive cleaning?",
        answer:
          "Most patients benefit from an exam and ultrasonic cleaning every 6 months.",
      },
      {
        question: "Does ultrasonic scaling hurt?",
        answer:
          "It uses gentle water-cooled vibrations; topical desensitizing gel is used if needed.",
      },
    ],
    contraindications: [
      "Active acute oral infection may require targeted treatment prior to routine polishing.",
    ],
    postOpSummary:
      "Avoid staining beverages (coffee, tea) for 2 hours if fluoride polish was applied.",
    calculatorMeta: {
      supportsQuantity: true,
      unitLabel: "Visits / Members",
      maxQuantity: 4,
    },
  },
  {
    id: "srv-veneers-whitening",
    slug: "cosmetic-veneers-and-whitening",
    name: "Cosmetic Veneers & Whitening",
    category: "Cosmetic",
    shortDescription:
      "Custom porcelain or composite veneers and enamel-safe in-clinic whitening tailored to natural facial harmony.",
    overview:
      "Designed for chipped, discolored, or unevenly spaced teeth using digital smile previews and shade-matched ceramic artistry.",
    anesthesiaNote: "Local comfort anesthesia used during minimal-prep veneer shaping.",
    durationMins: 45,
    bufferMins: 10,
    basePrice: 320,
    depositRequired: 50,
    iconName: "Sparkles",
    symptoms: ["stained teeth", "chipped tooth", "gaps", "whitening", "veneers"],
    steps: [
      {
        stepNumber: 1,
        title: "Digital Smile Scan",
        description: "Shade mapping and 3D smile proportion preview.",
      },
      {
        stepNumber: 2,
        title: "Minimal Prep / Whitening Session",
        description: "Enamel-safe whitening gel or conservative veneer preparation.",
      },
      {
        stepNumber: 3,
        title: "Final Bonding & Bite Check",
        description: "Precision bonding and high-gloss polishing.",
      },
    ],
    faqs: [
      {
        question: "How long do porcelain veneers last?",
        answer:
          "With proper oral hygiene and regular checkups, porcelain veneers typically last 10–15 years.",
      },
      {
        question: "Will whitening cause sensitivity?",
        answer:
          "Our clinical formula includes desensitizing minerals to keep post-visit sensitivity minimal.",
      },
    ],
    contraindications: [
      "Untreated cavities or active gum disease must be resolved before cosmetic bonding or whitening.",
    ],
    postOpSummary:
      "Follow a 48-hour white diet after whitening and wear a nightguard if you clench.",
    calculatorMeta: {
      supportsQuantity: true,
      unitLabel: "Teeth",
      maxQuantity: 12,
      materialTiers: [
        { id: "whitening", label: "In-Clinic Whitening (Full Arch)", priceMultiplier: 1 },
        { id: "composite", label: "Composite Veneer (Per Tooth)", priceMultiplier: 1.2 },
        { id: "porcelain", label: "Porcelain Veneer (Per Tooth)", priceMultiplier: 2.1 },
      ],
    },
  },
  {
    id: "srv-clear-aligners",
    slug: "orthodontics-and-clear-aligners",
    name: "Orthodontics & Clear Aligners",
    category: "Orthodontics",
    shortDescription:
      "Removable transparent aligners and precision ceramic/metal braces guided by 3D digital bite simulation.",
    overview:
      "Gradually aligns crowded teeth, overbites, and spacing concerns with predictable digital milestones and flexible monthly plans.",
    anesthesiaNote: "Non-invasive, pain-free 3D intraoral scanning — no anesthesia required.",
    durationMins: 45,
    bufferMins: 10,
    basePrice: 1800,
    depositRequired: 150,
    iconName: "Smile",
    symptoms: ["crooked teeth", "overbite", "gaps", "braces", "aligners"],
    steps: [
      {
        stepNumber: 1,
        title: "3D Intraoral Scan",
        description: "Capture digital bite models and preview projected alignment.",
      },
      {
        stepNumber: 2,
        title: "Aligner / Bracket Fitting",
        description: "Receive your custom aligner sequence or low-profile brackets.",
      },
      {
        stepNumber: 3,
        title: "Milestone Progress Checks",
        description: "Brief 15–20 minute progress reviews every 6–8 weeks.",
      },
    ],
    faqs: [
      {
        question: "How many hours a day must clear aligners be worn?",
        answer: "20 to 22 hours per day for predictable movement.",
      },
      {
        question: "Are installment plans available?",
        answer: "Yes, 0% milestone installment splits are available in the Cost Calculator.",
      },
    ],
    contraindications: [
      "Severe skeletal jaw discrepancies may require combined orthodontic-surgical planning.",
    ],
    postOpSummary:
      "Clean aligners daily with lukewarm water and transition to retainers after completion.",
    calculatorMeta: {
      supportsQuantity: false,
      unitLabel: "Case",
      maxQuantity: 1,
      materialTiers: [
        { id: "metal", label: "Self-Ligating Metal Braces", priceMultiplier: 0.85 },
        { id: "ceramic", label: "Aesthetic Ceramic Braces", priceMultiplier: 1 },
        { id: "aligners", label: "3D Clear Aligners", priceMultiplier: 1.25 },
      ],
      supportsOrthoDuration: true,
      orthoDurationsMonths: [6, 12, 18],
    },
  },
  {
    id: "srv-dental-implants",
    slug: "dental-implants",
    name: "Dental Implants",
    category: "Implants",
    shortDescription:
      "3D CBCT-guided titanium implants topped with lifelike zirconia crowns for permanent tooth replacement.",
    overview:
      "Restores natural chewing strength and prevents jawbone loss using computer-guided surgical placement and biocompatible titanium fixtures.",
    anesthesiaNote: "Buffered local anesthesia with optional anxiety-reduction protocol.",
    durationMins: 60,
    bufferMins: 10,
    basePrice: 1200,
    depositRequired: 150,
    iconName: "ShieldPlus",
    symptoms: ["missing tooth", "loose denture", "implant", "crown"],
    steps: [
      {
        stepNumber: 1,
        title: "3D CBCT Bone Mapping",
        description: "Evaluate bone density and nerve pathways for guided safety.",
      },
      {
        stepNumber: 2,
        title: "Guided Implant Placement",
        description: "Precision placement of the titanium fixture with minimal recovery time.",
      },
      {
        stepNumber: 3,
        title: "Zirconia Crown Restoration",
        description: "Custom shade-matched crown attached after healing integration.",
      },
    ],
    faqs: [
      {
        question: "How long does implant integration take?",
        answer:
          "Typically 8–12 weeks for osseointegration before the final permanent crown is placed.",
      },
    ],
    contraindications: [
      "Uncontrolled diabetes or heavy smoking can impair healing and requires medical clearance.",
    ],
    postOpSummary:
      "Stick to soft cool foods for 48 hours and follow prescribed antimicrobial rinse.",
    calculatorMeta: {
      supportsQuantity: true,
      unitLabel: "Implants",
      maxQuantity: 6,
      materialTiers: [
        { id: "porcelain-crown", label: "Standard Implant + Porcelain Crown", priceMultiplier: 1 },
        { id: "zirconia-crown", label: "Guided Implant + Zirconia Crown", priceMultiplier: 1.25 },
      ],
    },
  },
  {
    id: "srv-root-canal",
    slug: "root-canal-endodontics",
    name: "Root Canal Therapy (Endodontics)",
    category: "Endodontics",
    shortDescription:
      "Single-visit microscope-assisted endodontic therapy to relieve acute toothache and save natural teeth.",
    overview:
      "Eliminates deep nerve infection painlessly using rotary instrumentation, apex locators, and sealed biocompatible obturation.",
    anesthesiaNote: "Deep targeted local anesthesia ensures a pain-free procedure.",
    durationMins: 60,
    bufferMins: 10,
    basePrice: 280,
    depositRequired: 40,
    iconName: "Activity",
    symptoms: ["toothache", "sensitivity to hot", "swollen gum", "deep cavity", "root canal"],
    steps: [
      {
        stepNumber: 1,
        title: "Digital X-Ray & Anesthesia",
        description: "Pinpoint canal anatomy and achieve complete tooth numbness.",
      },
      {
        stepNumber: 2,
        title: "Canal Cleaning & Disinfection",
        description: "Remove infected pulp and irrigate canals thoroughly.",
      },
      {
        stepNumber: 3,
        title: "3D Seal & Crown Advice",
        description: "Seal canals and recommend protective crown restoration if needed.",
      },
    ],
    faqs: [
      {
        question: "Can a root canal be finished in one visit?",
        answer:
          "Yes, most uncomplicated root canals are completed in a single 60-minute session.",
      },
    ],
    contraindications: [
      "Vertically fractured roots beyond repair may require extraction instead.",
    ],
    postOpSummary:
      "Avoid chewing hard foods on the treated tooth until the permanent crown is placed.",
    calculatorMeta: {
      supportsQuantity: true,
      unitLabel: "Teeth",
      maxQuantity: 3,
      materialTiers: [
        { id: "rct-only", label: "Root Canal + Composite Seal", priceMultiplier: 1 },
        { id: "rct-crown", label: "Root Canal + Zirconia Crown", priceMultiplier: 1.9 },
      ],
    },
  },
  {
    id: "srv-pediatric-care",
    slug: "pediatric-dental-care",
    name: "Pediatric Dental Care",
    category: "Pediatric",
    shortDescription:
      "Gentle, fear-free checkups, fluoride varnish, and painless pit-and-fissure sealants for children.",
    overview:
      "Builds lifelong positive dental habits in a calm, welcoming environment tailored for children and teens.",
    anesthesiaNote: "Tell-show-do gentle approach; painless topical numbing when needed.",
    durationMins: 30,
    bufferMins: 10,
    basePrice: 70,
    depositRequired: 0,
    iconName: "HeartHandshake",
    symptoms: ["child checkup", "sealants", "fluoride", "kids dentist"],
    steps: [
      {
        stepNumber: 1,
        title: "Gentle Comfort Intro",
        description: "Age-appropriate introduction to dental instruments.",
      },
      {
        stepNumber: 2,
        title: "Exam & Protective Sealants",
        description: "Cavity check, fluoride shield, or molar fissure sealants.",
      },
      {
        stepNumber: 3,
        title: "Parent Growth Briefing",
        description: "Review brushing habits and permanent tooth eruption milestones.",
      },
    ],
    faqs: [
      {
        question: "At what age should my child first visit?",
        answer: "By age 1 or within 6 months of the first baby tooth appearing.",
      },
    ],
    contraindications: ["None for routine preventive pediatric checkups."],
    postOpSummary: "Wait 30 minutes before eating or drinking after fluoride varnish.",
    calculatorMeta: {
      supportsQuantity: true,
      unitLabel: "Children / Visits",
      maxQuantity: 4,
    },
  },
  {
    id: "srv-emergency-triage",
    slug: "emergency-dental-care",
    name: "Emergency Dental Triage",
    category: "Emergency",
    shortDescription:
      "Same-day urgent relief for acute toothache, knocked-out teeth, broken crowns, or facial swelling.",
    overview:
      "Priority chair allocation for sudden dental trauma or severe pain, stabilizing the issue immediately.",
    anesthesiaNote: "Immediate pain-relief anesthesia prioritized upon arrival.",
    durationMins: 30,
    bufferMins: 10,
    basePrice: 95,
    depositRequired: 0,
    iconName: "Siren",
    symptoms: ["emergency", "broken tooth", "severe pain", "swelling", "knocked out tooth"],
    steps: [
      {
        stepNumber: 1,
        title: "Rapid Triage & X-Ray",
        description: "Immediate diagnostic imaging of the affected area.",
      },
      {
        stepNumber: 2,
        title: "Pain Stabilization",
        description: "Targeted relief, temporary crown/filling, or trauma splinting.",
      },
      {
        stepNumber: 3,
        title: "Definitive Follow-Up",
        description: "Clear plan for permanent restoration once stabilized.",
      },
    ],
    faqs: [
      {
        question: "What if a tooth is knocked out?",
        answer:
          "Keep it moist in milk or saline, avoid touching the root, and visit immediately.",
      },
    ],
    contraindications: [
      "Life-threatening airway swelling or major facial trauma requires hospital ER care first.",
    ],
    postOpSummary: "Follow prescribed pain/infection guidance and attend follow-up.",
    calculatorMeta: {
      supportsQuantity: false,
      unitLabel: "Emergency Visit",
      maxQuantity: 1,
    },
  },
];
