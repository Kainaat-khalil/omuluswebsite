import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Practice Automation | Omulus.AI",
  description: "Set-and-forget workflows that follow up, book, and communicate with patients automatically — without manual work.",
};

export default function AutomationPage() {
  return (
    <ServicePageTemplate
      title="Practice Automation"
      subtitle="Marketing & CRM Automation"
      description="Replace manual follow-up, intake, and scheduling with intelligent automation workflows — so your team focuses on patient care, not admin tasks."
      benefits={[
        "Missed call auto-text and voicemail response",
        "New lead instant response (SMS + email)",
        "Appointment reminder sequences",
        "Re-engagement drip campaigns",
        "Intake form and paperwork automation",
        "Lead tagging and pipeline stage workflows",
        "Custom trigger-based automation builder",
        "Two-way SMS and email automation",
      ]}
    />
  );
}
