import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag } from "lucide-react";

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
  inStock: boolean;
}

export default async function ShopProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) notFound();

  const res = await fetch(
    `${apiUrl.replace(/\/$/, "")}/public/products/${encodeURIComponent(slug)}`,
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

  return (
    <main className="min-h-screen bg-ice py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-muted hover:text-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        <div className="mt-6 grid gap-8 rounded-2xl border border-border-clinical bg-canvas p-6 shadow-xs md:grid-cols-2 md:p-8">
          <div className="flex min-h-72 items-center justify-center overflow-hidden rounded-xl border border-border-clinical bg-white p-4">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-96 w-full object-contain"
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
      </div>
    </main>
  );
}
