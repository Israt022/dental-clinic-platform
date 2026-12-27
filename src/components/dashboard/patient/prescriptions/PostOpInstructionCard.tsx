"use client";

import React from "react";
import { CheckSquare, ClipboardCheck, Square } from "lucide-react";
import type { PatientPostOpInstruction } from "@/services/patientPrescriptions";

interface PostOpInstructionCardProps {
  instruction: PatientPostOpInstruction;
  updatingKey: string | null;
  onToggleTask: (
    instructionId: string,
    stepIndex: number,
    completed: boolean,
  ) => void;
}

export function PostOpInstructionCard({
  instruction,
  updatingKey,
  onToggleTask,
}: PostOpInstructionCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-teal-50 p-2.5 text-[#0D9488]">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F2942]">
              {instruction.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              {instruction.procedure} •{" "}
              {/^dr\.?\s/i.test(instruction.dentist.name.trim())
                ? instruction.dentist.name
                : `Dr. ${instruction.dentist.name}`}
            </p>
            {instruction.publishedAt && (
              <p className="mt-0.5 text-[11px] text-slate-400">
                Issued {new Date(instruction.publishedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <span className="rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0D9488] tabular-nums">
          {instruction.completedCount} / {instruction.totalTasks} Completed (
          {instruction.progressPercent}%)
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#0D9488] transition-all duration-200"
          style={{ width: `${instruction.progressPercent}%` }}
        />
      </div>

      {/* Checklist Tasks */}
      <div className="mt-4 space-y-2">
        {instruction.tasks.map((task) => {
          const key = `${instruction.id}:${task.index}`;
          const isUpdating = updatingKey === key;
          return (
            <button
              key={task.index}
              type="button"
              disabled={isUpdating}
              onClick={() =>
                onToggleTask(instruction.id, task.index, !task.completed)
              }
              className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                task.completed
                  ? "border-emerald-200 bg-emerald-50/50 text-slate-600"
                  : "border-slate-200 bg-white text-[#0F2942] hover:border-[#0D9488]"
              } disabled:opacity-60`}
            >
              {task.completed ? (
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
              ) : (
                <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              )}
              <span className={task.completed ? "line-through" : "font-medium"}>
                {task.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
