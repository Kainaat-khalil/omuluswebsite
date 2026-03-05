import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Healthcare SEO Services | Omulus.AI",
  description: "Dominate local search rankings and capture high-intent patients searching for your medical specialty.",
};

export default function SEOPage() {
  return (
    <ServicePageTemplate
      title="SEO for Healthcare Practices"
      subtitle="Search Engine Optimization"
      description="Dominate local search rankings and capture patients who are actively searching for your specialty — right when they need you most."
      benefits={[
        "Local SEO and Google Business Profile optimization",
        "Healthcare-specific keyword research",
        "On-page SEO and technical audits",
        "Content strategy and blog creation",
        "Link building and authority building",
        "Schema markup implementation",
        "Monthly ranking reports",
        "Competitor gap analysis",
      ]}
    />
  );
}
