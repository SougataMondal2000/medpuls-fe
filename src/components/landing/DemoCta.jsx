import ArrowIcon from "@/components/landing/ArrowIcon";

export default function DemoCta() {
  return (
    <>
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
                href="mailto:sougataofficial362000@gmail.com"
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
    </>
  );
}
