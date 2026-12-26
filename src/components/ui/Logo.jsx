import { Activity } from "lucide-react";

// The one MedPuls logo used across the app and the public pages.
// light: for dark backgrounds. markOnly: icon without the wordmark.
export default function Logo({ light = false, markOnly = false, tagline = true }) {
  return (
    <span className="flex min-w-0 items-center gap-3 text-left">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 shadow-md shadow-emerald-600/20">
        <Activity className="h-6 w-6 text-white" />
      </span>

      {markOnly ? (
        <span className="sr-only">MedPuls</span>
      ) : (
        <span className="min-w-0">
          <span
            className={`block truncate text-xl font-extrabold leading-7 tracking-tight ${
              light ? "text-white" : "text-gray-900"
            }`}
          >
            Med
            <span className={light ? "text-emerald-200" : "text-emerald-600"}>
              Puls
            </span>
          </span>
          {tagline && (
            <span
              className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
                light ? "text-emerald-100/80" : "text-gray-400"
              }`}
            >
              Healthcare Dashboard
            </span>
          )}
        </span>
      )}
    </span>
  );
}
