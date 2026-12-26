import { ShieldCheck } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function PageHeader({
  breadcrumbs,
  icon: Icon,
  title,
  description,
  badge,
  badgeIcon: BadgeIcon = ShieldCheck,
}) {
  return (
    <header className="mb-8">
      <Breadcrumb items={breadcrumbs} />

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
            <Icon size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          </div>
        </div>

        {badge && (
          <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
            <BadgeIcon size={18} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-700">
              {badge}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
