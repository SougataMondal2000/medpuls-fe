export default function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      {/* Soft background glow */}
      <div className="absolute -inset-6 rounded-[3rem] bg-emerald-300/20 blur-3xl" />

      {/* Screenshot container - NO ROTATION */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2 shadow-2xl shadow-emerald-950/15 sm:rounded-3xl sm:p-3">
        {/* Browser-style top bar */}
        <div className="flex h-11 items-center justify-between border-b border-slate-100 bg-slate-50 px-4 sm:h-12">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>

          <div className="rounded-md bg-white px-8 py-1.5 text-[9px] font-medium text-slate-400">
            MedPuls Dashboard
          </div>

          <div className="w-8" />
        </div>

        <div className="aspect-[5/4] w-full overflow-hidden bg-emerald-50/60">
          <img
            src="/screenshots/hero.webp"
            alt="MedPuls patient directory with patient counts and a searchable list"
            width={1920}
            height={1536}
            className="h-full w-full object-cover object-left-top"
          />
        </div>
      </div>

      {/* Decorative background circles */}
      <div className="pointer-events-none absolute -right-5 -top-8 -z-10 h-36 w-36 rounded-full border border-emerald-200/70" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />
    </div>
  );
}
