
import type {
    TreatmentPlan,
    TreatmentService,
} from "@/types/doctorPlans";

export function normalizeStatus(status: unknown): string {
    return typeof status === "string"
        ? status.trim().toUpperCase()
        : "";
}

export function formatStatus(status: unknown): string {
    return normalizeStatus(status).replace(/_/g, " ") || "UNKNOWN";
}

function asRecord(value: unknown): Record<string, unknown> | null {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return null;
    }

    return value as Record<string, unknown>;
}

function unwrap(value: unknown): unknown {
    let current = value;

    for (let i = 0; i < 3; i += 1) {
        const record = asRecord(current);
        if (!record) break;

        if (record.data !== undefined) {
            current = record.data;
            continue;
        }

        if (record.result !== undefined) {
            current = record.result;
            continue;
        }

        break;
    }

    return current;
}

export function extractServices(response: unknown): TreatmentService[] {
    const value = unwrap(response);

    if (Array.isArray(value)) {
        return value as TreatmentService[];
    }

    const record = asRecord(value);
    if (!record) return [];

    for (const key of ["services", "items", "results"]) {
        if (Array.isArray(record[key])) {
            return record[key] as TreatmentService[];
        }
    }

    return [];
}

export function extractPlans(response: unknown): TreatmentPlan[] {
    const value = unwrap(response);

    if (Array.isArray(value)) {
        return value as TreatmentPlan[];
    }

    const record = asRecord(value);
    if (!record) return [];

    for (const key of ["plans", "treatmentPlans", "items", "results"]) {
        if (Array.isArray(record[key])) {
            return record[key] as TreatmentPlan[];
        }
    }

    return [];
}

export function extractPlan(response: unknown): TreatmentPlan {
    let value = unwrap(response);
    let record = asRecord(value);

    if (record?.plan !== undefined) {
        value = unwrap(record.plan);
        record = asRecord(value);
    }

    if (!record && value) {
        throw new Error("Invalid treatment plan response from server.");
    }

    if (!record || typeof record.id !== "string") {
        throw new Error(
            "Treatment plan details are missing an ID. Check the API response.",
        );
    }

    return value as TreatmentPlan;
}
