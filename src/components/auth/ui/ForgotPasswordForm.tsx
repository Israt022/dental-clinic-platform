
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export default function ForgotPasswordForm() {
    return (
        <section className="relative hidden min-h-screen overflow-hidden bg-navy lg:block">
            <Image
                src="/images/auth/login.jpg"
                alt="Dental care and patient support"
                fill
                priority
                className="object-cover"
            />

            <div className="absolute inset-0 bg-navy/65" />

            <div className="absolute inset-x-0 bottom-0 p-12 xl:p-16">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
                    <ShieldCheck size={25} />
                </div>

                <h2 className="max-w-lg text-3xl font-bold leading-tight text-white xl:text-4xl">
                    Your health account deserves secure access.
                </h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                    We use a verification process to help protect your
                    personal information and clinical records.
                </p>
            </div>
        </section>
    );
}
