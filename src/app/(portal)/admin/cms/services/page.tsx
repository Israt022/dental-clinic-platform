"use client";

import { useMemo, useState } from "react";
import { Plus, Wallet } from "lucide-react";
import ServiceFormModal from "@/components/dashboard/admin/cms/services/ServiceFormModal";
import ServicesFilters from "@/components/dashboard/admin/cms/services/ServicesFilters";
import ServicesStats from "@/components/dashboard/admin/cms/services/ServicesStats";
import ServicesTable, {
    type AdminDentalService,
} from "@/components/dashboard/admin/cms/services/ServicesTable";
import { DENTAL_SERVICES } from "@/data/services";

const INITIAL_SERVICES: AdminDentalService[] = DENTAL_SERVICES.map(
    (service) => ({
        ...service,
        isActive: true,
    }),
);

export default function AdminServicesCmsPage() {
    const [services, setServices] =
        useState<AdminDentalService[]>(INITIAL_SERVICES);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] =
        useState<AdminDentalService | null>(null);
    const [notice, setNotice] = useState("");

    const filteredServices = useMemo(() => {
        const query = search.trim().toLowerCase();

        return services.filter((service) => {
            const matchesSearch =
                !query ||
                service.name.toLowerCase().includes(query) ||
                service.slug.toLowerCase().includes(query) ||
                service.symptoms.some((s) => s.toLowerCase().includes(query));

            const matchesCategory =
                category === "All" || service.category === category;

            const matchesStatus =
                status === "All" ||
                (status === "Active" && service.isActive) ||
                (status === "Inactive" && !service.isActive);

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [services, search, category, status]);

    const stats = useMemo(
        () => ({
            total: services.length,
            active: services.filter((s) => s.isActive).length,
            depositEnabled: services.filter((s) => s.depositRequired > 0)
                .length,
            calculatorConfigured: services.filter(
                (s) =>
                    s.calculatorMeta.supportsQuantity ||
                    (s.calculatorMeta.materialTiers?.length ?? 0) > 0,
            ).length,
        }),
        [services],
    );

    const handleSaveService = (saved: AdminDentalService) => {
        setServices((prev) => {
            const exists = prev.some((item) => item.id === saved.id);
            if (exists) {
                return prev.map((item) =>
                    item.id === saved.id ? saved : item,
                );
            }
            return [saved, ...prev];
        });
        setNotice(
            editingService
                ? `Updated "${saved.name}" in mock state.`
                : `Added "${saved.name}" to mock state.`,
        );
    };

    const handleDeleteService = (id: string) => {
        const target = services.find((s) => s.id === id);
        if (!target) return;
        const confirmed = window.confirm(
            `Delete "${target.name}" from this mock list?`,
        );
        if (!confirmed) return;
        setServices((prev) => prev.filter((s) => s.id !== id));
        setNotice(`Removed "${target.name}" from mock state.`);
    };

    const handleToggleActive = (id: string) => {
        setServices((prev) =>
            prev.map((s) =>
                s.id === id ? { ...s, isActive: !s.isActive } : s,
            ),
        );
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
                            Configure treatments, chair durations, deposits, and
                            Cost Calculator variables (Static UI Demo).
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

                <ServicesTable
                    services={filteredServices}
                    onEdit={(service) => {
                        setEditingService(service);
                        setIsModalOpen(true);
                    }}
                    onDelete={handleDeleteService}
                    onToggleActive={handleToggleActive}
                />
            </section>

            {/* Keyed Modal so form initializes cleanly per selected service */}
            <ServiceFormModal
                key={editingService?.id ?? (isModalOpen ? "new" : "closed")}
                isOpen={isModalOpen}
                editingService={editingService}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveService}
            />
        </div>
    );
}
