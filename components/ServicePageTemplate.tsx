import Link from "next/link";

interface ServicePageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  cta?: string;
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  benefits,
  cta = "Book a Free Demo",
}: ServicePageTemplateProps) {
  return (
    <div className="pt-[72px] bg-white min-h-screen">
      {/* Hero */}
      <div className="gradient-bg py-20">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            {subtitle}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            {title}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            {description}
          </p>
          <a href="/#demo" className="inline-flex items-center gap-2 bg-white text-[#146EF5] font-bold text-base px-8 py-4 rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg hover:-translate-y-1">
            {cta}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Benefits */}
      <div className="section-py bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              What&apos;s included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full gradient-bg flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="section-py bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-500 mb-8">
            Book a free demo and see how Omulus can transform your practice.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/#demo" className="btn-primary px-8 py-3.5">
              Book a Free Demo
            </a>
            <Link href="/" className="btn-secondary px-8 py-3.5">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
