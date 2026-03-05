import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Omulus",
  description:
    "Read the Terms and Conditions for Omulus AI, including SMS messaging terms, A2P compliance disclosures, opt-out instructions, and your rights as a user.",
};

export default function TermsPage() {
  const effectiveDate = "January 12, 2026";
  const lastUpdated = "March 1, 2026";
  const companyName = "Omulus AI, LLC";
  const companyAddress = "123 Maple Street Apt 4B, Anytown, CA 90210, USA";
  const supportEmail = "support@omulus.ai";
  const supportPhone = "(800) 123-4567";
  const siteUrl = "https://omulus.ai";
  const privacyUrl = "/privacy-policy";

  return (
    <div className="pt-[72px] bg-white min-h-screen">
      {/* Page Header */}
      <div className="gradient-bg py-16">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Please read these terms carefully before using our website or
            services.
          </p>
        </div>
      </div>

      {/* Meta Info Bar */}
      <div className="bg-gray-50 border-b border-gray-200 py-4">
        <div className="container-custom flex flex-wrap gap-6 text-sm text-gray-500">
          <span>
            <strong className="text-gray-700">Effective Date:</strong>{" "}
            {effectiveDate}
          </span>
          <span>
            <strong className="text-gray-700">Last Updated:</strong>{" "}
            {lastUpdated}
          </span>
          <span>
            <strong className="text-gray-700">Company:</strong> {companyName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          {/* Table of Contents */}
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 mb-12">
            <h2 className="text-base font-bold text-gray-900 mb-4">
              Table of Contents
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#146EF5]">
              {[
                "Acceptance of Terms",
                "Services Description",
                "SMS/Text Messaging Terms (A2P Compliance)",
                "User Responsibilities",
                "Prohibited Use",
                "Payment &amp; Subscriptions",
                "Intellectual Property",
                "Disclaimer of Warranties",
                "Limitation of Liability",
                "Termination",
                "Governing Law",
                "Changes to These Terms",
                "Contact Information",
              ].map((item, i) => (
                <li key={item}>
                  <a
                    href={`#section-${i + 1}`}
                    className="hover:underline"
                    dangerouslySetInnerHTML={{ __html: `${i + 1}. ${item}` }}
                  />
                </li>
              ))}
            </ol>
          </div>

          <div className="legal-content space-y-2">
            {/* Intro */}
            <p>
              These Terms and Conditions (&ldquo;Terms&rdquo;) govern your
              access to and use of the website located at{" "}
              <a href={siteUrl}>{siteUrl}</a> (the &ldquo;Site&rdquo;) and all
              related services provided by <strong>{companyName}</strong>{" "}
              (&ldquo;Omulus,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;). By accessing or using our Site or services,
              you agree to be bound by these Terms. If you do not agree, please
              do not use our Site or services.
            </p>

            {/* ─── SECTION 1 ─── */}
            <h2 id="section-1">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Site, you confirm that you are at least
              18 years of age, have read and understood these Terms, and agree
              to be legally bound by them. If you are accessing the Site on
              behalf of a business or entity, you represent that you have
              authority to bind that entity to these Terms.
            </p>
            <p>
              Omulus reserves the right to update or modify these Terms at any
              time. We will notify you of material changes by updating the
              &ldquo;Last Updated&rdquo; date above. Your continued use of the
              Site after any changes constitutes your acceptance of the revised
              Terms.
            </p>

            {/* ─── SECTION 2 ─── */}
            <h2 id="section-2">2. Services Description</h2>
            <p>
              Omulus AI provides a suite of healthcare marketing and practice
              management solutions, including but not limited to:
            </p>
            <ul>
              <li>Digital advertising (Google Ads, Meta Ads)</li>
              <li>Search engine optimization (SEO)</li>
              <li>Social media marketing</li>
              <li>Website design and development</li>
              <li>Email and SMS marketing automation</li>
              <li>CRM and lead management software</li>
              <li>Appointment scheduling and calendar tools</li>
              <li>Real-time analytics and reporting</li>
              <li>Two-way calling, texting, and email communication</li>
            </ul>
            <p>
              Omulus reserves the right to modify, suspend, or discontinue any
              aspect of its services at any time with reasonable notice.
            </p>

            {/* ─── SECTION 3 — SMS / A2P COMPLIANCE ─── */}
            <h2 id="section-3">3. SMS/Text Messaging Terms (A2P Compliance)</h2>

            <div className="compliance-box">
              <h3>Important Notice Regarding SMS Communications</h3>
              <p>
                This section contains legally required disclosures regarding
                Omulus AI&apos;s use of Application-to-Person (A2P) SMS
                messaging. Please read this section carefully. By providing your
                mobile phone number and opting in to receive text messages, you
                agree to the terms set out below.
              </p>
            </div>

            {/* 3A — Use Cases */}
            <h3>A. Description of SMS Use Cases</h3>
            <p>
              Omulus AI may send you SMS/text messages for the following
              purposes:
            </p>
            <ul>
              <li>
                <strong>Appointment confirmations and reminders</strong> — We
                may send automated texts confirming scheduled consultations,
                demo sessions, or follow-up appointments, as well as reminders
                prior to those events.
              </li>
              <li>
                <strong>Service and account updates</strong> — We may notify you
                of important updates related to your account, onboarding steps,
                platform status, or changes to your services.
              </li>
              <li>
                <strong>Customer support follow-ups</strong> — After you contact
                our support team, we may follow up via SMS to confirm issue
                resolution or provide assistance.
              </li>
              <li>
                <strong>Lead and intake communications</strong> — If you submit
                an inquiry through our website or partner forms, we may contact
                you via SMS to respond to your inquiry or gather additional
                information.
              </li>
              <li>
                <strong>Marketing and promotional messages</strong> — If you
                have expressly opted in to receive marketing communications, we
                may send promotional messages about Omulus AI services, special
                offers, educational content, or industry updates. Promotional
                messages are only sent to users who have provided explicit
                consent.
              </li>
            </ul>

            {/* 3B — Consent */}
            <h3>B. Opt-In / Consent</h3>
            <p>
              You will only receive SMS messages from Omulus AI if you have
              provided prior express written consent through one of the following
              methods:
            </p>
            <ul>
              <li>
                Checking a clearly labeled SMS consent checkbox on a web form
                (e.g., our &ldquo;Book a Demo&rdquo; form or contact form)
              </li>
              <li>
                Submitting written consent during an onboarding or intake process
              </li>
              <li>
                Texting a keyword opt-in phrase to an Omulus SMS short code or
                long code
              </li>
            </ul>
            <div className="highlight-box">
              <p className="font-semibold text-gray-800 mb-1">
                Consent is not a condition of purchase.
              </p>
              <p className="text-sm text-gray-600">
                Your consent to receive SMS/text messages is not required as a
                condition of purchasing, subscribing to, or receiving any goods
                or services from Omulus AI. You may opt out at any time (see
                Section 3C below).
              </p>
            </div>
            <p>
              Message frequency varies depending on your account activity,
              engagement level, and the services you have subscribed to.
            </p>

            {/* 3C — Opt-out */}
            <h3>C. Opt-Out Instructions</h3>
            <div className="compliance-box">
              <h3>How to Stop Receiving SMS Messages</h3>
              <p>
                You may opt out of receiving SMS/text messages from Omulus AI at
                any time using either of the following methods:
              </p>
              <ul>
                <li>
                  <strong>Reply STOP</strong> — Text the word{" "}
                  <strong>STOP</strong> to the number from which you received
                  the message. After we receive your STOP request, we will send
                  you a one-time confirmation message acknowledging your
                  opt-out, and you will receive no further SMS messages from
                  that messaging program unless you choose to re-subscribe.
                </li>
                <li>
                  <strong>Reply HELP</strong> — Text the word{" "}
                  <strong>HELP</strong> to receive assistance with the messaging
                  program, including support contact information.
                </li>
                <li>
                  <strong>Contact us directly</strong> — Email us at{" "}
                  <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or call{" "}
                  <a href={`tel:${supportPhone.replace(/[^0-9]/g, "")}`}>
                    {supportPhone}
                  </a>{" "}
                  to request removal from our SMS communications list.
                </li>
              </ul>
            </div>

            {/* 3D — Rates */}
            <h3>D. Message &amp; Data Rates Disclosure</h3>
            <div className="highlight-box">
              <p className="font-semibold text-gray-800">
                Message and data rates may apply.
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Standard message and data rates charged by your mobile carrier
                may apply to SMS messages you send and receive from Omulus AI.
                Omulus AI is not responsible for any charges imposed by your
                mobile carrier. Please contact your carrier if you have
                questions about your plan&apos;s messaging rates.
              </p>
            </div>

            {/* 3E — Carrier Disclaimer */}
            <h3>E. Carrier Liability Disclaimer</h3>
            <div className="highlight-box">
              <p className="font-semibold text-gray-800">
                Carriers are not liable for delayed or undelivered messages.
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Wireless carriers (including but not limited to AT&amp;T,
                Verizon, T-Mobile, Sprint, and others) are not responsible for
                any SMS messages that are delayed, not delivered, or delivered
                to the wrong recipient due to network issues, phone number
                changes, or any other technical factors outside of Omulus
                AI&apos;s control. Omulus AI shall not be held liable for
                delivery failures caused by carrier issues.
              </p>
            </div>

            {/* 3F — Age Restriction */}
            <h3>F. Age Restriction</h3>
            <div className="highlight-box">
              <p className="font-semibold text-gray-800">18+ Requirement</p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>
                  You must be at least 18 years old to opt in to receive SMS
                  messages from Omulus AI.
                </strong>{" "}
                By providing your mobile phone number and consenting to receive
                text messages, you confirm that you are 18 years of age or
                older. We do not knowingly send marketing SMS messages to
                individuals under the age of 18.
              </p>
            </div>

            {/* 3G — Support */}
            <h3>G. SMS Support Contact</h3>
            <p>
              If you need help with our SMS messaging program, please contact us
              using any of the following methods:
            </p>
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
                <strong>Mailing Address:</strong> {companyAddress}
              </li>
              <li>
                <strong>Text HELP</strong> to receive support information via
                SMS
              </li>
            </ul>

            {/* 3H — Privacy */}
            <h3>H. Privacy Policy</h3>
            <p>
              Our collection, use, and protection of the personal information
              you share with us — including your mobile phone number — is
              governed by our Privacy Policy. For more information on how we
              collect and use data, please see our{" "}
              <Link href={privacyUrl} className="text-[#146EF5] underline font-semibold">
                Privacy Policy
              </Link>
              .
            </p>
            <p>
              We will not sell, rent, or share your mobile phone number with
              third parties for their own marketing purposes.
            </p>

            {/* ─── SECTION 4 ─── */}
            <h2 id="section-4">4. User Responsibilities</h2>
            <p>
              By using the Site and our services, you agree that you will:
            </p>
            <ul>
              <li>
                Provide accurate, current, and complete information when
                submitting forms or creating an account
              </li>
              <li>
                Maintain the confidentiality of any account credentials and
                notify us immediately of unauthorized access
              </li>
              <li>
                Use our services only for lawful purposes and in compliance with
                all applicable federal, state, and local laws
              </li>
              <li>
                Not impersonate any person or entity or misrepresent your
                affiliation
              </li>
              <li>
                Not engage in any conduct that interferes with or disrupts the
                integrity or performance of the Site or services
              </li>
            </ul>

            {/* ─── SECTION 5 ─── */}
            <h2 id="section-5">5. Prohibited Use</h2>
            <p>You agree not to use the Site or our services to:</p>
            <ul>
              <li>
                Violate any applicable laws, regulations, or third-party rights
              </li>
              <li>
                Upload or transmit viruses, malware, or any other malicious code
              </li>
              <li>
                Attempt to gain unauthorized access to any portion of the Site
                or our systems
              </li>
              <li>
                Harvest or collect personally identifiable information from other
                users without their consent
              </li>
              <li>
                Use the services to send unsolicited communications (spam) to
                any third parties
              </li>
              <li>
                Reproduce, duplicate, copy, sell, or resell any part of the Site
                without express written permission
              </li>
              <li>
                Remove or modify any copyright, trademark, or other proprietary
                notices on any content from the Site
              </li>
              <li>
                Use any automated tools (bots, scrapers, crawlers) to access the
                Site without our prior written consent
              </li>
            </ul>

            {/* ─── SECTION 6 ─── */}
            <h2 id="section-6">6. Payment &amp; Subscriptions</h2>
            <p>
              Certain services offered by Omulus AI require payment or a
              subscription. By enrolling in a paid service, you agree to pay all
              fees associated with the selected plan as described at the time of
              purchase.
            </p>
            <ul>
              <li>
                All fees are billed in U.S. dollars unless otherwise stated
              </li>
              <li>
                Subscription fees are billed on a recurring basis (monthly or
                annually) as selected during enrollment
              </li>
              <li>
                You authorize Omulus AI to charge your payment method on file
                for all applicable fees
              </li>
              <li>
                Omulus AI reserves the right to modify pricing with 30 days'
                advance notice to active subscribers
              </li>
              <li>
                Refunds are issued at Omulus AI's sole discretion and in
                accordance with the terms of the applicable service agreement
              </li>
            </ul>

            {/* ─── SECTION 7 ─── */}
            <h2 id="section-7">7. Intellectual Property</h2>
            <p>
              All content on the Site — including but not limited to text,
              graphics, logos, icons, images, audio clips, digital downloads,
              data compilations, and software — is the property of{" "}
              {companyName} or its content suppliers and is protected by U.S.
              and international copyright, trademark, and other intellectual
              property laws.
            </p>
            <p>
              You are granted a limited, non-exclusive, non-transferable license
              to access and use the Site for personal, non-commercial purposes
              only. This license does not include the right to:
            </p>
            <ul>
              <li>Reproduce, republish, or redistribute any content</li>
              <li>Modify or create derivative works from the content</li>
              <li>Use the content for commercial purposes</li>
              <li>
                Mirror the Site or any of its content on another server or
                platform
              </li>
            </ul>
            <p>
              Downloading, redistributing, or using before-and-after photographs
              or client results from our Site without prior written permission is
              strictly prohibited.
            </p>

            {/* ─── SECTION 8 ─── */}
            <h2 id="section-8">8. Disclaimer of Warranties</h2>
            <p>
              THE SITE AND ALL SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND
              &ldquo;AS AVAILABLE&rdquo; WITHOUT ANY WARRANTIES OF ANY KIND,
              EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED
              WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
              AND NON-INFRINGEMENT.
            </p>
            <p>
              Omulus AI does not warrant that the Site will be uninterrupted,
              error-free, or free of viruses or other harmful components. Any
              information provided on the Site is for general informational
              purposes only and does not constitute professional medical, legal,
              or financial advice.
            </p>
            <p>
              Any before-and-after images or results testimonials are for
              illustrative purposes only and do not guarantee similar results for
              all clients. Results vary based on individual practice
              circumstances, competition, market conditions, and other factors
              outside our control.
            </p>

            {/* ─── SECTION 9 ─── */}
            <h2 id="section-9">9. Limitation of Liability</h2>
            <p>
              TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, OMULUS AI,
              ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, AND LICENSORS SHALL
              NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
              CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES — INCLUDING LOST
              PROFITS, LOSS OF DATA, LOSS OF GOODWILL, OR SERVICE INTERRUPTIONS
              — ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF, OR INABILITY
              TO USE, THE SITE OR OUR SERVICES, EVEN IF OMULUS AI HAS BEEN
              ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
            </p>
            <p>
              IN NO EVENT SHALL OMULUS AI&apos;S TOTAL LIABILITY TO YOU FOR ALL
              CLAIMS EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID TO OMULUS AI
              IN THE SIX (6) MONTHS PRECEDING THE CLAIM, OR (B) ONE HUNDRED
              U.S. DOLLARS ($100).
            </p>

            {/* ─── SECTION 10 ─── */}
            <h2 id="section-10">10. Termination</h2>
            <p>
              Omulus AI reserves the right to suspend or terminate your access
              to the Site and services, at our sole discretion, with or without
              notice, for conduct that we believe violates these Terms, is
              harmful to other users, or is otherwise objectionable or
              unlawful.
            </p>
            <p>
              Upon termination, all licenses and rights granted to you in these
              Terms will immediately cease. Provisions that by their nature
              should survive termination — including intellectual property,
              disclaimers, indemnification, and limitations of liability — shall
              survive.
            </p>

            {/* ─── SECTION 11 ─── */}
            <h2 id="section-11">11. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of the State of California, without regard to its conflict
              of law principles. You agree to submit to the exclusive
              jurisdiction of the state and federal courts located in California
              for the resolution of any disputes arising out of or related to
              these Terms or your use of the Site.
            </p>

            {/* ─── SECTION 12 ─── */}
            <h2 id="section-12">12. Changes to These Terms</h2>
            <p>
              Omulus AI may revise and update these Terms from time to time at
              our sole discretion. All changes are effective when we post them,
              and they apply to all access to and use of the Site thereafter.
              Your continued use of the Site following the posting of revised
              Terms means you accept and agree to the changes.
            </p>
            <p>
              We encourage you to review these Terms periodically to stay
              informed of any updates. The &ldquo;Last Updated&rdquo; date at
              the top of this page indicates when the Terms were most recently
              revised.
            </p>

            {/* ─── SECTION 13 ─── */}
            <h2 id="section-13">13. Contact Information</h2>
            <p>
              If you have any questions, concerns, or requests regarding these
              Terms and Conditions, please contact us:
            </p>
            <div className="compliance-box">
              <h3>Omulus AI — Legal &amp; Compliance</h3>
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
                  <strong>Mailing Address:</strong> {companyAddress}
                </li>
              </ul>
            </div>

            <p className="text-sm text-gray-400 pt-8 border-t border-gray-100">
              © {new Date().getFullYear()} {companyName}. All rights reserved.
              These Terms and Conditions were last updated on {lastUpdated}.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="container-custom flex flex-wrap gap-6 text-sm">
          <Link href="/privacy-policy" className="text-[#146EF5] hover:underline font-medium">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="text-gray-500 hover:text-[#146EF5] transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link href="/accessibility-statement" className="text-gray-500 hover:text-[#146EF5] transition-colors">
            Accessibility Statement
          </Link>
          <a href={`mailto:${supportEmail}`} className="text-gray-500 hover:text-[#146EF5] transition-colors">
            {supportEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
