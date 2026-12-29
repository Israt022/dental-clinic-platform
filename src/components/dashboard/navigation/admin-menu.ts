import {
    BarChart3,
    CalendarDays,
    ClipboardCheck,
    FileText,
    LayoutDashboard,
    LayoutTemplate,
    MessageSquare,
    Receipt,
    ShoppingBag,
    Sparkles,
    Stethoscope,
    Users,
    Wallet,
} from "lucide-react";

import { NavItem } from "./types";

export const adminMenu: NavItem[] = [
    {
        label: "Overview",
        href: "/admin/overview",
        icon: LayoutDashboard,
    },
    {
        label: "Calendar",
        href: "/admin/calendar",
        icon: CalendarDays,
    },
    {
        label: "Staff Management",
        href: "/admin/staff",
        icon: Users,
    },
    {
        label: "Billing & CRM",
        href: "/admin/billing",
        icon: Receipt,
    },
    {
        label: "Services & CMS",
        href: "/admin/cms",
        icon: LayoutTemplate,
        children: [
            {
                label: "Services & Pricing",
                href: "/admin/cms/services",
                icon: Wallet,
            },
            {
                label: "Doctor Management",
                href: "/admin/cms/doctors",
                icon: Stethoscope,
            },
            {
                label: "Case Moderation",
                href: "/admin/cms/cases",
                icon: ClipboardCheck,
            },
            {
                label: "Blog & Website Content",
                href: "/admin/cms/content",
                icon: FileText,
            },
            {
                label: "Patient Reviews",
                href: "/admin/cms/reviews",
                icon: MessageSquare,
            },
            {
                label: "Shop Products",
                href: "/admin/cms/products",
                icon: ShoppingBag,
            },
            {
                label: "Care Journey & Hygiene",
                href: "/admin/cms/care-journey",
                icon: Sparkles,
            },
        ],
    },
    {
        label: "Analytics",
        href: "/admin/analytics",
        icon: BarChart3,
    },
];