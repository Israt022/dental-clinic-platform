import type { BlogArticle } from "@/types/clinic";

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    slug: "how-3d-cbct-improves-implant-safety",
    title: "How 3D CBCT Scanning Improves Dental Implant Precision",
    category: "Implants & Diagnostics",
    excerpt:
      "Learn why three-dimensional cone-beam imaging replaces guesswork with millimeter-accurate surgical planning.",
    content: [
      "Traditional 2D dental X-rays flatten bone structures into a single plane. By contrast, 3D CBCT imaging captures bone thickness, sinus proximity, and nerve pathways in full volumetric detail.",
      "Before any implant procedure begins, your specialist maps the exact angle and depth digitally—shortening chair time and supporting smoother recovery.",
    ],
    authorDoctorSlug: "dr-ariful-hassan",
    authorName: "Dr. Ariful Hassan",
    readTimeMins: 4,
    publishedLabel: "Demo Article • Nov 2026",
    imagePlaceholderLabel: "16:9 Clinical Article Placeholder — 3D CBCT Diagnostics",
    isDemo: true,
  },
  {
    id: "art-2",
    slug: "clear-aligners-vs-ceramic-braces",
    title: "Clear Aligners vs. Ceramic Braces: Choosing Your Orthodontic Path",
    category: "Orthodontics",
    excerpt:
      "A practical comparison of wearability, hygiene routines, and treatment timelines for adults and teens.",
    content: [
      "Both removable clear aligners and low-profile ceramic braces deliver predictable tooth movement when guided by digital bite planning.",
      "Clear aligners excel for easy brushing and meals, while ceramic brackets can be ideal for complex vertical movements without relying on daily tray wear compliance.",
    ],
    authorDoctorSlug: "dr-nadia-rahman",
    authorName: "Dr. Nadia Rahman",
    readTimeMins: 5,
    publishedLabel: "Demo Article • Nov 2026",
    imagePlaceholderLabel: "16:9 Clinical Article Placeholder — Orthodontic Comparison",
    isDemo: true,
  },
  {
    id: "art-3",
    slug: "post-root-canal-care-checklist",
    title: "24-Hour Care Checklist After a Single-Visit Root Canal",
    category: "Endodontics",
    excerpt:
      "Simple steps to protect your treated tooth while numbness wears off and until your permanent crown is placed.",
    content: [
      "Wait until local anesthesia wears off completely before eating to avoid accidental cheek or lip biting.",
      "Chew on the opposite side for the first few days and schedule your definitive crown restoration promptly to prevent hairline fractures.",
    ],
    authorDoctorSlug: "dr-tariq-mahmud",
    authorName: "Dr. Tariq Mahmud",
    readTimeMins: 3,
    publishedLabel: "Demo Article • Dec 2026",
    imagePlaceholderLabel: "16:9 Clinical Article Placeholder — Post-Op Care",
    isDemo: true,
  },
];
