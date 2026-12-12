"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBag, Info, Check } from "lucide-react";
import { ORAL_CARE_PRODUCTS } from "@/data/products";

export default function ShopPage() {
    const [category, setCategory] = useState("All Products");
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<string[]>([]);

    const categories = [
        "All Products",
        ...Array.from(
            new Set(ORAL_CARE_PRODUCTS.map((product) => product.category))
        ),
    ];

    const filtered = useMemo(() => {
        return ORAL_CARE_PRODUCTS.filter((product) => {
            const matchesCategory =
                category === "All Products" ||
                product.category === category;

            const matchesSearch =
                `${product.name} ${product.shortDescription}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [category, search]);

    const toggleProduct = (id: string) => {
        setSelected((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    return (

        <main className="min-h-screen bg-ice pb-16">
            {/* Hero */}
            <section className="bg-canvas py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal">
                        Oral Care Collection
                    </span>

                    <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                        Everyday Essentials for a Healthier Smile
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
                        Explore an informational catalog of oral-care products
                        and accessories.
                    </p>

                    <div className="relative mt-7 max-w-lg">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-muted"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search products..."
                            className="min-h-12 w-full rounded-lg border border-border-clinical bg-ice pl-10 pr-4 text-sm outline-none focus:border-teal"
                        />
                    </div>
                </div>
            </section>

            {/* Products */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((item) => {
                            const isActive = category === item;

                            return (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setCategory(item)}
                                    className={`min-h-10 rounded-full px-4 text-xs font-semibold ${isActive
                                            ? "bg-teal text-white"
                                            : "border border-border-clinical bg-canvas text-navy hover:border-teal"
                                        }`}
                                >
                                    {item}
                                </button>
                            );
                        })}
                    </div>

                    <span className="text-xs text-navy-muted">
                        {filtered.length} products
                    </span>
                </div>

                {/* Product Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {filtered.map((product) => {
                        const isSelected = selected.includes(product.id);

                        return (
                            <article
                                key={product.id}
                                className="rounded-xl border border-border-clinical bg-canvas p-5 transition hover:-translate-y-1 hover:shadow-sm"
                            >
                                <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-ice p-5 text-center text-sm font-medium text-navy-muted">
                                    {product.imagePlaceholderLabel}
                                </div>

                                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-teal">
                                    {product.category}
                                </p>

                                <h2 className="mt-2 font-bold text-navy">
                                    {product.name}
                                </h2>

                                <p className="mt-2 min-h-12 text-xs leading-5 text-navy-muted">
                                    {product.shortDescription}
                                </p>

                                <p className="mt-4 text-lg font-bold tabular-nums text-teal">
                                    ৳{product.price.toLocaleString("en-BD")}
                                </p>

                                <p className="mt-2 text-xs leading-5 text-navy-muted">
                                    {product.usageNote}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => toggleProduct(product.id)}
                                    className={`mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border text-xs font-semibold transition ${isSelected
                                            ? "border-teal bg-mint text-teal"
                                            : "border-border-clinical text-navy hover:border-teal hover:text-teal"
                                        }`}
                                >
                                    {isSelected ? (
                                        <>
                                            <Check size={15} />
                                            Added to comparison
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBag size={15} />
                                            Compare product
                                        </>
                                    )}
                                </button>
                            </article>
                        );
                    })}
                </div>

                {/* Empty State */}
                {filtered.length === 0 && (
                    <div className="rounded-xl bg-canvas p-10 text-center">
                        <p className="text-sm text-navy-muted">
                            No products match your search.
                        </p>
                    </div>
                )}

                {/* Information Notice */}
                <div className="mt-10 rounded-xl border border-border-clinical bg-canvas p-5">
                    <div className="flex items-start gap-3">
                        <Info
                            size={20}
                            className="mt-0.5 shrink-0 text-teal"
                        />

                        <div>
                            <h3 className="font-bold text-navy">
                                Informational Catalog Only
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-navy-muted">
                                Product names and prices are illustrative demo
                                data. This catalog does not support checkout,
                                payment, stock verification, or order placement.
                                Ask your dental professional which products are
                                appropriate for you.
                            </p>
                        </div>
                    </div>

                    {selected.length > 0 && (
                        <p className="mt-4 rounded-lg bg-mint p-3 text-xs font-semibold text-teal">
                            {selected.length} product(s) selected for
                            comparison. This selection is temporary and will
                            reset when you leave the page.
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}
