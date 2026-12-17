
"use client";

import { useEffect, useState } from "react";
import {
    Clock,
    Edit3,
    ShieldCheck,
    ShieldX,
    Stethoscope,
    Trash2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import type { DentalService } from "@/types/clinic";

export interface AdminDentalService extends DentalService {
    isActive: boolean;
    isCalculatorEnabled?: boolean;
}

interface ServicesTableProps {
    services: AdminDentalService[];
    onEdit: (service: AdminDentalService) => void;
    onDelete: (id: string) => void;
    onToggleActive: (id: string) => void;
}

const ITEMS_PER_PAGE = 10;

export default function ServicesTable({
    services,
    onEdit,
    onDelete,
    onToggleActive,
}: ServicesTableProps) {
    const [currentPage, setCurrentPage] = useState<number>(1);

    const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);

    useEffect(() => {
        setCurrentPage(1);
    }, [services]);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedServices = services.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE,
    );

    const startItem = services.length === 0 ? 0 : startIndex + 1;
    const endItem = Math.min(startIndex + ITEMS_PER_PAGE, services.length);

    if (services.length === 0) {
        return (
            <div className="rounded-2xl border border-border-clinical bg-white px-6 py-14 text-center">
                <Stethoscope className="mx-auto size-10 text-navy-muted" />

                <h3 className="mt-4 font-semibold text-navy">
                    No dental services found
                </h3>

                <p className="mt-1 text-sm text-navy-muted">
                    Try adjusting your search or filter, or add a new service.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[920px] text-left">
                    <thead className="bg-ice/70">
                        <tr className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                            <th className="px-6 py-4">Service &amp; Slug</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Chair Duration</th>
                            <th className="px-6 py-4">Pricing &amp; Deposit</th>
                            <th className="px-6 py-4">Calculator Variables</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-border-clinical">
                        {paginatedServices.map((service) => {
                            const tiersCount =
                                service.calculatorMeta.materialTiers?.length ?? 0;

                            return (
                                <tr
                                    key={service.id}
                                    className="transition-colors hover:bg-ice/30"
                                >
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-navy">
                                            {service.name}
                                        </p>

                                        <p className="mt-0.5 text-xs text-navy-muted">
                                            /{service.slug}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                                            {service.category}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-navy-muted tabular-nums">
                                        <p className="flex items-center gap-1.5 font-medium text-navy">
                                            <Clock className="size-3.5 text-teal" />
                                            {service.durationMins} min
                                        </p>

                                        <p className="text-xs text-navy-muted">
                                            +{service.bufferMins} min sanitization
                                        </p>
                                    </td>

                                    <td className="px-6 py-4 text-sm tabular-nums">
                                        <p className="font-bold text-navy">
                                            ${service.basePrice}
                                        </p>

                                        <p className="text-xs text-navy-muted">
                                            {service.depositRequired > 0
                                                ? `Deposit: $${service.depositRequired}`
                                                : "No deposit"}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4 text-xs text-navy-muted">
                                        <p className="font-medium text-navy">
                                            Unit: {service.calculatorMeta.unitLabel}
                                            {service.calculatorMeta.supportsQuantity
                                                ? ` (Max ${service.calculatorMeta.maxQuantity})`
                                                : ""}
                                        </p>

                                        <p className="mt-0.5">
                                            {service.isCalculatorEnabled === false
                                                ? "Calculator disabled"
                                                : tiersCount > 0
                                                    ? `${tiersCount} material tier${tiersCount > 1 ? "s" : ""}`
                                                    : "Standard pricing"}

                                            {service.isCalculatorEnabled !== false &&
                                                service.calculatorMeta.supportsOrthoDuration
                                                ? " • Ortho duration"
                                                : ""}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <button
                                            type="button"
                                            onClick={() => onToggleActive(service.id)}
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${service.isActive
                                                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                                                }`}
                                        >
                                            {service.isActive ? (
                                                <ShieldCheck className="size-3.5" />
                                            ) : (
                                                <ShieldX className="size-3.5" />
                                            )}

                                            {service.isActive ? "Active" : "Inactive"}
                                        </button>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => onEdit(service)}
                                                aria-label={`Edit ${service.name}`}
                                                className="inline-flex items-center gap-1 rounded-lg border border-border-clinical bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-teal hover:text-teal"
                                            >
                                                <Edit3 className="size-3.5" />
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => onDelete(service.id)}
                                                aria-label={`Delete ${service.name}`}
                                                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                                            >
                                                <Trash2 className="size-3.5" />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Footer & Pagination */}
            <div className="flex flex-col gap-3 border-t border-border-clinical px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-navy-muted">
                    Showing{" "}
                    <span className="font-semibold text-navy">
                        {startItem}-{endItem}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-navy">
                        {services.length}
                    </span>{" "}
                    dental services
                </p>

                {totalPages > 1 && (
                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                setCurrentPage((prev) => Math.max(1, prev - 1))
                            }
                            disabled={currentPage === 1}
                            className="inline-flex size-9 items-center justify-center rounded-lg border border-border-clinical text-navy transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft className="size-4" />
                        </button>

                        <span className="px-2 text-sm font-medium tabular-nums text-navy">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                setCurrentPage((prev) =>
                                    Math.min(totalPages, prev + 1),
                                )
                            }
                            disabled={currentPage === totalPages}
                            className="inline-flex size-9 items-center justify-center rounded-lg border border-border-clinical text-navy transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Next page"
                        >
                            <ChevronRight className="size-4" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
