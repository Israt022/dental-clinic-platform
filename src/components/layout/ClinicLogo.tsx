
import Image from "next/image";
import Link from "next/link";

type ClinicLogoProps = {
    className?: string;
};

export default function ClinicLogo({
    className = "",
}: ClinicLogoProps) {
    return (
        <Link
            href="/"
            aria-label="Serene Dental Care - Home"
            className={`inline-flex shrink-0 items-center transition-opacity hover:opacity-85 ${className}`}
        >
            <Image
                src="/images/serene-dental-logo.png"
                alt="Serene Dental Care"
                width={360}
                height={120}
                priority
                className="h-auto w-[132px] object-contain sm:w-[148px] lg:w-[158px]"
            />
        </Link>
    );
}
