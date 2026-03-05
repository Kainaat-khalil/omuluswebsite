import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Email Marketing for Healthcare | Omulus.AI",
  description: "Automated email nurture sequences and newsletters that re-engage leads and retain existing patients.",
};

export default function EmailMarketingPage() {
  return (
    <ServicePageTemplate
      title="Email Marketing & Automation"
      subtitle="Email Marketing"
      description="Automated nurture sequences, newsletters, and re-engagement campaigns that keep your practice top of mind and bring patients back."
      benefits={[
        "Automated lead nurture email sequences",
        "Monthly newsletters and announcements",
        "Post-appointment follow-up sequences",
        "Reactivation campaigns for past patients",
        "A/B testing for subject lines and content",
        "HIPAA-compliant email practices",
        "List segmentation and targeting",
        "Detailed open and click-through reporting",
      ]}
    />
  );
}
