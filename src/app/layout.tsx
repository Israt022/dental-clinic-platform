import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClinicalTopbar } from "@/components/layout/ClinicalTopbar";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { ClinicFooter } from "@/components/layout/ClinicFooter";
import { MobileQuickBookBar } from "@/components/layout/MobileQuickBookBar";
import { MotionProvider } from "@/components/shared/MotionProvider";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dental Care & Clinical Operations Platform",
  description:
    "Clinical dental care, transparent treatment planning, and appointment scheduling platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16 md:pb-0">
        <MotionProvider>
          <ClinicalTopbar />
          <StickyHeader />
          <main className="flex-1">{children}</main>
          <ClinicFooter />
          <MobileQuickBookBar />
        </MotionProvider>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "10px",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
