import { CalendarClock, ClipboardList, Images, LayoutDashboard, Stethoscope } from "lucide-react";
import type { NavItem } from "./types";

// Routes from the project brief (P22, P24–P26).
export const dentistMenu: NavItem[] = [
    // { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Daily Schedule", href: "/doctor/schedule", icon: Stethoscope },
    { label: "Plans & Rx", href: "/doctor/plans", icon: ClipboardList },
    { label: "Availability", href: "/doctor/availability", icon: CalendarClock },
    { label: "Cases & Stats", href: "/doctor/cases", icon: Images },
];