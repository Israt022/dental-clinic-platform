
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Wallet } from "lucide-react";

import ServiceFormModal from "@/components/dashboard/admin/cms/services/ServiceFormModal";
import ServicesFilters from "@/components/dashboard/admin/cms/services/ServicesFilters";
import ServicesStats from "@/components/dashboard/admin/cms/services/ServicesStats";
import ServicesTable, {
    type AdminDentalService,
} from "@/components/dashboard/admin/cms/services/ServicesTable";

import {
    getCmsDentalServices,
    createCmsDentalService,
    updateCmsDentalService,
    deleteCmsDentalService,
    type CmsDentalService,
    type DentalServicePayload,
} from "@/services/cmsContent";

export default function AdminServicesCmsPage() {
    const [services, setServices] = useState<AdminDentalService[]>([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] =
        useState<AdminDentalService | null>(null);

    const [notice, setNotice] = useState("");
    const [error, setError] = useState("");

    const fetchServices = useCallback(async () => {
        try {
            setIsLoading(true);
            setError("");

            const data = await getCmsDentalServices({
                search,
                category,
                status,
            });

            setServices(data as AdminDentalService[]);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load dental services.",
            );
        } finally {
            setIsLoading(false);
        }
    }, [search, category, status]);

    useEffect(() => {
        const timeout = window.setTimeout(() => {
            void fetchServices();
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [fetchServices]);

    const stats = useMemo(
        () => ({
            total: services.length,
            active: services.filter((service) => service.isActive).length,
            depositEnabled: services.filter(
                (service) => service.depositRequired > 0,
            ).length,
            calculatorConfigured: services.filter(
                (service) =>
                    service.isCalculatorEnabled &&
                    (
                        service.calculatorMeta.supportsQuantity ||
                        (service.calculatorMeta.materialTiers?.length ?? 0) > 0 ||
                        service.calculatorMeta.supportsOrthoDuration
                    ),
            ).length,
        }),
        [services],
    );

    const handleSaveService = async (saved: AdminDentalService) => {
        try {
            setIsSaving(true);
            setError("");
            setNotice("");

            const payload: DentalServicePayload = {
                name: saved.name,
                slug: saved.slug,
                category: saved.category,
                shortDescription: saved.shortDescription,
                overview: saved.overview,
                anesthesiaNote: saved.anesthesiaNote,
                durationMins: saved.durationMins,
                bufferMins: saved.bufferMins,
                basePrice: Number(saved.basePrice),
                depositAmount: Number(saved.depositRequired),
                iconName: saved.iconName,
                isActive: saved.isActive,
                isCalculatorEnabled: saved.isCalculatorEnabled ?? true,
                symptoms: saved.symptoms,
                steps: saved.steps,
                faqs: saved.faqs,
                contraindications: saved.contraindications,
                calculatorMeta: saved.calculatorMeta,
                postOpSummary: saved.postOpSummary,
            };

            if (editingService) {
                await updateCmsDentalService(editingService.id, payload);
                setNotice(`"${saved.name}" updated successfully.`);
            } else {
                await createCmsDentalService(payload);
                setNotice(`"${saved.name}" created successfully.`);
            }

            setIsModalOpen(false);
            setEditingService(null);

            await fetchServices();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to save dental service.",
            );
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteService = async (id: string) => {
        const target = services.find((service) => service.id === id);

        if (!target) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${target.name}"?`,
        );

        if (!confirmed) return;

        try {
            setError("");
            setNotice("");

            await deleteCmsDentalService(id);

            setNotice(`"${target.name}" deleted successfully.`);
            await fetchServices();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to delete dental service.",
            );
        }
    };

    const handleToggleActive = async (id: string) => {
        const target = services.find((service) => service.id === id);

        if (!target) return;

        try {
            setError("");
            setNotice("");

            await updateCmsDentalService(id, {
                isActive: !target.isActive,
            });

            setNotice(
                `"${target.name}" ${!target.isActive ? "activated" : "deactivated"
                } successfully.`,
            );

            await fetchServices();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update service status.",
            );
        }
    };

    return (
        <div className="space-y-7">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                        <Wallet className="size-5" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            Services &amp; Pricing Manager
                        </h1>

                        <p className="mt-0.5 text-sm text-navy-muted">
                            Configure treatments, chair durations, deposits,
                            and Cost Calculator variables.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setEditingService(null);
                        setIsModalOpen(true);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-hover"
                >
                    <Plus className="size-4" />
                    Add Service
                </button>
            </div>

            {/* Success Notice */}
            {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <p>{notice}</p>

                    <button
                        type="button"
                        onClick={() => setNotice("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Error Notice */}
            {error && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={() => setError("")}
                        className="font-semibold"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Stats */}
            <ServicesStats
                total={stats.total}
                active={stats.active}
                depositEnabled={stats.depositEnabled}
                calculatorConfigured={stats.calculatorConfigured}
            />

            {/* Filters & Table */}
            <section className="space-y-4">
                <ServicesFilters
                    search={search}
                    onSearchChange={setSearch}
                    category={category}
                    onCategoryChange={setCategory}
                    status={status}
                    onStatusChange={setStatus}
                />

                {isLoading ? (
                    <div className="rounded-2xl border border-border bg-white px-6 py-16 text-center">
                        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-teal border-t-transparent" />
                        <p className="mt-3 text-sm text-navy-muted">
                            Loading dental services...
                        </p>
                    </div>
                ) : (
                    <ServicesTable
                        services={services}
                        onEdit={(service) => {
                            setEditingService(service);
                            setIsModalOpen(true);
                        }}
                        onDelete={handleDeleteService}
                        onToggleActive={handleToggleActive}
                    />
                )}
            </section>

            {/* Service Form Modal */}
            <ServiceFormModal
                key={editingService?.id ?? (isModalOpen ? "new" : "closed")}
                isOpen={isModalOpen}
                editingService={editingService}
                onClose={() => {
                    if (!isSaving) {
                        setIsModalOpen(false);
                        setEditingService(null);
                    }
                }}
                onSave={handleSaveService}
            />
        </div>
    );
}
