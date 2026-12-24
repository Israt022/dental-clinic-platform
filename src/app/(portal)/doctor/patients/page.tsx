"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Users, ChevronLeft, ChevronRight, Eye, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const PAGE_SIZE = 10;

type Patient = {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    lastVisit: string | null;
    latestAppointmentStatus: string;
};

type Pagination = {
    page: number;
    totalPages: number;
    totalPatients: number;
};

export default function DoctorPatientsPage() {
    const router = useRouter();

    const [patients, setPatients] = useState<Patient[]>([]);
    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        totalPages: 1,
        totalPatients: 0,
    });
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchPatients = useCallback(async () => {
        try {
            setLoading(true);

            const {
                data: { session },
            } = await supabase.auth.getSession();

            const token =
                session?.access_token ||
                localStorage.getItem("phoneOtpAccessToken");

            if (!token) {
                toast.error("Please login again.");
                return;
            }

            const params = new URLSearchParams({
                page: String(page),
                limit: String(PAGE_SIZE),
                search: search.trim(),
            });

            const response = await fetch(
                `${API_URL}/doctor/clinical/patients?${params.toString()}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to load patients.");
            }

            setPatients(result.patients ?? []);
            setPagination(
                result.pagination ?? {
                    page,
                    totalPages: 1,
                    totalPatients: 0,
                }
            );
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchPatients();
        }, 300);

        return () => clearTimeout(timer);
    }, [fetchPatients]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Patients</h1>
                <p className="mt-1 text-sm text-slate-500">
                    View all registered clinic patients.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-semibold text-slate-900">All Patients</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            {pagination.totalPatients} patients found
                        </p>
                    </div>

                    <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search patients..."
                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex min-h-60 items-center justify-center">
                        <Loader2 className="h-7 w-7 animate-spin text-teal-600" />
                    </div>
                ) : patients.length === 0 ? (
                    <div className="flex min-h-60 flex-col items-center justify-center text-center">
                        <Users className="mb-3 h-10 w-10 text-slate-300" />
                        <p className="font-medium text-slate-700">No patients found</p>
                        <p className="mt-1 text-sm text-slate-500">
                            Patients who have booked an appointment will appear here.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[700px] text-left text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                                        <th className="px-4 py-3 font-semibold">Patient</th>
                                        <th className="px-4 py-3 font-semibold">Phone</th>
                                        <th className="px-4 py-3 font-semibold">Last Visit</th>
                                        <th className="px-4 py-3 font-semibold">Latest Status</th>
                                        <th className="px-4 py-3 text-right font-semibold">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {patients.map((patient) => (
                                        <tr key={patient.id} className="hover:bg-slate-50">
                                            <td className="px-4 py-4">
                                                <p className="font-medium text-slate-900">
                                                    {patient.name}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {patient.email || "No email"}
                                                </p>
                                            </td>

                                            <td className="px-4 py-4 text-slate-600">
                                                {patient.phone || "—"}
                                            </td>

                                            <td className="px-4 py-4 text-slate-600">
                                                {patient.lastVisit
                                                    ? new Date(patient.lastVisit).toLocaleDateString()
                                                    : "—"}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                                                    {patient.latestAppointmentStatus}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-right">
                                                <button
                                                    onClick={() =>
                                                        router.push(`/doctor/patients/${patient.id}`)
                                                    }
                                                    className="inline-flex items-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                    View Chart
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-slate-500">
                                Page {pagination.page} of {pagination.totalPages}
                                {" · "}
                                {pagination.totalPatients} patients
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    disabled={page <= 1 || loading}
                                    onClick={() => setPage((current) => current - 1)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                    Previous
                                </button>

                                <button
                                    disabled={page >= pagination.totalPages || loading}
                                    onClick={() => setPage((current) => current + 1)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
