import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import CareerTestCTA from "@/components/CareerTestCTA";
import CareerSimulator from "@/components/CareerSimulator";
import About from "@/components/About";
import Science from "@/components/Science";
import Expertise from "@/components/Expertise";
import WhyPtiros from "@/components/WhyPtiros";
import Statistics from "@/components/Statistics";
import Contact from "@/components/Contact";
import LandingWingsMotion from "@/components/LandingWingsMotion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-mesh min-h-screen overflow-x-clip text-text">
      <Navbar />

      {/* 1. Hero Welcome Section */}
      <Hero />

      {/* 2. Quick Credibility Proof Bar */}
      <Stats />

      {/* 3. Free Cognitive Discovery Quest (Quiz) */}
      <CareerTestCTA />

      {/* 4. Interactive Workplace Simulator Preview Console */}
      <CareerSimulator />

      {/* 5. About PTIROS + NEP 2020 */}
      <About />

      {/* 6. The Science Behind PTIROS */}
      <Science />

      {/* 7. Our Areas of Expertise */}
      <Expertise />

      {/* 8. Why PTIROS (3 Pillars & Comparison Table) */}
      <WhyPtiros />

      {/* 9. Critical Student Statistics (73% / 93% / 80% / 90%) */}
      <Statistics />

      {/* 10. Direct Contact & Consultation Form */}
      <Contact />

      {/* 11 & 12. Dedicated Platform Wings + Grand CTA */}
      <LandingWingsMotion />

      <Footer />
    </main>
  );
}
