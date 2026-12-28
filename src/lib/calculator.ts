
import type { CmsDentalService } from "@/services/cmsContent";

export interface CalculatorSelection {
    quantity: number;
    tierId: string;
    months: number;
}

export function getDefaultSelection(
    service: CmsDentalService
): CalculatorSelection {
    return {
        quantity: 1,
        tierId: service.calculatorMeta.materialTiers?.[0]?.id ?? "",
        months: service.calculatorMeta.orthoDurationsMonths?.[0] ?? 12,
    };
}

export function calculateServicePrice(
    service: CmsDentalService,
    selection: CalculatorSelection
): number {
    const meta = service.calculatorMeta;

    const tier = meta.materialTiers?.find(
        (item) => item.id === selection.tierId
    );

    const tierMultiplier = tier?.priceMultiplier ?? 1;

    const quantity = meta.supportsQuantity
        ? Math.min(Math.max(1, selection.quantity), meta.maxQuantity)
        : 1;

    const months = meta.supportsOrthoDuration
        ? Math.max(1, selection.months)
        : 12;

    const durationMultiplier = meta.supportsOrthoDuration
        ? months / 12
        : 1;

    return Math.round(
        service.basePrice *
        tierMultiplier *
        quantity *
        durationMultiplier
    );
}

export function formatBDT(value: number): string {
    return `৳${value.toLocaleString("en-BD")}`;
}
