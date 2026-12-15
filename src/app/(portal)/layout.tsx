import type { ReactNode } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function PortalLayout({
    children,
}: {
    children: ReactNode;
}) {
    return <DashboardLayout>{children}</DashboardLayout>;
}