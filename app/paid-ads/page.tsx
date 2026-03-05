import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Healthcare Paid Ads (Google & Meta) | Omulus.AI",
  description: "Google and Meta advertising campaigns optimized for healthcare — qualified leads, not just clicks.",
};

export default function PaidAdsPage() {
  return (
    <ServicePageTemplate
      title="Paid Ads for Healthcare"
      subtitle="Google & Meta Advertising"
      description="Google and Meta campaigns built specifically for medical practices — driving qualified patient leads, not just website traffic."
      benefits={[
        "Google Search and Display campaigns",
        "Meta (Facebook & Instagram) ads",
        "Healthcare-compliant ad copy",
        "Landing page creation and A/B testing",
        "Conversion tracking and attribution",
        "Call tracking setup",
        "Monthly reporting and optimization",
        "Dedicated media buyer",
      ]}
    />
  );
}
