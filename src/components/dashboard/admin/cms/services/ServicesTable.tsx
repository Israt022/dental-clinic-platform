import { Clock, Edit3, ShieldCheck, ShieldX, Stethoscope, Trash2 } from "lucide-react";
import type { DentalService } from "@/types/clinic";

export interface AdminDentalService extends DentalService {
    isActive: boolean;
}

interface ServicesTableProps {
    services: AdminDentalService[];
    onEdit: (service: AdminDentalService) => void;
    onDelete: (id: string) => void;
    onToggleActive: (id: string) => void;
}

export default function ServicesTable({
    services,
    onEdit,
    onDelete,
    onToggleActive,
}: ServicesTableProps) {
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
                        {services.map((service) => {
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
                                            {tiersCount > 0
                                                ? `${tiersCount} material tier${tiersCount > 1 ? "s" : ""}`
                                                : "Standard pricing"}
                                            {service.calculatorMeta.supportsOrthoDuration
                                                ? " • Ortho duration"
                                                : ""}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4">
                                        <button
                                            type="button"
                                            onClick={() => onToggleActive(service.id)}
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                                                service.isActive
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

            <div className="border-t border-border-clinical px-6 py-3">
                <p className="text-xs text-navy-muted">
                    Showing {services.length} dental service
                    {services.length !== 1 ? "s" : ""} (Mock Data)
                </p>
            </div>
        </div>
    );
}
