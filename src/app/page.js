import React from "react";

const features = [
  {
    number: "01",
    title: "Patient Dashboard",
    description:
      "Get a complete overview of your practice. Monitor patient activity, appointments, prescriptions and essential information from one centralized dashboard.",
    tag: "Patient management",
    layout: "large",
  },
  {
    number: "02",
    title: "Patient History",
    description:
      "Access detailed patient records, previous consultations, medical history and treatment information whenever you need them.",
    tag: "Medical records",
  },
  {
    number: "03",
    title: "Manage Medicines",
    description:
      "Add, organize and maintain your medicine database with all the essential information readily accessible.",
    tag: "Medicine management",
  },
  {
    number: "04",
    title: "Add & Manage Patients",
    description:
      "Maintain organized patient profiles and keep important medical information just a few clicks away.",
    tag: "Patient records",
  },
  {
    number: "05",
    title: "Personal Doctor Dashboard",
    description:
      "A dedicated workspace for doctors to manage their practice, review activity and access important information.",
    tag: "Doctor workspace",
  },
  {
    number: "06",
    title: "Medicine Lists",
    description:
      "Keep your medicine lists organized and searchable. Find the medicines you need without unnecessary hassle.",
    tag: "Medicine directory",
  },
  {
    number: "07",
    title: "Create Prescriptions",
    description:
      "Prepare professional digital prescriptions with patient details and medicine information in an organized format.",
    tag: "Digital prescriptions",
  },
  {
    number: "08",
    title: "Generate Medical Bills",
    description:
      "Create clear, professional medical bills and simplify the billing process for your practice.",
    tag: "Billing & invoices",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      {diagonal ? (
        <path d="M7 17 17 7M7 7h10v10" />
      ) : (
        <path d="M5 12h14m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      {children}
    </div>
  );
}

function DashboardMockup() {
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

        {/* ADD YOUR SCREENSHOT HERE */}
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-emerald-50/60 sm:aspect-[5/4]">
          {/*
            OPTION 1: Add an image from your public folder.

            Replace the placeholder below with:

            <img
              src="/images/medpuls-dashboard.png"
              alt="MedPuls Dashboard"
              className="h-full w-full object-contain"
            />

            OPTION 2: Use object-cover instead of object-contain
            if your screenshot should fill the entire container.
          */}

          <div className="px-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl text-emerald-700 shadow-sm">
              ▧
            </div>

            <p className="text-sm font-bold text-emerald-900">
              Your MedPuls Screenshot Goes Here
            </p>

            <p className="mt-2 text-xs leading-6 text-emerald-700/60">
              Add your actual dashboard screenshot to showcase the platform.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative background circles */}
      <div className="pointer-events-none absolute -right-5 -top-8 -z-10 h-36 w-36 rounded-full border border-emerald-200/70" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />
    </div>
  );
}

