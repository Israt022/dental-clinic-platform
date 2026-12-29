import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

interface PublicProductDetail {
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

export default async function ShopProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) notFound();

  const baseUrl = apiUrl.replace(/\/$/, "");
  const res = await fetch(
    `${baseUrl}/public/products/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  ).catch(() => null);

  if (!res || !res.ok) {
    notFound();
  }

  const json = await res.json();
  const product = json?.data as PublicProductDetail | undefined;
  if (!product) {
    notFound();
  }

  // Fetch related products: prefer same category, exclude current product, fill up to 4
  const [sameCatRes, allRes] = await Promise.all([
    fetch(
      `${baseUrl}/public/products?category=${encodeURIComponent(product.category)}&limit=5`,
      { cache: "no-store" },
    ).catch(() => null),
    fetch(`${baseUrl}/public/products?limit=6`, { cache: "no-store" }).catch(
      () => null,
    ),
  ]);

  const sameCatJson = sameCatRes?.ok ? await sameCatRes.json().catch(() => null) : null;
  const allJson = allRes?.ok ? await allRes.json().catch(() => null) : null;

  const sameCategoryItems: PublicProductDetail[] = Array.isArray(sameCatJson?.data)
    ? sameCatJson.data.filter((p: PublicProductDetail) => p.id !== product.id)
    : [];
  const otherItems: PublicProductDetail[] = Array.isArray(allJson?.data)
    ? allJson.data.filter(
        (p: PublicProductDetail) =>
          p.id !== product.id &&
          !sameCategoryItems.some((s) => s.id === p.id),
      )
    : [];

  const relatedProducts = [...sameCategoryItems, ...otherItems].slice(0, 4);

  return (
    <main className="min-h-screen bg-ice py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-muted hover:text-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        {/* Main Product Details */}
        <div className="mt-6 grid gap-8 rounded-2xl border border-border-clinical bg-canvas p-6 shadow-xs md:grid-cols-2 md:p-8 lg:gap-10">
          <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-xl border border-border-clinical bg-white p-4">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-[420px] w-full object-contain"
              />
            ) : (
              <ShoppingBag className="h-14 w-14 text-slate-300" />
            )}
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
                  {product.category}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    product.inStock ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {product.inStock ? "In Stock at Clinic" : "Out of Stock"}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold text-navy sm:text-3xl">
                {product.name}
              </h1>

              <p className="mt-3 text-2xl font-bold text-teal tabular-nums">
                ৳{product.price.toLocaleString("en-BD")}
              </p>

              <p className="mt-4 text-sm leading-7 text-navy-muted">
                {product.shortDescription}
              </p>

              {product.description && (
                <div className="mt-4 border-t border-border-clinical pt-4 text-xs leading-6 text-slate-600">
                  {product.description}
                </div>
              )}
            </div>

            <div className="mt-6 rounded-xl border border-border-clinical bg-ice p-4 text-xs text-navy-muted">
              Available for pickup at our clinic reception desks during your
              visit.
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-navy sm:text-xl">
                  Related Products
                </h2>
                <p className="mt-0.5 text-xs text-navy-muted">
                  More clinic-recommended oral care essentials
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal hover:underline"
              >
                View All Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/${encodeURIComponent(item.slug)}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-clinical bg-canvas shadow-xs transition hover:border-teal/50"
                >
                  <div>
                    <div className="aspect-[16/10] w-full bg-ice">
                      {item.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          style={{
                            objectPosition: `${item.imagePosX ?? 50}% ${item.imagePosY ?? 50}%`,
                          }}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                          <ShoppingBag className="h-8 w-8" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-teal">
                        {item.category}
                      </span>
                      <h3 className="mt-2 line-clamp-1 text-sm font-bold text-navy group-hover:text-teal">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border-clinical px-4 py-2.5 text-xs">
                    <span className="font-bold text-navy tabular-nums">
                      ৳{item.price.toLocaleString("en-BD")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-teal">
                      View Details
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
