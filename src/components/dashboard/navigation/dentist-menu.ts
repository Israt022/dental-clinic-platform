import {
    CalendarClock,
    ClipboardList,
    FileSpreadsheet,
    Images,
    Stethoscope,
} from "lucide-react";
import type { NavItem } from "./types";

// Routes from the project brief (P22–P26).
export const dentistMenu: NavItem[] = [
    { label: "Daily Schedule", href: "/doctor/schedule", icon: Stethoscope },
    {
        label: "Patient Chart (EDR)",
        href: "/doctor/patients/demo-patient",
        icon: FileSpreadsheet,
    },
    { label: "Plans & Rx", href: "/doctor/plans", icon: ClipboardList },
    { label: "Availability", href: "/doctor/availability", icon: CalendarClock },
    { label: "Cases & Stats", href: "/doctor/cases", icon: Images },
];