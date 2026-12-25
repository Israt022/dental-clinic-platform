"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ImagePlus, Loader2, ShieldCheck, UploadCloud, X } from "lucide-react";
import {
  submitDoctorCase,
  updateDoctorCase,
  type DoctorBeforeAfterCase,
  type DoctorCaseServiceOption,
} from "@/services/doctorCases";

interface CaseSubmissionFormProps {
  services: DoctorCaseServiceOption[];
  editingCase?: DoctorBeforeAfterCase | null;
  onCancelEdit?: () => void;
  onSubmitted: () => Promise<void>;
}

export function CaseSubmissionForm({
  services,
  editingCase = null,
  onCancelEdit,
  onSubmitted,
}: CaseSubmissionFormProps) {
  const beforeInputRef = useRef<HTMLInputElement | null>(null);
  const afterInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatmentDuration, setTreatmentDuration] = useState("");
  const [procedureTags, setProcedureTags] = useState("");
  const [consentRefId, setConsentRefId] = useState("");
  const [consentVerified, setConsentVerified] = useState(false);

  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (editingCase) {
      setTitle(editingCase.title);
      setServiceId(editingCase.serviceId ?? "");
      setDiagnosis(editingCase.diagnosis ?? "");
      setTreatmentDuration(editingCase.treatmentDuration ?? "");
      setProcedureTags(editingCase.procedureTags.join(", "));
      setConsentRefId(editingCase.consentRefId);
      setConsentVerified(editingCase.consentVerified);
      setBeforeFile(null);
      setAfterFile(null);
      setBeforePreview(editingCase.beforeImageUrl);
      setAfterPreview(editingCase.afterImageUrl);
      setFeedback(null);
    } else {
      setTitle("");
      setServiceId("");
      setDiagnosis("");
      setTreatmentDuration("");
      setProcedureTags("");
      setConsentRefId("");
      setConsentVerified(false);
      setBeforeFile(null);
      setAfterFile(null);
      setBeforePreview(null);
      setAfterPreview(null);
    }
  }, [editingCase]);

  const handleImageSelect = (
    file: File | null,
    side: "before" | "after",
  ) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setFeedback({
        type: "error",
        text: "Only JPG, PNG, or WEBP images are allowed.",
      });
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setFeedback({
        type: "error",
        text: "Each image must be 8 MB or smaller.",
      });
      return;
    }
    setFeedback(null);
    const url = URL.createObjectURL(file);
    if (side === "before") {
      setBeforeFile(file);
      setBeforePreview(url);
    } else {
      setAfterFile(file);
      setAfterPreview(url);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFeedback({ type: "error", text: "Case title is required." });
      return;
    }
    if (!editingCase && (!beforeFile || !afterFile)) {
      setFeedback({
        type: "error",
        text: "Both Before and After 16:10 clinical images are required.",
      });
      return;
    }
    if (!consentVerified || !consentRefId.trim()) {
      setFeedback({
        type: "error",
        text: "Signed patient consent reference ID and verification checkbox are required.",
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      if (serviceId) formData.append("serviceId", serviceId);
      if (diagnosis.trim()) formData.append("diagnosis", diagnosis.trim());
      if (treatmentDuration.trim()) {
        formData.append("treatmentDuration", treatmentDuration.trim());
      }
      if (procedureTags.trim()) {
        formData.append("procedureTags", procedureTags.trim());
      }
      formData.append("consentRefId", consentRefId.trim());
      formData.append("consentVerified", String(consentVerified));
      if (beforeFile) formData.append("beforeImage", beforeFile);
      if (afterFile) formData.append("afterImage", afterFile);

      if (editingCase) {
        await updateDoctorCase(editingCase.id, formData);
        setFeedback({
          type: "success",
          text:
            editingCase.status === "Rejected"
              ? "Case updated and resubmitted to Admin CMS moderation queue."
              : "Clinical case updated.",
        });
        onCancelEdit?.();
      } else {
        await submitDoctorCase(formData);
        setTitle("");
        setServiceId("");
        setDiagnosis("");
        setTreatmentDuration("");
        setProcedureTags("");
        setConsentRefId("");
        setConsentVerified(false);
        setBeforeFile(null);
        setAfterFile(null);
        setBeforePreview(null);
        setAfterPreview(null);
        setFeedback({
          type: "success",
          text: "Case submitted to Admin CMS moderation queue.",
        });
      }
      await onSubmitted();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to submit case.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">
            {editingCase
              ? "Edit Submitted Before/After Case"
              : "Submit Standardized Before/After Case"}
          </h2>
          <p className="text-xs text-slate-500">
            {editingCase
              ? "Update case details or replace Before/After images. Existing images are preserved if not replaced."
              : "Upload paired 16:10 clinical photos with signed patient consent for Admin CMS moderation."}
          </p>
        </div>
        {editingCase && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <X className="h-3.5 w-3.5" />
            Cancel Edit
          </button>
        )}
      </div>

      {/* Paired 16:10 Image Uploaders */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Before Image (16:10) *
          </label>
          <div
            onClick={() => beforeInputRef.current?.click()}
            className="group relative flex aspect-[16/10] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-[#0D9488]"
          >
            {beforePreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={beforePreview}
                alt="Before preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center p-4 text-center">
                <ImagePlus className="mb-2 h-6 w-6 text-slate-400 group-hover:text-[#0D9488]" />
                <span className="text-xs font-semibold text-[#0F2942]">
                  Upload Before Photo
                </span>
                <span className="text-[11px] text-slate-500">JPG, PNG, WEBP (max 8MB)</span>
              </div>
            )}
            <input
              ref={beforeInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              className="hidden"
              onChange={(e) => handleImageSelect(e.target.files?.[0] ?? null, "before")}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            After Image (16:10) *
          </label>
          <div
            onClick={() => afterInputRef.current?.click()}
            className="group relative flex aspect-[16/10] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-[#0D9488]"
          >
            {afterPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={afterPreview}
                alt="After preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center p-4 text-center">
                <ImagePlus className="mb-2 h-6 w-6 text-slate-400 group-hover:text-[#0D9488]" />
                <span className="text-xs font-semibold text-[#0F2942]">
                  Upload After Photo
                </span>
                <span className="text-[11px] text-slate-500">JPG, PNG, WEBP (max 8MB)</span>
              </div>
            )}
            <input
              ref={afterInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              className="hidden"
              onChange={(e) => handleImageSelect(e.target.files?.[0] ?? null, "after")}
            />
          </div>
        </div>
      </div>

      {/* Clinical Details */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Case Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Anterior Porcelain Veneer Smile Restoration"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Linked Dental Service
          </label>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          >
            <option value="">Select a dental service (optional)</option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name} ({svc.category})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Treatment Duration
          </label>
          <input
            type="text"
            value={treatmentDuration}
            onChange={(e) => setTreatmentDuration(e.target.value)}
            placeholder="e.g. 2 Visits (14 Days)"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Procedure Tags (comma-separated)
          </label>
          <input
            type="text"
            value={procedureTags}
            onChange={(e) => setProcedureTags(e.target.value)}
            placeholder="e.g. Veneers, Smile Design, Whitening"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Clinical Diagnosis & Summary
        </label>
        <textarea
          rows={2}
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          placeholder="Brief clinical summary of initial presentation and outcome..."
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
        />
      </div>

      {/* Patient Consent Verification */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
          <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
          Patient Consent Verification *
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:items-center">
          <input
            type="text"
            value={consentRefId}
            onChange={(e) => setConsentRefId(e.target.value)}
            placeholder="Signed Consent Reference ID (e.g. CNS-2026-0412)"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
          />
          <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={consentVerified}
              onChange={(e) => setConsentVerified(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
            />
            <span>
              I confirm signed written patient consent is on file for clinical gallery publication.
            </span>
          </label>
        </div>
      </div>

      {feedback && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {feedback.type === "success" && <Check className="h-4 w-4" />}
          {feedback.text}
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="h-4 w-4" />
          )}
          {editingCase ? "Update Case" : "Submit to Admin CMS Queue"}
        </button>
      </div>
    </form>
  );
}
