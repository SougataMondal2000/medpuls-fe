import SectionLabel from "@/components/landing/SectionLabel";

export default function Benefits() {
  return (
    <>
      <section id="benefits" className="scroll-mt-24 bg-white py-16 sm:py-20">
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
    </>
  );
}
