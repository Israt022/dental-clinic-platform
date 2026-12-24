"use client";

import React, { useState } from "react";
import { Check, Edit3, FileText, Loader2, Plus, X } from "lucide-react";
import {
  createSoapNote,
  updateSoapNote,
  type ClinicalSoapNote,
  type ClinicalAppointmentEntry,
} from "@/services/doctorClinical";

interface SoapNotesPanelProps {
  patientId: string;
  notes: ClinicalSoapNote[];
  visits: ClinicalAppointmentEntry[];
  onSaved: () => Promise<void>;
}

export function SoapNotesPanel({
  patientId,
  notes,
  visits,
  onSaved,
}: SoapNotesPanelProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [appointmentId, setAppointmentId] = useState<string>("");
  const [subjective, setSubjective] = useState("");
  const [objective, setObjective] = useState("");
  const [assessment, setAssessment] = useState("");
  const [plan, setPlan] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const resetForm = () => {
    setEditingNoteId(null);
    setAppointmentId("");
    setSubjective("");
    setObjective("");
    setAssessment("");
    setPlan("");
  };

  const handleEdit = (note: ClinicalSoapNote) => {
    setEditingNoteId(note.id);
    setAppointmentId(note.appointmentId ?? "");
    setSubjective(note.subjective);
    setObjective(note.objective);
    setAssessment(note.assessment);
    setPlan(note.plan);
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjective.trim() || !objective.trim() || !assessment.trim() || !plan.trim()) {
      setFeedback({ type: "error", text: "All four SOAP fields are required." });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      if (editingNoteId) {
        await updateSoapNote(editingNoteId, {
          subjective: subjective.trim(),
          objective: objective.trim(),
          assessment: assessment.trim(),
          plan: plan.trim(),
        });
        setFeedback({ type: "success", text: "SOAP note updated." });
      } else {
        await createSoapNote(patientId, {
          appointmentId: appointmentId || undefined,
          subjective: subjective.trim(),
          objective: objective.trim(),
          assessment: assessment.trim(),
          plan: plan.trim(),
        });
        setFeedback({ type: "success", text: "SOAP note saved." });
      }
      resetForm();
      await onSaved();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save SOAP note.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">Structured SOAP Clinical Notes</h2>
          <p className="text-xs text-slate-500">
            Document Subjective, Objective, Assessment, and Procedure Performed.
          </p>
        </div>
        {editingNoteId && (
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <X className="h-3.5 w-3.5" />
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {!editingNoteId && visits.length > 0 && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Associate with Visit (Optional)
            </label>
            <select
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            >
              <option value="">Standalone Clinical Note</option>
              {visits.map((v) => (
                <option key={v.id} value={v.id}>
                  {new Date(v.appointmentDate).toLocaleDateString()} —{" "}
                  {v.appointmentServices.map((s) => s.serviceName).join(", ") || "Visit"} ({v.status})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              S — Subjective Complaint
            </label>
            <textarea
              rows={3}
              value={subjective}
              onChange={(e) => setSubjective(e.target.value)}
              placeholder="Patient reports sensitivity to cold on lower right..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              O — Objective Findings
            </label>
            <textarea
              rows={3}
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              placeholder="Vitality test positive, mesial caries on #30..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              A — Assessment / Diagnosis
            </label>
            <textarea
              rows={3}
              value={assessment}
              onChange={(e) => setAssessment(e.target.value)}
              placeholder="Reversible pulpitis secondary to deep caries..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              P — Procedure Performed / Plan
            </label>
            <textarea
              rows={3}
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              placeholder="Composite restoration placed under local anesthesia..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {feedback ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                feedback.type === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {feedback.type === "success" && <Check className="h-3.5 w-3.5" />}
              {feedback.text}
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E3A5F] disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
            {editingNoteId ? "Update SOAP Note" : "Save SOAP Note"}
          </button>
        </div>
      </form>

      {/* Previous Notes */}
      <div className="mt-6 space-y-3">
        <h3 className="text-sm font-bold text-[#0F2942]">Previous Clinical Notes</h3>
        {notes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500">
            No SOAP notes recorded for this patient yet.
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-semibold text-[#0F2942]">
                  <FileText className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>{note.dentist.name}</span>
                  <span className="font-normal text-slate-500">
                    • {new Date(note.createdAt).toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleEdit(note)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-[#0D9488] hover:text-[#0D9488]"
                >
                  <Edit3 className="h-3 w-3" />
                  Edit
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <p><span className="font-semibold text-slate-700">S:</span> {note.subjective}</p>
                <p><span className="font-semibold text-slate-700">O:</span> {note.objective}</p>
                <p><span className="font-semibold text-slate-700">A:</span> {note.assessment}</p>
                <p><span className="font-semibold text-slate-700">P:</span> {note.plan}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
