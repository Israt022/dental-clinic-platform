"use client";

import React, { useMemo, useState } from "react";
import { Check, History, Info, Loader2, Save } from "lucide-react";
import {
  saveOdontogramTooth,
  type OdontogramTooth,
  type ToothConditionStatus,
  type ToothHistoryEntry,
  type ToothSurface,
} from "@/services/doctorClinical";

interface OdontogramChartProps {
  patientId: string;
  teeth: OdontogramTooth[];
  toothHistory: ToothHistoryEntry[];
  onSaved: () => Promise<void>;
}

const UPPER_RIGHT = [1, 2, 3, 4, 5, 6, 7, 8];
const UPPER_LEFT = [9, 10, 11, 12, 13, 14, 15, 16];
const LOWER_LEFT = [17, 18, 19, 20, 21, 22, 23, 24];
const LOWER_RIGHT = [25, 26, 27, 28, 29, 30, 31, 32];

const UNIVERSAL_TO_FDI: Record<number, string> = {
  1: "18", 2: "17", 3: "16", 4: "15", 5: "14", 6: "13", 7: "12", 8: "11",
  9: "21", 10: "22", 11: "23", 12: "24", 13: "25", 14: "26", 15: "27", 16: "28",
  17: "38", 18: "37", 19: "36", 20: "35", 21: "34", 22: "33", 23: "32", 24: "31",
  25: "41", 26: "42", 27: "43", 28: "44", 29: "45", 30: "46", 31: "47", 32: "48",
};

const SURFACES: ToothSurface[] = ["Mesial", "Distal", "Occlusal", "Buccal", "Lingual"];

const CONDITIONS: {
  value: ToothConditionStatus;
  label: string;
  badgeClass: string;
  dotClass: string;
}[] = [
  { value: "Healthy", label: "Healthy", badgeClass: "bg-slate-50 text-slate-700 border-slate-200", dotClass: "bg-slate-300" },
  { value: "Caries", label: "Caries", badgeClass: "bg-rose-50 text-rose-700 border-rose-200", dotClass: "bg-rose-500" },
  { value: "Filling", label: "Filling", badgeClass: "bg-sky-50 text-sky-700 border-sky-200", dotClass: "bg-sky-500" },
  { value: "Crown", label: "Crown", badgeClass: "bg-amber-50 text-amber-800 border-amber-200", dotClass: "bg-amber-500" },
  { value: "RootCanal", label: "Root Canal", badgeClass: "bg-purple-50 text-purple-700 border-purple-200", dotClass: "bg-purple-500" },
  { value: "Missing", label: "Missing", badgeClass: "bg-slate-100 text-slate-500 border-slate-300", dotClass: "bg-slate-400" },
  { value: "Implant", label: "Implant", badgeClass: "bg-teal-50 text-teal-800 border-teal-200", dotClass: "bg-teal-600" },
  { value: "AttentionNeeded", label: "Attention", badgeClass: "bg-orange-50 text-orange-700 border-orange-200", dotClass: "bg-orange-500" },
];

function getConditionMeta(condition: ToothConditionStatus) {
  return CONDITIONS.find((c) => c.value === condition) ?? CONDITIONS[0];
}

