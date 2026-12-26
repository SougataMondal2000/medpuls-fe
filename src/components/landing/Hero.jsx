import ArrowIcon from "@/components/landing/ArrowIcon";
import DashboardMockup from "@/components/landing/DashboardMockup";

export default function Hero() {
  return (
    <section className="relative isolate bg-[#f3faf6] overflow-hidden">
      <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-emerald-100/70 to-transparent" />
      <div className="absolute -left-32 top-32 -z-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-14">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-emerald-800 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            A smarter way to manage your practice
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[68px]">
            Better care starts with
            <span className="relative ml-2 inline-block text-emerald-700">
              better management.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Simplify everyday medical workflows with one connected platform for
            patient management, medical records, prescriptions, medicines and
            billing. Spend less time managing paperwork and more time focusing
            on care.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-800 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-900/20 transition hover:-translate-y-1 hover:bg-emerald-900"
            >
              Book a Free Demo <ArrowIcon />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-emerald-200 bg-white px-7 py-4 text-sm font-bold text-emerald-900 transition hover:border-emerald-400 hover:bg-emerald-50"
            >
              Explore Features <ArrowIcon diagonal />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-emerald-900/10 pt-5">
            <div>
              <p className="text-sm font-bold text-slate-800">
                For healthcare professionals
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Designed around everyday workflows
              </p>
            </div>
            <div className="h-9 w-px bg-emerald-900/10" />
            <div>
              <p className="text-sm font-bold text-slate-800">
                One connected workspace
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Patients, medicines, billing and more
              </p>
            </div>
          </div>
        </div>

        <div className="relative px-2 py-3 sm:px-5">
          <DashboardMockup />
          <div className="pointer-events-none absolute -right-4 -top-6 -z-10 h-40 w-40 rounded-full border border-emerald-200/70" />
          <div className="pointer-events-none absolute -bottom-8 right-12 -z-10 h-48 w-48 rounded-full bg-emerald-200/40 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
