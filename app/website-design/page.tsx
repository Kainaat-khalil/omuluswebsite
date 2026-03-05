import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Healthcare Website Design | Omulus.AI",
  description: "High-converting, HIPAA-compliant medical practice websites built to turn visitors into patients.",
};

export default function WebsiteDesignPage() {
  return (
    <ServicePageTemplate
      title="Healthcare Website Design"
      subtitle="Website Design"
      description="High-converting, HIPAA-compliant practice websites that build trust, rank on Google, and turn visitors into booked patients."
      benefits={[
        "Custom designs tailored to your specialty",
        "HIPAA-compliant patient intake forms",
        "Mobile-first responsive layouts",
        "SEO-optimized page structure",
        "Speed-optimized for Core Web Vitals",
        "Integrated appointment booking",
        "Conversion rate optimization built-in",
        "Ongoing maintenance and updates",
      ]}
    />
  );
}
