import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { VideosSection } from "@/components/sections/VideosSection";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { CTASection } from "@/components/sections/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <section id="pitch-deck">
        <VideosSection />
      </section>
      <section id="problema">
        <ProblemSection />
      </section>
      <section id="solucao">
        <SolutionSection />
      </section>
      <section id="diferenciais">
        <DifferentialsSection />
      </section>
      <MetricsSection />
      <section id="contato">
        <CTASection />
      </section>
      <Footer />
    </main>
  );
};

export default Index;
