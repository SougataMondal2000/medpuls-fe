import Link from "next/link";
import { ChevronRight } from "lucide-react";

// "Dashboard" is where users land after signing in.
const HOME = { label: "Dashboard", href: "/create-prescription" };

// items: [{ label, href? }] — the last one is the current page.
export default function Breadcrumb({ items = [] }) {
  const crumbs = [HOME, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
        {crumbs.map(({ label, href }, index) => {
          const isCurrent = index === crumbs.length - 1;

          return (
            <li key={label} className="flex items-center gap-2">
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}

              {isCurrent ? (
                <span
                  aria-current="page"
                  className="font-semibold text-emerald-600"
                >
                  {label}
                </span>
              ) : href ? (
                <Link
                  href={href}
                  className="rounded transition hover:text-emerald-700 hover:underline"
                >
                  {label}
                </Link>
              ) : (
                <span>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
