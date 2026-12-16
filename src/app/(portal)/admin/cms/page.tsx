import { LayoutTemplate } from "lucide-react";
import CmsOverviewCards from "@/components/dashboard/admin/cms/CmsOverviewCards";

export default function CMSPage() {
    return (
        <div className="space-y-7">
            <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <LayoutTemplate className="size-5" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-navy">
                        Services &amp; CMS
                    </h1>
                    <p className="mt-0.5 text-sm text-navy-muted">
                        Select a CMS workspace below to manage services, doctor
                        profiles, case moderation, or website content.
                    </p>
                </div>
            </div>

            <CmsOverviewCards />
        </div>
    );
}
