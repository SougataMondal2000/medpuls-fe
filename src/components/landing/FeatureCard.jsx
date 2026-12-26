export default function FeatureCard({ feature, index }) {
  const reversed = index % 2 !== 0;

  return (
    <article className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-14 lg:gap-20 lg:py-16">
      {/* Feature Description */}
      <div className={`${reversed ? "md:order-2" : "md:order-1"}`}>
        <div className="mb-5 flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-400">
            {feature.number}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            {feature.tag}
          </span>
        </div>

        <h3 className="max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          {feature.title}
        </h3>

        <p className="mt-5 max-w-xl text-base leading-8 text-slate-500">
          {feature.description}
        </p>

        {/* Feature Bullet Points */}
        {feature.bullets?.length > 0 && (
          <ul className="mt-6 space-y-3">
            {feature.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3">
                    <path
                      d="m5 10 3.5 3.5L15 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="text-sm leading-7 text-slate-600">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Screenshot */}
      <div className={`relative ${reversed ? "md:order-1" : "md:order-2"}`}>
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-3xl border border-emerald-100 bg-emerald-50/70 p-4 sm:min-h-[320px] sm:p-5">
          {/* Decorative Background */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" />

          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" />

          {feature.image ? (
            <img
              src={feature.image}
              alt={feature.imageAlt}
              width={1500}
              height={1125}
              loading="lazy"
              className="relative h-auto w-full rounded-2xl border border-emerald-100 bg-white shadow-xl shadow-emerald-950/10"
            />
          ) : (
            <div className="relative flex w-full max-w-md flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-xl shadow-emerald-950/5">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl text-emerald-700">
                ▧
              </div>

              <p className="text-sm font-bold text-slate-900">
                Product Screenshot
              </p>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                Replace this placeholder with your actual product interface.
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
