import type { ServiceCategory } from "@/types/clinic";

export const NAV_LINKS = [
    { label: "Doctors", href: "/doctors" },
    { label: "Smile Gallery", href: "/cases" },
    { label: "Cost Calculator", href: "/calculator" },
    { label: "Blog", href: "/blog" },
    { label: "Shop", href: "/shop" },
    { label: "Contact", href: "/contact" },
] as const;

export const SPECIALTY_GROUPS: ServiceCategory[] = [
    "Preventive",
    "Cosmetic",
    "Orthodontics",
    "Implants",
    "Endodontics",
    "Pediatric",
    "Emergency",
];

export const DASHBOARD_ROUTES: Record<string, string> = {
    Patient: "/patient/dashboard",
    ClinicAdmin: "/admin/overview",
    Dentist: "/doctor/schedule",
    Receptionist: "/admin/overview",
};

export const DASHBOARD_LABELS: Record<string, string> = {
    Patient: "My Dashboard",
    ClinicAdmin: "Admin Dashboard",
    Dentist: "Doctor Dashboard",
    Receptionist: "Reception Dashboard",
};