function FeatureCard({ feature, index }) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 ${
        feature.layout === "large" ? "md:col-span-2" : ""
      }`}
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            {feature.tag}
          </span>
          <span className="text-sm font-semibold text-slate-300">
            {feature.number}
          </span>
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {feature.title}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500">
            {feature.description}
          </p>
        </div>

        <div
          className={`relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/60 p-6 ${
            feature.layout === "large" ? "min-h-[260px]" : ""
          }`}
        >
          <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800 shadow-sm">
            Product screenshot
          </div>

          <div className="flex w-full max-w-sm flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-100 bg-white text-emerald-700 shadow-sm transition group-hover:scale-105">
              <span className="text-2xl">▧</span>
            </div>
            <p className="text-sm font-bold text-emerald-900">
              Add your screenshot here
            </p>
            <p className="mt-2 text-xs text-emerald-700/60">
              Replace this placeholder with the actual product interface.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <main className="overflow-hidden bg-white font-sans text-slate-900">
      {/* NAVIGATION */}

      {/* NAVIGATION */}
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

      {/* HERO */}
      <section className="relative isolate bg-[#f3faf6]">
        <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-emerald-100/70 to-transparent" />
        <div className="absolute -left-32 top-32 -z-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-emerald-800 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              A smarter way to manage your practice
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[68px]">
              Better care starts with
              <span className="relative ml-2 inline-block text-emerald-700">
                better management.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Simplify everyday medical workflows with one connected platform
              for patient management, medical records, prescriptions, medicines
              and billing. Spend less time managing paperwork and more time
              focusing on care.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-emerald-900/10 pt-7">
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

          <div className="relative px-2 py-6 sm:px-5">
            <DashboardMockup />
            <div className="pointer-events-none absolute -right-4 -top-6 -z-10 h-40 w-40 rounded-full border border-emerald-200/70" />
            <div className="pointer-events-none absolute -bottom-8 right-12 -z-10 h-48 w-48 rounded-full bg-emerald-200/40 blur-3xl" />
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            ["01", "Patient management", "Organized patient information."],
            ["02", "Medical workflows", "Simplified everyday operations."],
            ["03", "Practice management", "Essential tools in one place."],
          ].map(([number, title, desc]) => (
            <div key={number} className="flex items-start gap-4">
              <span className="text-sm font-bold text-emerald-600">
                {number}
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-xs leading-6 text-slate-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-emerald-900 p-8 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-white/10" />

              <div className="relative">
                <div className="mb-12 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl text-white">
                  +
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Our vision
                </p>
                <h3 className="mt-5 max-w-md text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Making everyday healthcare management simpler and smarter.
                </h3>
                <div className="mt-10 h-px w-full bg-white/15" />
                <p className="mt-5 text-sm leading-7 text-emerald-100/70">
                  A modern approach to bringing essential medical workflows
                  together in one accessible digital environment.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionLabel>About us</SectionLabel>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Technology that works around your
              <span className="text-emerald-700"> practice.</span>
            </h2>
            <p className="mt-7 text-base leading-8 text-slate-500">
              {/* EDIT THIS ABOUT US CONTENT */}
              We believe healthcare professionals deserve technology that makes
              their daily responsibilities easier. Our platform brings together
              essential tools for managing patients, maintaining medical
              information, handling prescriptions and organizing billing.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-500">
              Built with the needs of doctors, clinics and chemists in mind, our
              goal is to make everyday medical administration more convenient,
              organized and efficient.
            </p>
            <a
              href="#features"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-emerald-800 transition hover:gap-5"
            >
              Discover what we offer <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="scroll-mt-24 bg-[#f6faf7] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Platform features</SectionLabel>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Everything your practice needs.
                <span className="text-emerald-700"> All in one place.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              Explore the tools designed to simplify patient management,
              prescriptions, medicine organization and the everyday
              responsibilities of healthcare professionals.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.number}
                feature={feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Why choose us</SectionLabel>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Less administrative hassle. Med
              <span className="text-emerald-700">Puls</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-500">
              Give your practice a more organized digital foundation with tools
              that bring essential information and everyday tasks together.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "◫",
                title: "Centralized workspace",
                desc: "Access important practice information from one organized platform.",
              },
              {
                icon: "⌘",
                title: "Simplified workflows",
                desc: "Manage common administrative tasks through dedicated tools.",
              },
              {
                icon: "▤",
                title: "Organized records",
                desc: "Keep patient information and medical records structured.",
              },
              {
                icon: "↗",
                title: "Practice visibility",
                desc: "Get a clearer overview of your daily practice activities.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-7 transition hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl font-bold text-emerald-800">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO CTA */}
      <section
        id="contact"
        className="scroll-mt-24 bg-[#f3faf6] px-5 py-24 sm:px-8 sm:py-32 lg:px-10"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-emerald-950 px-7 py-16 sm:px-14 sm:py-20 lg:px-20">
          <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full border border-emerald-400/15" />
          <div className="absolute -right-4 -top-20 h-80 w-80 rounded-full border border-emerald-400/15" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-emerald-700/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-white/5 px-4 py-2 text-xs font-semibold text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Let&apos;s get started
              </div>
              <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Ready to see a smarter way to manage your practice?
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-emerald-100/70">
                Discover how our platform can fit into your everyday workflows.
                Book a personal demonstration and explore the features designed
                for healthcare professionals.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-7 backdrop-blur-md sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                Book your demonstration
              </p>
              <h3 className="mt-4 text-2xl font-bold text-white">
                Let&apos;s talk about your practice.
              </h3>
              <p className="mt-4 text-sm leading-7 text-emerald-100/60">
                Get in touch with our team to learn more about the platform,
                explore its capabilities and discuss your requirements.
              </p>

              <a
                href="mailto:YOUR_EMAIL_HERE"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-emerald-950 transition hover:-translate-y-1 hover:bg-emerald-50"
              >
                Book a Demo <ArrowIcon />
              </a>

              <p className="mt-5 text-center text-xs text-emerald-100/40">
                Have questions? We&apos;d be happy to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-sm font-bold text-white">
              +
            </div>
            <span className="text-sm font-extrabold text-slate-900">
              Medi<span className="text-emerald-700">Care</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/privacy-policy"
              className="text-xs font-medium text-slate-500 transition hover:text-emerald-700"
            >
              Privacy Policy
            </a>
            <p className="text-center text-xs text-slate-400">
              © {new Date().getFullYear()} MedPuls. All rights reserved.
            </p>
          </div>
        </div>

        {/*
          SOCIAL LINKS — DISABLED FOR NOW

          <div className="social-links">
            <a href="YOUR_FACEBOOK_URL">Facebook</a>
            <a href="YOUR_INSTAGRAM_URL">Instagram</a>
            <a href="YOUR_LINKEDIN_URL">LinkedIn</a>
          </div>
        */}
      </footer>
    </main>
  );
}
