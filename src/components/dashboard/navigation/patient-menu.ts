import { CalendarDays, FileText, LayoutDashboard, Pill, Receipt, UserRound } from "lucide-react";
import type { NavItem } from "./types";

// Routes from the project brief (P16–P21).
export const patientMenu: NavItem[] = [
    { label: "Overview", href: "/patient/dashboard", icon: LayoutDashboard },
    { label: "Appointments", href: "/patient/appointments", icon: CalendarDays },
    { label: "Records", href: "/patient/records", icon: FileText },
    { label: "Prescriptions", href: "/patient/prescriptions", icon: Pill },
    { label: "Billing", href: "/patient/billing", icon: Receipt },
    { label: "Profile", href: "/patient/profile", icon: UserRound },
];