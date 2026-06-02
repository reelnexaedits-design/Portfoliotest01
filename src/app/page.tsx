import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HorizontalShowcase } from "@/components/sections/HorizontalShowcase";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { CTASection } from "@/components/sections/CTASection";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { FloatingNav } from "@/components/ui/FloatingNav";

export default function HomePage() {
  return (
    <main className="page-wrapper">
      <ScrollProgressBar />
      <FloatingNav />
      <Navbar />
      <div id="hero"><HeroSection /></div>
      <MarqueeSection />
      <div id="about"><AboutSection /></div>
      <div id="projects"><FeaturedProjects /></div>
      <HorizontalShowcase />
      <div id="services"><ServicesSection /></div>
      <div id="testimonials"><TestimonialsSection /></div>
      <div id="pricing"><PricingSection /></div>
      <div id="contact"><CTASection /></div>
      <Footer />
    </main>
  );
}
