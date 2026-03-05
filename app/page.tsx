import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ResultsSection from "@/components/home/ResultsSection";
import ProblemSolutionSection from "@/components/home/ProblemSolutionSection";
import MarketingServicesSection from "@/components/home/MarketingServicesSection";
import PlatformFeaturesSection from "@/components/home/PlatformFeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ApproachSection from "@/components/home/ApproachSection";
import DemoSection from "@/components/home/DemoSection";

export const metadata: Metadata = {
  title: "Marketing Agency For Healthcare | Medical Marketing | Omulus.AI",
  description:
    "Marketing services + practice management software that drive qualified leads and expand office capacity. The growth partner for medical practices.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ResultsSection />
      <ProblemSolutionSection />
      <MarketingServicesSection />
      <PlatformFeaturesSection />
      <TestimonialsSection />
      <ApproachSection />
      <DemoSection />
    </>
  );
}
