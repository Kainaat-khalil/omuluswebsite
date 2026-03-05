import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility Statement | Omulus",
  description:
    "Omulus AI is committed to making its website accessible to all users, including those with disabilities.",
};

export default function AccessibilityPage() {
  return (
    <div className="pt-[72px] bg-white min-h-screen">
      <div className="gradient-bg py-16">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Accessibility Statement
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Our commitment to digital accessibility for all users.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto legal-content space-y-2">
          <h2>Our Commitment</h2>
          <p>
            Omulus AI is committed to ensuring digital accessibility for people
            with disabilities. We continually improve the user experience for
            everyone and apply relevant accessibility standards.
          </p>

          <h2>Standards We Follow</h2>
          <p>
            We aim to conform to the Web Content Accessibility Guidelines (WCAG)
            2.1, Level AA, published by the World Wide Web Consortium (W3C).
            These guidelines explain how to make web content more accessible to
            people with disabilities.
          </p>

          <h2>Measures We Take</h2>
          <ul>
            <li>Including accessibility as part of our website design process</li>
            <li>Using semantic HTML and ARIA landmarks throughout the Site</li>
            <li>Ensuring sufficient color contrast ratios for text and UI elements</li>
            <li>Providing text alternatives for non-text content</li>
            <li>Making all functionality available from a keyboard</li>
            <li>Avoiding content that may cause seizures or physical reactions</li>
          </ul>

          <h2>Known Limitations</h2>
          <p>
            Despite our best efforts, some content or features may not yet fully
            meet accessibility standards. We are actively working to address any
            gaps and welcome your feedback.
          </p>

          <h2>Feedback &amp; Contact</h2>
          <p>
            If you encounter any accessibility barriers on our Site, or if you
            need assistance accessing any part of our content, please contact us:
          </p>
          <div className="compliance-box">
            <h3>Accessibility Contact</h3>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:support@omulus.ai">support@omulus.ai</a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a href="tel:8001234567">(800) 123-4567</a>
              </li>
              <li>
                <strong>Address:</strong> 123 Maple Street Apt 4B, Anytown, CA
                90210, USA
              </li>
            </ul>
          </div>

          <p className="text-sm text-gray-400 pt-8 border-t border-gray-100">
            This statement was last reviewed on March 1, 2026.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="container-custom flex flex-wrap gap-6 text-sm">
          <Link href="/privacy-policy" className="text-[#146EF5] hover:underline font-medium">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="text-gray-500 hover:text-[#146EF5] transition-colors">
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </div>
  );
}
