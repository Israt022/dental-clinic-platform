"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Search,
  ShoppingBag,
} from "lucide-react";
import { PaginationBar } from "@/components/shared/PaginationBar";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const ITEMS_PER_PAGE = 12;

interface PublicProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  imagePosX?: number;
  imagePosY?: number;
  inStock: boolean;
}

export default function ShopPage() {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [dbCategories, setDbCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: String(ITEMS_PER_PAGE),
      });
      if (category !== "All Products") qs.set("category", category);
      if (search.trim()) qs.set("search", search.trim());

      const [prodRes, catRes] = await Promise.all([
        fetch(`${API_URL}/public/products?${qs.toString()}`, {
          cache: "no-store",
        }),
        fetch(`${API_URL}/public/products/categories`, { cache: "no-store" }),
      ]);
      const prodJson = await prodRes.json();
      const catJson = await catRes.json().catch(() => null);
      if (!prodRes.ok || !prodJson.success) {
        throw new Error(prodJson.message || "Failed to load oral-care catalog.");
      }
      setProducts(Array.isArray(prodJson.data) ? prodJson.data : []);
      setTotal(prodJson.meta?.total ?? prodJson.data?.length ?? 0);
      setTotalPages(prodJson.meta?.totalPages ?? 1);
      if (catRes.ok && catJson?.success && Array.isArray(catJson.data)) {
        setDbCategories(catJson.data.map((c: { name: string }) => c.name));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load products.",
      );
    } finally {
      setLoading(false);
    }
  }, [page, category, search]);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const categories = useMemo(
    () => [
      "All Products",
      ...Array.from(
        new Set([...dbCategories, ...products.map((p) => p.category)]),
      ).sort((a, b) => a.localeCompare(b)),
    ],
    [dbCategories, products],
  );

  return (
    <main className="min-h-screen bg-ice pb-16">
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Oral Care Collection
          </span>
          <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Everyday Essentials for a Healthier Smile
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-navy-muted">
            Browse our clinic-recommended oral-care product catalog. Products
            are available at our clinic reception desks.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-teal text-white"
                    : "border border-border-clinical bg-canvas text-navy hover:border-teal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-full md:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search products..."
                className="h-10 w-full rounded-xl border border-border-clinical bg-canvas pl-9 pr-3 text-xs text-navy outline-none focus:border-teal"
              />
            </div>
            <button
              type="button"
              onClick={() => void loadProducts()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border-clinical bg-canvas px-3 text-xs font-semibold text-navy hover:border-teal"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-border-clinical bg-canvas"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-clinical bg-canvas p-12 text-center">
            <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-slate-400" />
            <p className="text-sm font-semibold text-navy">
              No oral-care products found
            </p>
            <p className="mt-1 text-xs text-navy-muted">
              Try clearing your filters or check back once products are published.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border-clinical bg-canvas shadow-xs"
                >
                  <div>
                    <div className="aspect-[16/10] w-full bg-ice">
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          style={{
                            objectPosition: `${product.imagePosX ?? 50}% ${product.imagePosY ?? 50}%`,
                          }}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                          <ShoppingBag className="h-10 w-10" />
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-teal">
                          {product.category}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            product.inStock
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }`}
                        >
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                      <h2 className="mt-3 text-base font-bold text-navy">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 text-xs leading-6 text-navy-muted">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border-clinical px-5 py-3.5">
                    <span className="text-sm font-bold text-navy tabular-nums">
                      ৳{product.price.toLocaleString("en-BD")}
                    </span>
                    <Link
                      href={`/shop/${encodeURIComponent(product.slug)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <PaginationBar
              page={page}
              totalPages={totalPages}
              total={total}
              limit={ITEMS_PER_PAGE}
              onPageChange={setPage}
            />
          </>
        )}
      </section>
    </main>
  );
}
