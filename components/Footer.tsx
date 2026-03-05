import Link from "next/link";

const caseStudyLinks = [
  { label: "ENT", href: "/case-studies/ent" },
  { label: "Cardiology", href: "/case-studies/cardiology" },
  { label: "Dentistry", href: "/case-studies/dentistry" },
  { label: "Dermatology", href: "/case-studies/dermatology" },
  { label: "Primary Care", href: "/case-studies/primary-care" },
  { label: "Podiatry", href: "/case-studies/podiatry" },
  { label: "Chiropractic", href: "/case-studies/chiropractors" },
  { label: "Surgery", href: "/case-studies/surgery" },
  { label: "Mental Health", href: "/case-studies/mental-health" },
  { label: "Plastic Surgery", href: "/case-studies/plastic-surgery" },
  { label: "Aesthetics", href: "/case-studies/aesthetics" },
  { label: "Weight Loss / GLP-1", href: "/case-studies/weight-loss-glp-1" },
];

const marketingLinks = [
  { label: "Website Design", href: "/website-design" },
  { label: "Paid Ads", href: "/paid-ads" },
  { label: "SEO", href: "/seo" },
  { label: "Social Media", href: "/social-media" },
  { label: "Email Marketing", href: "/email-marketing" },
  { label: "Automation", href: "/automation" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      {/* CTA Banner */}
      <div className="gradient-bg py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to grow your practice?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of healthcare providers who trust Omulus to drive
            qualified leads and expand their capacity.
          </p>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 bg-white text-[#146EF5] font-bold text-base px-8 py-4 rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            Book a Free Demo
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">O</span>
                </div>
                <span className="font-bold text-xl text-white tracking-tight">
                  omulus<span className="gradient-text">.ai</span>
                </span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Marketing services + practice management software that drive
                qualified leads and expand office capacity.
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <p>123 Maple Street Apt 4B</p>
                <p>Anytown, CA 90210, USA</p>
                <a
                  href="tel:8001234567"
                  className="block hover:text-white transition-colors"
                >
                  (800) 123 4567
                </a>
                <a
                  href="mailto:support@omulus.ai"
                  className="block hover:text-white transition-colors"
                >
                  support@omulus.ai
                </a>
              </div>
            </div>

            {/* Case Studies */}
            <div>
              <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
                Case Studies
              </h3>
              <ul className="space-y-2.5">
                {caseStudyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Marketing Services */}
            <div>
              <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
                Marketing Services
              </h3>
              <ul className="space-y-2.5">
                {marketingLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Info */}
            <div>
              <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
                Legal & Info
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/accessibility-statement"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Accessibility Statement
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sitemap.xml"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Sitemap
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Omulus AI. All rights reserved.
            </p>
            <p className="text-sm text-gray-600">
              Design & Marketing By{" "}
              <a
                href="https://pilotpractice.com"
                className="text-gray-500 hover:text-gray-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pilot Practice
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