export function OdontogramChart({
  patientId,
  teeth,
  toothHistory,
  onSaved,
}: OdontogramChartProps) {
  const [notation, setNotation] = useState<"Universal" | "FDI">("Universal");
  const [selectedTooth, setSelectedTooth] = useState<number>(1);
  const [selectedSurface, setSelectedSurface] = useState<ToothSurface | null>("Occlusal");
  const [condition, setCondition] = useState<ToothConditionStatus>("Healthy");
  const [materialUsed, setMaterialUsed] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const toothMap = useMemo(() => {
    const map = new Map<number, OdontogramTooth>();
    for (const t of teeth) {
      map.set(t.toothNumber, t);
    }
    return map;
  }, [teeth]);

  const handleSelectTooth = (toothNumber: number) => {
    setSelectedTooth(toothNumber);
    setFeedback(null);
    const existing = toothMap.get(toothNumber);
    if (existing) {
      setCondition(existing.condition);
      setSelectedSurface(existing.surface ?? "Occlusal");
      setMaterialUsed(existing.materialUsed ?? "");
      setNotes(existing.notes ?? "");
    } else {
      setCondition("Healthy");
      setSelectedSurface("Occlusal");
      setMaterialUsed("");
      setNotes("");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await saveOdontogramTooth(patientId, {
        toothNumber: selectedTooth,
        condition,
        surface: condition === "Missing" || condition === "Healthy" ? null : selectedSurface,
        notes: notes.trim() || undefined,
        materialUsed: materialUsed.trim() || undefined,
      });
      await onSaved();
      setFeedback({
        type: "success",
        text: `Tooth #${notation === "Universal" ? selectedTooth : UNIVERSAL_TO_FDI[selectedTooth]} updated.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save tooth condition.",
      });
    } finally {
      setSaving(false);
    }
  };

  const renderToothButton = (toothNumber: number) => {
    const record = toothMap.get(toothNumber);
    const currentCondition = record?.condition ?? "Healthy";
    const meta = getConditionMeta(currentCondition);
    const isSelected = selectedTooth === toothNumber;
    const label = notation === "Universal" ? String(toothNumber) : UNIVERSAL_TO_FDI[toothNumber];

    return (
      <button
        key={toothNumber}
        type="button"
        onClick={() => handleSelectTooth(toothNumber)}
        className={`flex flex-col items-center justify-center rounded-xl border p-2 text-xs font-semibold transition-all ${
          isSelected
            ? "border-[#0D9488] bg-[#F0FDFA] ring-2 ring-[#0D9488]/25 text-[#0F2942]"
            : `${meta.badgeClass} hover:border-[#0D9488]/60`
        }`}
        title={`Tooth ${label} (${currentCondition})`}
      >
        <span className={`mb-1.5 h-2.5 w-2.5 rounded-full ${meta.dotClass}`} />
        <span className="tabular-nums">{label}</span>
        {record?.surface && currentCondition !== "Healthy" && (
          <span className="mt-0.5 text-[10px] font-normal opacity-75">
            {record.surface.slice(0, 1)}
          </span>
        )}
      </button>
    );
  };

  const selectedLabel =
    notation === "Universal"
      ? `Universal #${selectedTooth} (FDI ${UNIVERSAL_TO_FDI[selectedTooth]})`
      : `FDI #${UNIVERSAL_TO_FDI[selectedTooth]} (Universal ${selectedTooth})`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F2942]">Interactive 32-Tooth Odontogram</h2>
          <p className="text-xs text-slate-500">
            Select a tooth to record surface-specific conditions and clinical findings.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          {(["Universal", "FDI"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setNotation(mode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                notation === mode
                  ? "bg-white text-[#0F2942] shadow-xs"
                  : "text-slate-600 hover:text-[#0F2942]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CONDITIONS.map((c) => (
          <span
            key={c.value}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${c.badgeClass}`}
          >
            <span className={`h-2 w-2 rounded-full ${c.dotClass}`} />
            {c.label}
          </span>
        ))}
      </div>

      {/* 32-Tooth Arch Grid */}
      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-1.5 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Upper Right (Q1)</span>
            <span>Upper Left (Q2)</span>
          </div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-16">
            {UPPER_RIGHT.map(renderToothButton)}
            {UPPER_LEFT.map(renderToothButton)}
          </div>
        </div>

        <div className="border-t border-dashed border-slate-200 pt-4">
          <div className="mb-1.5 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Lower Right (Q4)</span>
            <span>Lower Left (Q3)</span>
          </div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-16">
            {[...LOWER_RIGHT].reverse().map(renderToothButton)}
            {[...LOWER_LEFT].reverse().map(renderToothButton)}
          </div>
        </div>
      </div>

      {/* Selected Tooth Editor */}
      <form onSubmit={handleSave} className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-[#0D9488]" />
            <span className="text-sm font-bold text-[#0F2942]">{selectedLabel}</span>
          </div>
          {feedback && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                feedback.type === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {feedback.type === "success" && <Check className="h-3.5 w-3.5" />}
              {feedback.text}
            </span>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Condition
            </label>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {CONDITIONS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCondition(c.value)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                    condition === c.value
                      ? "border-[#0D9488] bg-[#0D9488] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Surface
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SURFACES.map((s) => {
                const disabled = condition === "Healthy" || condition === "Missing";
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedSurface(s)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                      disabled
                        ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                        : selectedSurface === s
                        ? "border-[#0F2942] bg-[#0F2942] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Material / Restoration (Optional)
            </label>
            <input
              type="text"
              value={materialUsed}
              onChange={(e) => setMaterialUsed(e.target.value)}
              placeholder="e.g. Composite Resin, Zirconia"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Clinical Finding Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Mesial-occlusal caries, asymptomatic"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#0D9488] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            Save Tooth Finding
          </button>
        </div>
      </form>

      {/* Clinical Tooth History Log */}
      <div className="mt-6">
        <div className="mb-2.5 flex items-center gap-2">
          <History className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-bold text-[#0F2942]">Odontogram History</h3>
        </div>
        {toothHistory.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500">
            No tooth condition history recorded yet.
          </p>
        ) : (
          <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
            {toothHistory.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#0F2942] tabular-nums">
                    Tooth #{notation === "Universal" ? item.toothNumber : UNIVERSAL_TO_FDI[item.toothNumber]}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-medium text-slate-700 border border-slate-200">
                    {item.condition}
                  </span>
                  {item.surface && (
                    <span className="text-slate-600">Surface: {item.surface}</span>
                  )}
                  {item.notes && <span className="text-slate-500">— {item.notes}</span>}
                </div>
                <div className="text-[11px] text-slate-500">
                  {item.dentistName} • {new Date(item.recordedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
