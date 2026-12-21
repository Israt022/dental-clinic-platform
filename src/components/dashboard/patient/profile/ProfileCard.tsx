import type { ReactNode } from "react";
import { Panel } from "@/components/dashboard/patient/PatientUI";

interface ProfileCardProps {
    title: string;
    description: string;
    icon: ReactNode;
    children: ReactNode;
}

export default function ProfileCard({
    title,
    description,
    icon,
    children,
}: ProfileCardProps) {
    return (
        <Panel title={title} description={description}>
            <div className="p-5 sm:p-6">
                <div className="mb-4 text-teal-700">{icon}</div>
                {children}
            </div>
        </Panel>
    );
}