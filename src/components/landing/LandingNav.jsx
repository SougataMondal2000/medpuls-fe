export default function LandingNav() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-emerald-950/5 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
          {/* BRAND */}
          <a href="#" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-xl font-bold text-white shadow-lg shadow-emerald-900/20">
              +
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                Med<span className="text-emerald-700">Puls</span>
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Practice management
              </span>
            </div>
          </a>

          {/* NAVIGATION LINKS */}
          <div className="hidden items-center gap-7 lg:flex">
            <a
              href="#about"
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-700"
            >
              About
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-700"
            >
              Features
            </a>
            <a
              href="#benefits"
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-700"
            >
              Why MedPuls
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-700"
            >
              Contact
            </a>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/login"
              className="hidden rounded-full border border-emerald-200 px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50 sm:inline-flex"
            >
              Sign In
            </a>

            <a
              href="/signup"
              className="hidden rounded-full bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100 sm:inline-flex"
            >
              Sign Up
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-900 sm:px-5 sm:text-sm"
            >
              Book a Demo
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
