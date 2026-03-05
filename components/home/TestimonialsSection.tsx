const testimonials = [
  {
    quote:
      "Omulus is the first agency we've ever worked with that really made a difference in our growth. Within 90 days we had more leads than we could handle — and their software made sure we didn't miss a single one.",
    author: "Managing Partner",
    role: "Multi-location Law Practice",
    initials: "MP",
    stars: 5,
  },
  {
    quote:
      "I was skeptical about switching software platforms, but the Omulus team made the transition seamless. The inbox alone saves my front desk 2 hours a day. The results speak for themselves — we're at 95% appointment fill rate.",
    author: "Office Manager",
    role: "Cardiology Practice",
    initials: "OM",
    stars: 5,
  },
  {
    quote:
      "As a physician, I don't have time to micromanage marketing. Omulus just handles it. I get the monthly report, see the numbers going up, and that's all I need to know. Best investment I've made for my practice.",
    author: "Dr. R. Patel, MD",
    role: "Dermatology & Aesthetics",
    initials: "RP",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-py bg-gray-950">
      <div className="container-custom">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="text-sm font-semibold text-[#146EF5] uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Don't take our word for it
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Hear directly from the practices that have grown with Omulus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="animate-on-scroll bg-gray-900 rounded-2xl p-8 border border-gray-800 flex flex-col"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <svg
                    key={s}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.author}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
