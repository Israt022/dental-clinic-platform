"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen, Smile, X, ChevronDown } from "lucide-react";
import { NavItem } from "./navigation/types";

interface DashboardSidebarProps {
    items: NavItem[];
    collapsed: boolean; // applies from md (768px) upward; the mobile drawer is always full width
    mobileOpen: boolean;
    onToggleCollapsed: () => void;
    onCloseMobile: () => void;
}

interface Tip {
    label: string;
    top: number;
}

export function isActivePath(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function DashboardSidebar({
    items,
    collapsed,
    mobileOpen,
    onToggleCollapsed,
    onCloseMobile,
}: DashboardSidebarProps) {
    const pathname = usePathname();
    const [tip, setTip] = useState<Tip | null>(null);

    const [expandedMenus, setExpandedMenus] = useState<string[]>(() =>
        items
            .filter(
                (item) =>
                    item.children?.some((child) =>
                        isActivePath(pathname, child.href)
                    )
            )
            .map((item) => item.href)
    );

    const toggleSubmenu = (href: string) => {
        setExpandedMenus((prev) =>
            prev.includes(href)
                ? prev.filter((item) => item !== href)
                : [...prev, href]
        );
    };

    // Tooltip is rendered on the aside (not inside the scrolling nav) so it is never clipped.
    const showTip = (label: string) => (e: React.SyntheticEvent<HTMLElement>) => {
        if (!collapsed) return;
        const aside = e.currentTarget.closest("aside");
        if (!aside) return;
        const r = e.currentTarget.getBoundingClientRect();
        setTip({ label, top: r.top - aside.getBoundingClientRect().top + r.height / 2 });
    };
    const hideTip = () => setTip(null);


    return (
        <aside
            id="dashboard-sidebar"
            aria-label="Dashboard navigation"
            className={[
                "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border-clinical bg-canvas",
                "transition-[width,translate,visibility] duration-200 ease-out motion-reduce:transition-none",
                "md:visible md:translate-x-0",
                collapsed ? "md:w-[72px]" : "md:w-64",
                mobileOpen ? "translate-x-0" : "-translate-x-full max-md:invisible",
            ].join(" ")}
        >
            {/* Brand */}
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-border-clinical px-4">
                <Link
                    href={items[0]?.href ?? "/"}
                    onClick={onCloseMobile}
                    className="flex min-h-11 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
                        <Smile className="size-5" aria-hidden />
                    </span>
                    <span className={["leading-tight", collapsed ? "md:hidden" : ""].join(" ")}>
                        <span className="block text-sm font-bold text-navy">Serene Dental</span>
                        <span className="block text-xs font-medium text-navy-muted">Care Platform</span>
                    </span>
                </Link>
                <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label="Close navigation"
                    className="flex min-h-11 min-w-11 items-center justify-center rounded-xl text-navy-muted hover:bg-ice md:hidden"
                >
                    <X className="size-5" aria-hidden />
                </button>
            </div>

            {/* Navigation */}
            <nav
                className="flex-1 overflow-y-auto overflow-x-hidden p-3 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border-clinical"
                onScroll={hideTip}
            >
                <ul className="space-y-1">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const hasChildren = !!item.children?.length;

                        const active = hasChildren
                            ? item.children!.some((child) =>
                                isActivePath(pathname, child.href)
                            )
                            : isActivePath(pathname, item.href);

                        const expanded =
                            expandedMenus.includes(item.href) || active;

                        return (
                            <li key={item.href}>
                                {hasChildren ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (collapsed) {
                                                    onToggleCollapsed();
                                                    setExpandedMenus((prev) =>
                                                        prev.includes(item.href)
                                                            ? prev
                                                            : [...prev, item.href]
                                                    );
                                                    return;
                                                }

                                                toggleSubmenu(item.href);
                                            }}
                                            aria-expanded={expanded}
                                            onMouseEnter={showTip(item.label)}
                                            onMouseLeave={hideTip}
                                            onFocus={showTip(item.label)}
                                            onBlur={hideTip}
                                            className={[
                                                "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                                                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                                                collapsed ? "md:justify-center md:px-0" : "",
                                                active
                                                    ? "bg-mint text-teal"
                                                    : "text-navy-muted hover:bg-ice hover:text-navy",
                                            ].join(" ")}
                                        >
                                            <Icon className="size-5 shrink-0" aria-hidden />

                                            <span
                                                className={[
                                                    "flex-1 truncate text-left",
                                                    collapsed ? "md:hidden" : "",
                                                ].join(" ")}
                                            >
                                                {item.label}
                                            </span>

                                            <ChevronDown
                                                className={[
                                                    "size-4 shrink-0 transition-transform",
                                                    expanded ? "rotate-180" : "",
                                                    collapsed ? "md:hidden" : "",
                                                ].join(" ")}
                                                aria-hidden
                                            />
                                        </button>

                                        {expanded && !collapsed && (
                                            <ul className="ml-4 mt-1 space-y-1 border-l border-border-clinical pl-3">
                                                {item.children!.map((child) => {
                                                    const ChildIcon = child.icon;
                                                    const childActive = isActivePath(
                                                        pathname,
                                                        child.href
                                                    );

                                                    return (
                                                        <li key={child.href}>
                                                            <Link
                                                                href={child.href}
                                                                onClick={onCloseMobile}
                                                                aria-current={
                                                                    childActive
                                                                        ? "page"
                                                                        : undefined
                                                                }
                                                                className={[
                                                                    "flex min-h-10 items-center gap-3 rounded-lg px-3 text-xs font-semibold transition-colors",
                                                                    childActive
                                                                        ? "bg-mint text-teal"
                                                                        : "text-navy-muted hover:bg-ice hover:text-navy",
                                                                ].join(" ")}
                                                            >
                                                                <ChildIcon
                                                                    className="size-4 shrink-0"
                                                                    aria-hidden
                                                                />
                                                                <span className="truncate">
                                                                    {child.label}
                                                                </span>
                                                            </Link>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={item.href}
                                        onClick={onCloseMobile}
                                        aria-current={active ? "page" : undefined}
                                        onMouseEnter={showTip(item.label)}
                                        onMouseLeave={hideTip}
                                        onFocus={showTip(item.label)}
                                        onBlur={hideTip}
                                        className={[
                                            "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                                            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                                            collapsed ? "md:justify-center md:px-0" : "",
                                            active
                                                ? "bg-mint text-teal"
                                                : "text-navy-muted hover:bg-ice hover:text-navy",
                                        ].join(" ")}
                                    >
                                        <Icon className="size-5 shrink-0" aria-hidden />
                                        <span
                                            className={[
                                                "truncate",
                                                collapsed ? "md:hidden" : "",
                                            ].join(" ")}
                                        >
                                            {item.label}
                                        </span>
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Collapse toggle (md and up) */}
            <div className="hidden shrink-0 border-t border-border-clinical p-3 md:block">
                <button
                    type="button"
                    onClick={onToggleCollapsed}
                    aria-expanded={!collapsed}
                    aria-controls="dashboard-sidebar"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    onMouseEnter={showTip(collapsed ? "Expand" : "Collapse")}
                    onMouseLeave={hideTip}
                    className={[
                        "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-navy-muted transition-colors hover:bg-ice hover:text-navy",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                        collapsed ? "justify-center px-0" : "",
                    ].join(" ")}
                >
                    {collapsed ? (
                        <PanelLeftOpen className="size-5 shrink-0" aria-hidden />
                    ) : (
                        <>
                            <PanelLeftClose className="size-5 shrink-0" aria-hidden />
                            <span>Collapse</span>
                        </>
                    )}
                </button>
            </div>

            {collapsed && tip && (
                <span
                    role="tooltip"
                    style={{ top: tip.top }}
                    className="pointer-events-none absolute left-full z-50 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs font-semibold text-white md:block"
                >
                    {tip.label}
                </span>
            )}
        </aside>
    );
}