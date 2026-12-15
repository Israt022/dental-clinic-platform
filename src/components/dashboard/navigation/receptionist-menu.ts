import { CalendarDays, LayoutDashboard, Receipt } from "lucide-react";
import type { NavItem } from "./types";

// Reception shares the /admin/* console (P27–P28) with narrower permissions.
export const receptionistMenu: NavItem[] = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Calendar", href: "/admin/calendar", icon: CalendarDays },
    { label: "Billing & CRM", href: "/admin/billing", icon: Receipt },
];