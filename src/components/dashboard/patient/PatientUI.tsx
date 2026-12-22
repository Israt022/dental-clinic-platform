
import type { ReactNode, ElementType } from "react";

type IconType = ElementType<{ size?: number; className?: string }>;

interface PageHeadingProps {
    title: string;
    description?: string;
}

export function PageHeading({
    title,
    description,
}: PageHeadingProps) {
    return (
        <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#0F2942]">
                {title}
            </h1>

            {description && (
                <p className="mt-2 text-sm text-slate-500">
                    {description}
                </p>
            )}
        </div>
    );
}

interface PanelProps {
    title?: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}

export function Panel({
    title,
    description,
    action,
    children,
    className = "",
}: PanelProps) {
    return (
        <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
            {(title || description || action) && (
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                    <div>
                        {title && (
                            <h2 className="font-semibold text-[#0F2942]">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="mt-1 text-sm text-slate-500">
                                {description}
                            </p>
                        )}
                    </div>

                    {action}
                </div>
            )}

            {children}
        </section>
    );
}

interface StatCardProps {
    label?: string;
    title?: string;
    value: string;
    detail?: string;
    icon: IconType;
}

interface StatCardProps {
    label?: string;
    title?: string;
    value: string;
    detail?: string;
    icon: IconType;
}

export function StatCard({
    label,
    title,
    value,
    detail,
    icon: Icon,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {label ?? title ?? "Statistics"}
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#0F2942]">
                        {value}
                    </p>

                    {detail && (
                        <p className="mt-1 text-xs text-slate-500">
                            {detail}
                        </p>
                    )}
                </div>

                <div className="shrink-0 rounded-xl bg-[#E8F5F3] p-2.5 text-[#0F766E]">
                    <Icon size={20} />
                </div>
            </div>
        </div>
    );
}
interface StatusBadgeProps {
    status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {status}
        </span>
    );
}

interface OutlineButtonProps {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
}

export function OutlineButton({
    children,
    onClick,
    type = "button",
}: OutlineButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-[#0F2942] transition hover:bg-slate-50"
        >
            {children}
        </button>
    );
}
