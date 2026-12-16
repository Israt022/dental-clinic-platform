import { BookOpen, FileEdit, HelpCircle, ImageIcon } from "lucide-react";

interface ContentStatsProps {
    publishedPosts: number;
    draftPosts: number;
    activeBanners: number;
    activeFaqs: number;
}

const statsConfig = [
    {
        key: "publishedPosts",
        label: "Published Posts",
        icon: BookOpen,
        color: "text-emerald-700",
        bg: "bg-emerald-50",
    },
    {
        key: "draftPosts",
        label: "Draft Posts",
        icon: FileEdit,
        color: "text-amber",
        bg: "bg-amber/10",
    },
    {
        key: "activeBanners",
        label: "Active Hero Banners",
        icon: ImageIcon,
        color: "text-teal",
        bg: "bg-mint",
    },
    {
        key: "activeFaqs",
        label: "Active FAQs",
        icon: HelpCircle,
        color: "text-sky-700",
        bg: "bg-sky-50",
    },
] as const;

export default function ContentStats({
    publishedPosts,
    draftPosts,
    activeBanners,
    activeFaqs,
}: ContentStatsProps) {
    const values = { publishedPosts, draftPosts, activeBanners, activeFaqs };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.key}
                        className="rounded-2xl border border-border-clinical bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-navy-muted">
                                {stat.label}
                            </p>
                            <div
                                className={`flex size-11 items-center justify-center rounded-xl ${stat.bg}`}
                            >
                                <Icon className={`size-5 ${stat.color}`} />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-semibold tracking-tight text-navy tabular-nums">
                            {values[stat.key]}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
