"use client";

import { useState } from "react";
import {
    Clock3,
    Pencil,
    Plus,
    Trash2,
} from "lucide-react";

import ShiftFormModal from "./ShiftFormModal";

import type { WeeklyShift } from "@/types/doctorAvailability";

interface DayScheduleCardProps {
    dayOfWeek: number;
    shifts: WeeklyShift[];
    onChange: (shifts: WeeklyShift[]) => void;
}

const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

function formatTime(value: number) {
    const hour = Math.floor(value / 60);
    const minute = value % 60;
    const suffix = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;

    return `${formattedHour}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export default function DayScheduleCard({
    dayOfWeek,
    shifts,
    onChange,
}: DayScheduleCardProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingShift, setEditingShift] = useState<WeeklyShift | null>(null);

    const sortedShifts = [...shifts].sort(
        (a, b) => a.startMinute - b.startMinute,
    );

    const handleSave = (shift: WeeklyShift) => {
        if (editingShift) {
            onChange(
                shifts.map((item) =>
                    item.id === editingShift.id ? shift : item,
                ),
            );
        } else {
            onChange([
                ...shifts,
                {
                    ...shift,
                    id: `local-${Date.now()}-${Math.random()}`,
                },
            ]);
        }

        setModalOpen(false);
        setEditingShift(null);
    };

    const handleEdit = (shift: WeeklyShift) => {
        setEditingShift(shift);
        setModalOpen(true);
    };

    const handleDelete = (shift: WeeklyShift) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this shift?",
        );

        if (!confirmed) return;

        onChange(
            shifts.filter((item) =>
                shift.id
                    ? item.id !== shift.id
                    : item !== shift,
            ),
        );
    };

    const handleAdd = () => {
        setEditingShift(null);
        setModalOpen(true);
    };

    return (
        <>
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-teal-100">
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h3 className="font-bold text-[#0F2942]">
                            {DAYS[dayOfWeek]}
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-400">
                            {shifts.length} {shifts.length === 1 ? "shift" : "shifts"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleAdd}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-100"
                    >
                        <Plus size={14} />
                        Add
                    </button>
                </div>

                {sortedShifts.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-200 px-3 py-6 text-center">
                        <Clock3
                            size={22}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-2 text-xs font-medium text-gray-500">
                            No working hours
                        </p>
                        <p className="mt-1 text-[11px] text-gray-400">
                            This day is currently unavailable.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {sortedShifts.map((shift, index) => (
                            <div
                                key={shift.id ?? `${dayOfWeek}-${index}`}
                                className="rounded-xl border border-gray-100 bg-gray-50 p-3"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p className="text-sm font-semibold text-[#0F2942]">
                                            {formatTime(shift.startMinute)} –{" "}
                                            {formatTime(shift.endMinute)}
                                        </p>
                                        {shift.isActive === false ? (
                                            <span className="mt-2 inline-flex rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-500">
                                                Inactive
                                            </span>
                                        ) : (
                                            <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                                                Active
                                            </span>
                                        )}
                                        <p className="mt-1 text-xs text-gray-500">
                                            {shift.breaks.length}{" "}
                                            {shift.breaks.length === 1
                                                ? "break"
                                                : "breaks"}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(shift)}
                                            aria-label="Edit shift"
                                            className="flex size-8 items-center justify-center rounded-lg text-gray-500 hover:bg-white hover:text-teal-700"
                                        >
                                            <Pencil size={15} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(shift)}
                                            aria-label="Delete shift"
                                            className="flex size-8 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>

                                {shift.breaks.length > 0 && (
                                    <div className="mt-3 space-y-1.5 border-t border-gray-200 pt-2">
                                        {shift.breaks.map((item, breakIndex) => (
                                            <div
                                                key={item.id ?? breakIndex}
                                                className="flex items-center justify-between gap-2 text-xs text-amber-700"
                                            >
                                                <span className="font-medium">
                                                    {item.label || "Break"}
                                                </span>
                                                <span>
                                                    {formatTime(item.startMinute)} –{" "}
                                                    {formatTime(item.endMinute)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ShiftFormModal
                open={modalOpen}
                dayOfWeek={dayOfWeek}
                shift={editingShift}
                onClose={() => {
                    setModalOpen(false);
                    setEditingShift(null);
                }}
                onSave={handleSave}
            />
        </>
    );
}