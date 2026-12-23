"use client";

import { useCallback, useEffect, useState } from "react";
import { Building2, Plus, Pencil, Power, X } from "lucide-react";
import {
    getCmsBranches,
    createCmsBranch,
    updateCmsBranch,
    type CmsClinicBranch,
} from "@/services/cmsClinic";

import toast from "react-hot-toast";

interface BranchManagementProps {
    onBranchesChange: (branches: CmsClinicBranch[]) => void;
}

interface BranchForm {
    name: string;
    slug: string;
    address: string;
    phone: string;
    timezone: string;
}

const EMPTY_FORM: BranchForm = {
    name: "",
    slug: "",
    address: "",
    phone: "",
    timezone: "Asia/Dhaka",
};

export function BranchManagement({
    onBranchesChange,
}: BranchManagementProps) {
    const [branches, setBranches] = useState<CmsClinicBranch[]>([]);
    const [form, setForm] = useState<BranchForm>(EMPTY_FORM);
    const [editing, setEditing] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const loadBranches = useCallback(async () => {
        try {
            const result = await getCmsBranches();

            setBranches(result);
            onBranchesChange(result);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Failed to load branches.";

            setError(message);
            toast.error(message);
        }
    }, [onBranchesChange]);

    useEffect(() => {
        const initializeBranches = async () => {
            try {
                const result = await getCmsBranches();

                setBranches(result);
                onBranchesChange(result);
            } catch (err) {
                const message =
                    err instanceof Error
                        ? err.message
                        : "Failed to load branches.";

                setError(message);
                toast.error(message);
            } finally {
                setLoading(false);
            }
        };

        void initializeBranches();
    }, [onBranchesChange]);

    const openCreate = () => {
        setEditing(null);
        setForm(EMPTY_FORM);
        setShowForm(true);
        setError("");
    };

    const openEdit = (branch: CmsClinicBranch) => {
        setEditing(branch.id);
        setForm({
            name: branch.name,
            slug: branch.slug,
            address: branch.address,
            phone: branch.phone ?? "",
            timezone: branch.timezone,
        });
        setShowForm(true);
        setError("");
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            const payload = {
                ...form,
                phone: form.phone || undefined,
            };

            if (editing) {
                await updateCmsBranch(editing, payload);
                toast.success("Branch updated successfully.");
            } else {
                await createCmsBranch(payload);
                toast.success("Branch created successfully.");
            }

            setShowForm(false);
            setForm(EMPTY_FORM);

            await loadBranches();
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Unable to save branch.";

            setError(message);
            toast.error(message);
        } finally {
            setSaving(false);
        }
    };

    const toggleStatus = async (branch: CmsClinicBranch) => {
        try {
            await updateCmsBranch(branch.id, {
                isActive: !branch.isActive,
            });

            await loadBranches();

            toast.success(
                `Branch ${branch.isActive ? "deactivated" : "activated"} successfully.`,
            );
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to update status.";

            setError(message);
            toast.error(message);
        }
    };

    return (
        <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">Branch Management</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Create and manage clinic locations before dentist assignment.
                    </p>
                </div>
                <button
                    onClick={openCreate}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#173B5D]"
                >
                    <Plus size={17} /> Add Branch
                </button>
            </div>

            {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
            )}

            {showForm && (
                <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-slate-900">
                            {editing ? "Edit Branch" : "Create New Branch"}
                        </h3>
                        <button type="button" onClick={() => setShowForm(false)}>
                            <X size={19} />
                        </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {([
                            ["name", "Branch Name", "e.g. Main Branch"],
                            ["slug", "Branch Slug", "e.g. main-branch"],
                            ["phone", "Contact Number", "Branch phone number"],
                            ["timezone", "Timezone", "Asia/Dhaka"],
                        ] as const).map(([key, label, placeholder]) => (
                            <label key={key} className="space-y-1.5 text-sm font-medium text-slate-700">
                                {label}
                                <input
                                    required={key === "name" || key === "slug"}
                                    value={form[key]}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, [key]: e.target.value }))
                                    }
                                    placeholder={placeholder}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-teal-600"
                                />
                            </label>
                        ))}
                        <label className="space-y-1.5 text-sm font-medium text-slate-700 md:col-span-2">
                            Full Address
                            <textarea
                                required
                                rows={3}
                                value={form.address}
                                onChange={(e) =>
                                    setForm((prev) => ({ ...prev, address: e.target.value }))
                                }
                                placeholder="Enter complete clinic address"
                                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-teal-600"
                            />
                        </label>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border px-4 py-2 text-sm">
                            Cancel
                        </button>
                        <button disabled={saving} className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white disabled:opacity-50">
                            {saving ? "Saving..." : editing ? "Update Branch" : "Create Branch"}
                        </button>
                    </div>
                </form>
            )}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {loading ? (
                    <p className="p-8 text-center text-sm text-slate-500">Loading branches...</p>
                ) : branches.length === 0 ? (
                    <div className="p-10 text-center">
                        <Building2 className="mx-auto mb-3 text-slate-400" size={32} />
                        <p className="font-medium text-slate-800">No branches created yet</p>
                        <p className="mt-1 text-sm text-slate-500">Create your first clinic branch to continue.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-5 py-4">Branch</th>
                                    <th className="px-5 py-4">Address</th>
                                    <th className="px-5 py-4">Dentists</th>
                                    <th className="px-5 py-4">Chairs</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {branches.map((branch) => (
                                    <tr key={branch.id}>
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-slate-800">{branch.name}</p>
                                            <p className="text-xs text-slate-500">{branch.slug}</p>
                                        </td>
                                        <td className="max-w-xs px-5 py-4 text-slate-600">{branch.address}</td>
                                        <td className="px-5 py-4">{branch.dentists.length}</td>
                                        <td className="px-5 py-4">{branch.chairs.length}</td>
                                        <td className="px-5 py-4">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${branch.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                                                {branch.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => openEdit(branch)} title="Edit" className="rounded-lg border p-2 text-slate-600 hover:bg-slate-50">
                                                    <Pencil size={15} />
                                                </button>
                                                <button onClick={() => void toggleStatus(branch)} title="Toggle status" className="rounded-lg border p-2 text-slate-600 hover:bg-slate-50">
                                                    <Power size={15} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}
