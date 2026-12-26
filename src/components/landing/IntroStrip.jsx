export default function IntroStrip() {
  return (
    <>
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
    </>
  );
}
