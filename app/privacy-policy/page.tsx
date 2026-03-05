import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Omulus",
  description:
    "Omulus AI Privacy Policy — learn how we collect, use, protect, and share your personal information, including our A2P SMS messaging data practices.",
};

export default function PrivacyPolicyPage() {
  const effectiveDate = "January 12, 2026";
  const companyName = "Omulus AI, LLC";
  const companyAddress = "123 Maple Street Apt 4B, Anytown, CA 90210, USA";
  const supportEmail = "support@omulus.ai";
  const supportPhone = "(800) 123-4567";

  return (
    <div className="pt-[72px] bg-white min-h-screen">
      {/* Header */}
      <div className="gradient-bg py-16">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            How we collect, use, and protect your personal information.
          </p>
        </div>
      </div>

      {/* Meta bar */}
      <div className="bg-gray-50 border-b border-gray-200 py-4">
        <div className="container-custom flex flex-wrap gap-6 text-sm text-gray-500">
          <span>
            <strong className="text-gray-700">Effective Date:</strong>{" "}
            {effectiveDate}
          </span>
          <span>
            <strong className="text-gray-700">Company:</strong> {companyName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto legal-content space-y-2">
          <p>
            This Privacy Policy describes how <strong>{companyName}</strong>{" "}
            (&ldquo;Omulus,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;) collects, uses, discloses, and safeguards
            information about you when you visit our website at{" "}
            <a href="https://omulus.ai">omulus.ai</a> or use our services.
            Please read this policy carefully. By using our Site or services,
            you agree to the practices described herein.
          </p>

          <h2>1. Definitions</h2>
          <ul>
            <li>
              <strong>&ldquo;You&rdquo; / &ldquo;User&rdquo;</strong> — any
              individual or legal entity accessing our Site or services
            </li>
            <li>
              <strong>&ldquo;Personal Data&rdquo;</strong> — any information
              that identifies or can be used to identify you, as defined under
              applicable laws including GDPR and CCPA
            </li>
            <li>
              <strong>&ldquo;Service&rdquo;</strong> — the Omulus AI website
              (omulus.ai) and all associated software, tools, and marketing
              services
            </li>
          </ul>

          <h2>2. Information We Collect</h2>
          <p>We may collect the following categories of personal information:</p>
          <h3>Information You Provide Directly</h3>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number (including mobile number for SMS communications)</li>
            <li>Mailing address</li>
            <li>Practice or business name</li>
            <li>Medical specialty</li>
            <li>Any other information you voluntarily submit through forms or communications</li>
          </ul>
          <h3>Information Collected Automatically</h3>
          <ul>
            <li>IP address and browser type</li>
            <li>Pages visited and time spent on pages</li>
            <li>Referring URLs</li>
            <li>Device type and operating system</li>
            <li>Cookie and session data</li>
          </ul>
          <h3>Information from Third Parties</h3>
          <p>
            We may receive information about you from advertising platforms
            (Google, Meta), CRM integrations, or analytics providers in
            connection with our services.
          </p>

          <h2>3. How We Use Your Information</h2>
          <p>We use the personal information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and fulfill service requests</li>
            <li>Schedule and confirm consultations and demos</li>
            <li>Send transactional communications (receipts, account notices)</li>
            <li>Deliver marketing and promotional content (if you have consented)</li>
            <li>Send SMS/text messages as described in our Terms and Conditions</li>
            <li>Improve our website and services through analytics</li>
            <li>Comply with legal obligations</li>
            <li>Protect against fraud, abuse, and security threats</li>
          </ul>

          <h2>4. A2P SMS Messaging &amp; Consent</h2>
          <div className="compliance-box">
            <h3>SMS Data Practices</h3>
            <p>
              Omulus AI complies with all applicable A2P (Application-to-Person)
              10DLC regulations for commercial text messaging. We obtain{" "}
              <strong>explicit prior express written consent</strong> before
              sending any promotional SMS messages to your mobile phone number.
            </p>
            <p>
              By providing your phone number and checking the SMS consent
              checkbox on our forms, you consent to receive text messages from
              Omulus AI. <strong>Consent to receive marketing messages is not
              required as a condition of purchasing any goods or services.</strong>
            </p>
            <p>
              You may opt out at any time by replying <strong>STOP</strong> to
              any message. You will receive a confirmation and will receive no
              further messages unless you re-subscribe. Reply{" "}
              <strong>HELP</strong> for assistance. Message and data rates may
              apply. Carriers are not liable for delayed or undelivered messages.
              You must be 18 or older to opt in.
            </p>
          </div>
          <p>
            <strong>
              Omulus AI will not sell, rent, or share your mobile phone number
              with third parties for their own marketing purposes.
            </strong>{" "}
            Mobile opt-in data and consent information will not be shared with
            any third parties.
          </p>

          <h2>5. How We Share Your Information</h2>
          <p>
            We do not sell your personal information. We may share your
            information with:
          </p>
          <ul>
            <li>
              <strong>Service providers</strong> — trusted third parties who
              assist in operating our website, processing payments, delivering
              emails or SMS, or providing analytics (these parties are
              contractually obligated to protect your data)
            </li>
            <li>
              <strong>Legal authorities</strong> — when required by law, court
              order, or governmental authority
            </li>
            <li>
              <strong>Business transfers</strong> — in connection with a merger,
              acquisition, or sale of assets, your information may be
              transferred as part of that transaction
            </li>
          </ul>

          <h2>6. Cookies &amp; Tracking Technologies</h2>
          <p>
            We use cookies, pixels, and similar tracking technologies to enhance
            your experience on our Site. These may include:
          </p>
          <ul>
            <li>Google Analytics for website traffic analysis</li>
            <li>Google Tag Manager for marketing tag management</li>
            <li>Meta (Facebook) Pixel for advertising attribution</li>
            <li>Session storage for referrer tracking</li>
          </ul>
          <p>
            You may control cookie preferences through your browser settings.
            Disabling cookies may affect certain features of the Site.
          </p>

          <h2>7. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            personal information from unauthorized access, disclosure,
            alteration, or destruction. These measures include SSL/TLS
            encryption, access controls, and regular security assessments.
          </p>
          <p>
            However, no method of transmission over the Internet or electronic
            storage is 100% secure. We cannot guarantee absolute security and
            encourage you to take precautions when sharing personal information
            online.
          </p>

          <h2>8. Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to
            fulfill the purposes outlined in this Privacy Policy, to comply with
            legal obligations, resolve disputes, and enforce our agreements.
            When personal data is no longer required, we securely delete or
            anonymize it.
          </p>

          <h2>9. Children&apos;s Privacy</h2>
          <p>
            Our Site and services are not directed to individuals under the age
            of 13. We do not knowingly collect personal information from children
            under 13. If we become aware that we have collected personal data
            from a child without parental consent, we will take steps to delete
            that information promptly.
          </p>
          <p>
            For users in the European Union, we comply with GDPR&apos;s
            threshold of 16 years of age for digital consent where applicable.
          </p>

          <h2>10. Your Rights &amp; Choices</h2>
          <p>
            Depending on your location and applicable law, you may have the
            following rights regarding your personal information:
          </p>
          <ul>
            <li>
              <strong>Right to Access</strong> — Request a copy of the personal
              data we hold about you
            </li>
            <li>
              <strong>Right to Correction</strong> — Request correction of
              inaccurate or incomplete data
            </li>
            <li>
              <strong>Right to Deletion</strong> — Request deletion of your
              personal data, subject to legal exceptions
            </li>
            <li>
              <strong>Right to Opt-Out</strong> — Opt out of marketing
              communications at any time (reply STOP to SMS; use the unsubscribe
              link in emails)
            </li>
            <li>
              <strong>Right to Non-Discrimination</strong> — We will not
              discriminate against you for exercising your privacy rights
            </li>
          </ul>
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          </p>

          <h2>11. California Privacy Rights (CCPA)</h2>
          <p>
            If you are a California resident, you have additional rights under
            the California Consumer Privacy Act (CCPA), including the right to:
          </p>
          <ul>
            <li>Know what categories of personal information we collect</li>
            <li>Know whether your personal information is sold or disclosed</li>
            <li>Opt out of the sale of your personal information</li>
            <li>Request deletion of your personal information</li>
            <li>Non-discrimination for exercising your CCPA rights</li>
          </ul>
          <p>
            Omulus AI does not sell personal information as defined under the
            CCPA. To submit a verifiable consumer request, contact us at{" "}
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          </p>

          <h2>12. Third-Party Links</h2>
          <p>
            Our Site may contain links to third-party websites. We are not
            responsible for the privacy practices or content of those sites. We
            encourage you to review the privacy policies of any third-party
            sites you visit.
          </p>

          <h2>13. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, technology, legal requirements, or other
            factors. We will post the updated policy on this page with a revised
            effective date. Your continued use of the Site after changes are
            posted constitutes your acceptance of the updated policy.
          </p>

          <h2>14. Contact Us</h2>
          <p>
            If you have questions, concerns, or requests related to this Privacy
            Policy, please contact us:
          </p>
          <div className="compliance-box">
            <h3>{companyName} — Privacy Team</h3>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a href={`tel:${supportPhone.replace(/[^0-9]/g, "")}`}>
                  {supportPhone}
                </a>
              </li>
              <li>
                <strong>Address:</strong> {companyAddress}
              </li>
            </ul>
          </div>

          <p className="text-sm text-gray-400 pt-8 border-t border-gray-100">
            © {new Date().getFullYear()} {companyName}. All rights reserved.
            This Privacy Policy is effective as of {effectiveDate}.
          </p>
        </div>
      </div>

      {/* Bottom links */}
      <div className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="container-custom flex flex-wrap gap-6 text-sm">
          <Link
            href="/privacy-policy"
            className="text-[#146EF5] hover:underline font-medium"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="text-gray-500 hover:text-[#146EF5] transition-colors"
          >
            Terms &amp; Conditions
          </Link>
          <a
            href={`mailto:${supportEmail}`}
            className="text-gray-500 hover:text-[#146EF5] transition-colors"
          >
            {supportEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
