import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio | Omulus.AI",
  description: "See our portfolio of healthcare marketing work — websites, ad campaigns, and software implementations for medical practices nationwide.",
};

const portfolioItems = [
  {
    specialty: "ENT Practice",
    location: "Los Angeles, CA",
    result: "+340% leads in 90 days",
    services: ["Paid Ads", "SEO", "CRM"],
    color: "blue",
  },
  {
    specialty: "Dermatology & Aesthetics",
    location: "Chicago, IL",
    result: "4.8x booked consultations",
    services: ["Website Design", "Meta Ads", "Automation"],
    color: "purple",
  },
  {
    specialty: "Weight Loss / GLP-1 Clinic",
    location: "Miami, FL",
    result: "52% lower cost per lead",
    services: ["Google Ads", "Landing Pages", "SMS Marketing"],
    color: "blue",
  },
  {
    specialty: "Mental Health Practice",
    location: "Austin, TX",
    result: "95% appointment fill rate",
    services: ["SEO", "Email Marketing", "CRM"],
    color: "purple",
  },
  {
    specialty: "Plastic Surgery Center",
    location: "New York, NY",
    result: "$127K attributed revenue",
    services: ["Paid Ads", "Website", "Automation"],
    color: "blue",
  },
  {
    specialty: "Chiropractic Group",
    location: "Phoenix, AZ",
    result: "Zero missed leads",
    services: ["Automation", "SMS", "Calendar"],
    color: "purple",
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-[72px] bg-white min-h-screen">
      {/* Header */}
      <div className="gradient-bg py-20">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            Our Work
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            Client Portfolio
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Real results from real practices across the country. See how Omulus
            has transformed healthcare marketing.
          </p>
        </div>
      </div>

      <div className="section-py bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, i) => (
              <div
                key={i}
                className="card animate-on-scroll"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {item.specialty[0]}
                  </div>
                  <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    {item.result}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">
                  {item.specialty}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{item.location}</p>
                <div className="flex flex-wrap gap-2">
                  {item.services.map((s) => (
                    <span
                      key={s}
                      className="text-xs bg-blue-50 text-[#146EF5] px-3 py-1 rounded-full font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to be our next success story?
            </h2>
            <Link href="/#demo" className="btn-primary px-8 py-3.5">
              Book a Free Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
