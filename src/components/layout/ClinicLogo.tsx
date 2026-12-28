import Link from "next/link";
import { ShieldPlus } from "lucide-react";
import { CLINIC_BRAND } from "@/data/clinic";

type ClinicLogoProps = {
    className?: string;
};

export default function ClinicLogo({
    className = "",
}: ClinicLogoProps) {
    return (
        <Link
            href="/"
            aria-label={`${CLINIC_BRAND.name} home`}
            className={`inline-flex shrink-0 items-center gap-2 text-navy transition-opacity hover:opacity-80 ${className}`}
        >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal text-white">
                <ShieldPlus
                    className="h-[19px] w-[19px]"
                    strokeWidth={1.8}
                />
            </span>

            <span className="leading-none">
                <span className="block whitespace-nowrap text-[13px] font-bold tracking-tight text-navy sm:text-sm">
                    {CLINIC_BRAND.name}
                </span>
                <span className="mt-1 block text-[9px] font-medium tracking-[0.08em] text-navy-muted">
                    DENTAL CARE
                </span>
            </span>
        </Link>
    );
}