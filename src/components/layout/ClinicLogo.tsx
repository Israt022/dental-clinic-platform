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
            className={`group inline-flex shrink-0 items-center gap-2.5 text-navy transition-opacity hover:opacity-85 ${className}`}
        >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-teal ring-1 ring-border-clinical">
                <ShieldPlus
                    className="h-6 w-6"
                    strokeWidth={1.8}
                />
            </span>

            <span className="min-w-0 leading-tight">
                <span className="block whitespace-nowrap text-[15px] font-extrabold tracking-tight text-navy sm:text-base">
                    {CLINIC_BRAND.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-medium tracking-wide text-navy-muted">
                    Dental Care
                </span>
            </span>
        </Link>
    );
}