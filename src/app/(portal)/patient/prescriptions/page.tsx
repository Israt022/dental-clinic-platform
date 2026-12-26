"use client";

import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AlertCircle, ClipboardCheck, Pill, RefreshCw } from "lucide-react";
import { PageHeading, Panel } from "@/components/dashboard/patient/PatientUI";
import {
  downloadPatientPrescriptionPdf,
  getPatientPostOpCare,
  getPatientPrescriptions,
  togglePatientPostOpChecklistItem,
  type PatientPostOpInstruction,
  type PatientPrescription,
} from "@/services/patientPrescriptions";
import { PrescriptionCard } from "@/components/dashboard/patient/prescriptions/PrescriptionCard";
import { PrescriptionDetailsModal } from "@/components/dashboard/patient/prescriptions/PrescriptionDetailsModal";
import { PostOpInstructionCard } from "@/components/dashboard/patient/prescriptions/PostOpInstructionCard";

export default function PatientPrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<PatientPrescription[]>([]);
  const [postOpList, setPostOpList] = useState<PatientPostOpInstruction[]>([]);
  const [rxLoading, setRxLoading] = useState(true);
  const [postOpLoading, setPostOpLoading] = useState(true);
  const [rxError, setRxError] = useState<string | null>(null);
  const [postOpError, setPostOpError] = useState<string | null>(null);

  const [selectedRx, setSelectedRx] = useState<PatientPrescription | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const loadPrescriptions = useCallback(async () => {
    setRxLoading(true);
    setRxError(null);
    try {
      const rxData = await getPatientPrescriptions();
      setPrescriptions(rxData);
    } catch (err) {
      setRxError(
        err instanceof Error ? err.message : "Failed to load prescriptions.",
      );
    } finally {
      setRxLoading(false);
    }
  }, []);

  const loadPostOpCare = useCallback(async () => {
    setPostOpLoading(true);
    setPostOpError(null);
    try {
      const postOpData = await getPatientPostOpCare();
      setPostOpList(postOpData);
    } catch (err) {
      setPostOpError(
        err instanceof Error
          ? err.message
          : "Failed to load post-op care instructions.",
      );
    } finally {
      setPostOpLoading(false);
    }
  }, []);

  const loadAll = useCallback(async () => {
    await Promise.all([loadPrescriptions(), loadPostOpCare()]);
  }, [loadPrescriptions, loadPostOpCare]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleDownloadPdf = async (id: string) => {
    setDownloadingId(id);
    try {
      await downloadPatientPrescriptionPdf(id);
      toast.success("Prescription PDF downloaded.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to download PDF.",
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const handleToggleTask = async (
    instructionId: string,
    stepIndex: number,
    completed: boolean,
  ) => {
    const key = `${instructionId}:${stepIndex}`;
    setUpdatingKey(key);
    try {
      const updated = await togglePatientPostOpChecklistItem(
        instructionId,
        stepIndex,
        completed,
      );
      setPostOpList((prev) =>
        prev.map((item) =>
          item.id === instructionId
            ? {
                ...item,
                completedSteps: updated.completedSteps,
                completedCount: updated.completedCount,
                totalTasks: updated.totalTasks,
                progressPercent: updated.progressPercent,
                tasks: item.tasks.map((t) =>
                  t.index === stepIndex ? { ...t, completed } : t,
                ),
              }
            : item,
        ),
      );
      toast.success(
        completed ? "Checklist task completed." : "Checklist task unmarked.",
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update checklist.",
      );
    } finally {
      setUpdatingKey(null);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageHeading
          title="Prescriptions & Post-Op Care"
          description="Download verified digital prescriptions and track your post-treatment care checklists."
        />
        <button
          type="button"
          onClick={() => void loadAll()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {/* S1: Prescriptions List */}
      <Panel className="p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Pill className="h-5 w-5 text-[#0D9488]" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            Digital Prescriptions ({prescriptions.length})
          </h2>
        </div>

        {rxLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : rxError ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{rxError}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadPrescriptions()}
              className="rounded-lg border border-rose-200 bg-white px-3 py-1 font-semibold text-rose-700 hover:bg-rose-100"
            >
              Retry
            </button>
          </div>
        ) : prescriptions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <Pill className="mx-auto mb-2 h-7 w-7 text-slate-400" />
            <p className="text-sm font-medium text-[#0F2942]">
              No prescriptions issued yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Prescriptions issued by your dentist will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {prescriptions.map((rx) => (
              <PrescriptionCard
                key={rx.id}
                prescription={rx}
                downloadingId={downloadingId}
                onViewDetails={setSelectedRx}
                onDownloadPdf={(id) => void handleDownloadPdf(id)}
              />
            ))}
          </div>
        )}
      </Panel>

      {/* S2: Interactive Post-Op Care Instructions */}
      <Panel className="p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-[#0D9488]" />
          <h2 className="text-lg font-bold text-[#0F2942]">
            Post-Op Care Checklists ({postOpList.length})
          </h2>
        </div>

        {postOpLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : postOpError ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{postOpError}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadPostOpCare()}
              className="rounded-lg border border-rose-200 bg-white px-3 py-1 font-semibold text-rose-700 hover:bg-rose-100"
            >
              Retry
            </button>
          </div>
        ) : postOpList.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <ClipboardCheck className="mx-auto mb-2 h-7 w-7 text-slate-400" />
            <p className="text-sm font-medium text-[#0F2942]">
              No post-op care instructions yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Procedure-specific recovery checklists from your dentist will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {postOpList.map((inst) => (
              <PostOpInstructionCard
                key={inst.id}
                instruction={inst}
                updatingKey={updatingKey}
                onToggleTask={(id, idx, comp) =>
                  void handleToggleTask(id, idx, comp)
                }
              />
            ))}
          </div>
        )}
      </Panel>

      {selectedRx && (
        <PrescriptionDetailsModal
          prescription={selectedRx}
          downloading={downloadingId === selectedRx.id}
          onDownloadPdf={(id) => void handleDownloadPdf(id)}
          onClose={() => setSelectedRx(null)}
        />
      )}
    </div>
  );
}
