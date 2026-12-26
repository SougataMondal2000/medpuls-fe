import SectionLabel from "@/components/landing/SectionLabel";
import FeatureCard from "@/components/landing/FeatureCard";
import featuresJSON from "@/components/landing/featuresJSON";

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 bg-[#f6faf7] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mb-12 max-w-3xl">
          <SectionLabel>Platform features</SectionLabel>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Everything your practice needs.
            <span className="text-emerald-700"> All in one place.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
            Explore the tools designed to simplify patient management,
            prescriptions, medicine organization and the everyday
            responsibilities of healthcare professionals.
          </p>
        </div>

        {/* Alternating Features */}
        <div className="divide-y divide-emerald-900/10">
          {featuresJSON.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
