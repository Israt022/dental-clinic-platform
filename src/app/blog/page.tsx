
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, Search } from "lucide-react";
import { motion } from "motion/react";

const articles = [
    {
        id: 1,
        title: "A Practical Guide to Everyday Oral Hygiene",
        category: "Oral Hygiene",
        author: "Demo Dental Editorial Team",
        date: "December 05, 2026",
        read: "5 min read",
        image: "/images/blog/post-op-care.jpg",
        excerpt: "Build a consistent oral care routine with brushing, flossing, and regular dental checkups.",
    },
    {
        id: 2,
        title: "Clear Aligners vs Traditional Braces",
        category: "Treatments",
        author: "Demo Dental Editorial Team",
        date: "November 28, 2026",
        read: "7 min read",
        image: "/images/blog/aligners-vs-braces.jpg",
        excerpt: "Understand the general differences between orthodontic treatment options.",
    },
    {
        id: 3,
        title: "Understanding Dental Imaging and CBCT",
        category: "Dental Technology",
        author: "Demo Dental Editorial Team",
        date: "November 20, 2026",
        read: "6 min read",
        image: "/images/blog/cbct-scan.jpg",
        excerpt: "Learn how dental imaging can help clinicians assess oral structures.",
    },
    {
        id: 4,
        title: "What to Know Before a Dental Procedure",
        category: "Patient Guides",
        author: "Demo Dental Editorial Team",
        date: "November 12, 2026",
        read: "4 min read",
        image: "/images/blog/post-op-care.jpg",
        excerpt: "Questions to ask your dentist before starting a treatment plan.",
    },
];

const categories = ["All Articles", "Oral Hygiene", "Treatments", "Dental Technology", "Patient Guides"];

export default function BlogPage() {
    const [category, setCategory] = useState("All Articles");
    const [search, setSearch] = useState("");
    const [activeArticle, setActiveArticle] = useState<(typeof articles)[number] | null>(null);

    const filtered = useMemo(() => articles.filter((article) => {
        const matchesCategory = category === "All Articles" || article.category === category;
        const query = search.toLowerCase();
        const matchesSearch = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    }), [category, search]);

    return (
        <main className="min-h-screen bg-ice pb-16">
            <section className="bg-canvas py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal">Dental Knowledge Journal</span>
                    <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">Learn More About Your Oral Health</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                        Explore educational articles and general dental care information.
                    </p>
                    <div className="relative mt-7 max-w-lg">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-muted" size={18} />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search articles..."
                            className="min-h-12 w-full rounded-lg border border-border-clinical bg-ice pl-10 pr-4 text-sm outline-none focus:border-teal"
                        />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-7 flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            className={`min-h-10 rounded-full px-4 text-xs font-semibold ${category === item ? "bg-teal text-white" : "border border-border-clinical bg-canvas text-navy hover:border-teal"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {filtered.length > 0 ? (
                    <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((article) => (
                            <motion.article layout key={article.id} className="overflow-hidden rounded-xl border border-border-clinical bg-canvas">
                                <div className="relative aspect-[16/10] bg-ice">
                                    <Image src={article.image} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                                </div>
                                <div className="p-5">
                                    <span className="rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold text-teal">{article.category}</span>
                                    <h2 className="mt-3 text-lg font-bold leading-snug text-navy">{article.title}</h2>
                                    <p className="mt-2 text-sm leading-6 text-navy-muted">{article.excerpt}</p>
                                    <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-navy-muted">
                                        <span>{article.date}</span>
                                        <span className="flex items-center gap-1"><Clock3 size={13} />{article.read}</span>
                                    </div>
                                    <p className="mt-3 text-xs text-navy-muted">By {article.author}</p>
                                    <button
                                        onClick={() => setActiveArticle(article)}
                                        className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-teal hover:text-teal-hover"
                                    >
                                        Read Article <ArrowRight size={15} />
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </motion.div>
                ) : (
                    <div className="rounded-xl border border-border-clinical bg-canvas p-10 text-center">
                        <BookOpen className="mx-auto text-teal" size={30} />
                        <p className="mt-3 font-semibold text-navy">No articles found</p>
                        <p className="mt-1 text-sm text-navy-muted">Try another search term or category.</p>
                    </div>
                )}
            </section>

            {activeArticle && (
                <div
                    className="fixed inset-0 z-[100] flex items-end justify-center bg-navy/60 p-0 sm:items-center sm:p-5"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="article-title"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) setActiveArticle(null);
                    }}
                >
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-canvas p-6 sm:rounded-2xl">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-teal">{activeArticle.category}</span>
                            <button onClick={() => setActiveArticle(null)} className="rounded-lg border border-border-clinical px-3 py-2 text-xs font-semibold text-navy">
                                Close
                            </button>
                        </div>
                        <h2 id="article-title" className="mt-4 text-2xl font-bold text-navy">{activeArticle.title}</h2>
                        <p className="mt-2 text-xs text-navy-muted">{activeArticle.author} · {activeArticle.read}</p>
                        <div className="relative mt-5 aspect-video overflow-hidden rounded-xl">
                            <Image src={activeArticle.image} alt={activeArticle.title} fill className="object-cover" />
                        </div>
                        <div className="mt-5 space-y-4 text-sm leading-7 text-navy-muted">
                            <p>{activeArticle.excerpt}</p>
                            <p>
                                Good oral health is supported by a consistent daily routine. Brush twice daily using fluoride toothpaste, clean between your teeth, and follow advice from your dental professional.
                            </p>
                            <p>
                                Dental needs vary from person to person. A qualified dental professional can help you understand suitable care options after an examination.
                            </p>
                            <p className="rounded-lg bg-ice p-4 text-xs">
                                Educational demo content. This article is not a substitute for professional diagnosis or individual medical advice.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
