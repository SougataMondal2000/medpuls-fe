import LandingNav from "@/components/landing/LandingNav";
import Hero from "@/components/landing/Hero";
import IntroStrip from "@/components/landing/IntroStrip";
import About from "@/components/landing/About";
import Features from "@/components/landing/Features";
import Benefits from "@/components/landing/Benefits";
import DemoCta from "@/components/landing/DemoCta";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white font-sans text-slate-900">
      <LandingNav />
      <Hero />
      <IntroStrip />
      <About />
      <Features />
      <Benefits />
      <DemoCta />
      <Footer />
    </main>
  );
}
