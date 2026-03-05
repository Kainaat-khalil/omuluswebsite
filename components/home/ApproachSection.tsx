const steps = [
  {
    number: "01",
    title: "Attract",
    subtitle: "Targeted demand generation",
    description:
      "We place your practice in front of high-intent patients on Google, Meta, and organic search — driving qualified traffic to your website and landing pages.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Convert",
    subtitle: "Optimized intake experience",
    description:
      "Our landing pages, intake forms, and instant response automation turn website visitors into booked patients — even while your office is closed.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Manage",
    subtitle: "Pipeline + automation",
    description:
      "Our CRM tracks every lead from inquiry to appointment. Automated follow-ups, reminders, and re-engagement campaigns ensure nobody slips through the cracks.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Prove",
    subtitle: "Reporting + ROI",
    description:
      "Transparent dashboards show exactly where every patient came from and what your marketing investment returned — so you know your money is working.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function ApproachSection() {
  return (
    <section className="section-py bg-white">
      <div className="container-custom">
        <div className="text-center mb-16 animate-on-scroll">
          <p className="text-sm font-semibold text-[#146EF5] uppercase tracking-widest mb-3">
            Our Approach
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The Omulus growth framework
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            A proven, repeatable system that consistently fills appointment books
            for healthcare practices of every size.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#146EF5] to-[#766AA1] opacity-30" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="relative text-center animate-on-scroll"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Step number badge */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 gradient-bg rounded-2xl text-white mb-6 shadow-lg shadow-blue-200 pulse-glow">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-[#146EF5] rounded-full text-[10px] font-bold text-[#146EF5] flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold gradient-text mb-1">
                  {step.title}
                </h3>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {step.subtitle}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
