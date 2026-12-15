import { BarChart3, CalendarDays, LayoutDashboard, LayoutTemplate, Receipt } from "lucide-react";
import { NavItem } from "./types";

// Routes from the project brief (P27–P30). "Overview" is the shared /dashboard preview page.
export const adminMenu: NavItem[] = [
    { label: "Overview", href: "/admin/overview", icon: LayoutDashboard },
    { label: "Calendar", href: "/admin/calendar", icon: CalendarDays },
    { label: "Billing & CRM", href: "/admin/billing", icon: Receipt },
    { label: "Services & CMS", href: "/admin/cms", icon: LayoutTemplate },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];