import type { OralCareProduct } from "@/types/clinic";

export const ORAL_CARE_PRODUCTS: OralCareProduct[] = [
  {
    id: "prod-1",
    name: "Sonic Clinical Toothbrush Kit (Demo)",
    category: "Electric Brushes",
    price: 75,
    shortDescription:
      "Gentle 2-minute quadrant timer with pressure sensor to protect enamel and gum margins.",
    usageNote: "Informational clinic add-on — available at reception desk.",
    imagePlaceholderLabel: "Product Placeholder — Sonic Brush Kit",
    isDemo: true,
  },
  {
    id: "prod-2",
    name: "Desensitizing Mineral Paste (Demo)",
    category: "Toothpaste",
    price: 18,
    shortDescription:
      "Fluoride + nano-hydroxyapatite formula recommended after scaling or whitening.",
    usageNote: "Informational clinic add-on — consult your dentist for daily use.",
    imagePlaceholderLabel: "Product Placeholder — Mineral Paste",
    isDemo: true,
  },
  {
    id: "prod-3",
    name: "Take-Home Touch-Up Whitening Gel (Demo)",
    category: "Whitening Kits",
    price: 65,
    shortDescription:
      "Low-sensitivity maintenance syringes for custom-fitted clinical whitening trays.",
    usageNote: "Informational clinic add-on — requires prior dental exam.",
    imagePlaceholderLabel: "Product Placeholder — Whitening Kit",
    isDemo: true,
  },
  {
    id: "prod-4",
    name: "Orthodontic Aligner Care & Retainer Case (Demo)",
    category: "Accessories",
    price: 24,
    shortDescription:
      "Ventilated antimicrobial tray case with chewies and non-abrasive cleaning tablets.",
    usageNote: "Informational clinic add-on — ideal for clear aligner patients.",
    imagePlaceholderLabel: "Product Placeholder — Aligner Care Kit",
    isDemo: true,
  },
];
