import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  children?: ReactNode;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  children,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border-clinical bg-ice py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-navy-muted/75"
          >
            <Link href="/" className="hover:text-teal">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-teal">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-navy">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {badge && (
              <span className="mb-2 inline-flex items-center rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal ring-1 ring-teal/20">
                {badge}
              </span>
            )}
            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2.5 text-sm leading-relaxed text-navy-muted/85 sm:text-base">
                {description}
              </p>
            )}
          </div>
          {children && <div className="w-full lg:w-auto">{children}</div>}
        </div>
      </div>
    </section>
  );
}
