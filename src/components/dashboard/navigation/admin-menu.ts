import {
    BarChart3,
    CalendarDays,
    LayoutDashboard,
    LayoutTemplate,
    Receipt,
    Users,
} from "lucide-react";

import { NavItem } from "./types";

export const adminMenu: NavItem[] = [
    { label: "Overview", href: "/admin/overview", icon: LayoutDashboard },
    { label: "Calendar", href: "/admin/calendar", icon: CalendarDays },
    { label: "Staff Management", href: "/admin/staff", icon: Users },
    { label: "Billing & CRM", href: "/admin/billing", icon: Receipt },
    { label: "Services & CMS", href: "/admin/cms", icon: LayoutTemplate },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];