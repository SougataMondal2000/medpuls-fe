import ArrowIcon from "@/components/landing/ArrowIcon";
import SectionLabel from "@/components/landing/SectionLabel";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-emerald-900 p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl text-white">
                +
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                Our vision
              </p>

              <h3 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Making everyday healthcare management simpler and smarter.
              </h3>

              <div className="mt-7 h-px w-full bg-white/15" />

              <p className="mt-4 text-sm leading-7 text-emerald-100/70">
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

          <p className="mt-5 text-base leading-8 text-slate-500">
            {/* EDIT THIS ABOUT US CONTENT */}
            We believe healthcare professionals deserve technology that makes
            their daily responsibilities easier. Our platform brings together
            essential tools for managing patients, maintaining medical
            information, handling prescriptions and organizing billing.
          </p>

          <p className="mt-3 text-base leading-8 text-slate-500">
            Built with the needs of doctors, clinics and chemists in mind, our
            goal is to make everyday medical administration more convenient,
            organized and efficient.
          </p>

          <a
            href="#features"
            className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-emerald-800 transition hover:gap-5"
          >
            Discover what we offer <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
