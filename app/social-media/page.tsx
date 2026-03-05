import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Social Media Marketing for Healthcare | Omulus.AI",
  description: "Facebook and Instagram marketing campaigns that build trust, grow your audience, and drive patient appointments.",
};

export default function SocialMediaPage() {
  return (
    <ServicePageTemplate
      title="Social Media Marketing"
      subtitle="Facebook & Instagram"
      description="Build your practice's online presence with engaging, compliant social media content that drives appointments and builds patient trust."
      benefits={[
        "Facebook and Instagram content creation",
        "Paid social ad campaigns",
        "Community management and replies",
        "Reputation management",
        "Monthly content calendar",
        "Patient-facing brand positioning",
        "Story and Reel production",
        "Analytics and performance reports",
      ]}
    />
  );
}
