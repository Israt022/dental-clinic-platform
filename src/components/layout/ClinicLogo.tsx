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
            className={`flex shrink-0 items-center gap-2.5 text-navy transition-opacity hover:opacity-90 ${className}`}
        >
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-mint text-teal ring-1 ring-border-clinical">
                <ShieldPlus className="h-5 w-5" strokeWidth={1.5} />
            </span>

            <span className="leading-tight">
                <span className="block text-base font-bold tracking-tight text-navy">
                    {CLINIC_BRAND.name}
                </span>
                <span className="block text-[11px] font-medium text-navy-muted/70">
                    Clinical Platform (Demo)
                </span>
            </span>
        </Link>
    );
}