"use client";

import { useState } from "react";

export default function DemoSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    practice: "",
    specialty: "",
    smsConsent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="section-py bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div className="animate-on-scroll-left">
            <p className="text-sm font-semibold text-[#146EF5] uppercase tracking-widest mb-4">
              Get Started
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              Book your free
              <br />
              <span className="gradient-text">strategy demo</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              In 30 minutes, we'll show you exactly how Omulus can grow your
              practice — with a custom plan built around your specialty,
              location, and goals.
            </p>
            <ul className="space-y-4">
              {[
                "Personalized growth audit of your current marketing",
                "Live platform walkthrough tailored to your specialty",
                "Custom ROI projection for the next 90 days",
                "No pressure, no obligations — just real insights",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full gradient-bg flex items-center justify-center mt-0.5">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right form */}
          <div className="animate-on-scroll-right">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    You&apos;re on the calendar!
                  </h3>
                  <p className="text-gray-500 text-sm">
                    A member of our team will reach out within 1 business day to
                    confirm your demo time.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Book a Free Demo
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">
                    Fill out the form and we'll be in touch shortly.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors"
                          placeholder="Smith"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors"
                        placeholder="john@mypractice.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors"
                        placeholder="(800) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Practice Name *
                      </label>
                      <input
                        type="text"
                        name="practice"
                        value={form.practice}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors"
                        placeholder="My Medical Practice"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Medical Specialty
                      </label>
                      <select
                        name="specialty"
                        value={form.specialty}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#146EF5]/30 focus:border-[#146EF5] transition-colors bg-white"
                      >
                        <option value="">Select specialty...</option>
                        {[
                          "ENT",
                          "Cardiology",
                          "Dentistry",
                          "Dermatology",
                          "Primary Care",
                          "Podiatry",
                          "Chiropractic",
                          "Surgery",
                          "Mental Health",
                          "Plastic Surgery",
                          "Aesthetics",
                          "Weight Loss / GLP-1",
                          "Other",
                        ].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* SMS Consent */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="smsConsent"
                          checked={form.smsConsent}
                          onChange={handleChange}
                          className="mt-0.5 w-4 h-4 accent-[#146EF5] cursor-pointer"
                        />
                        <span className="text-xs text-gray-600 leading-relaxed">
                          By checking this box, I consent to receive SMS/text
                          messages from Omulus AI regarding my demo, service
                          updates, and relevant marketing information.{" "}
                          <strong>Consent is not required to purchase.</strong>{" "}
                          Message &amp; data rates may apply. Reply{" "}
                          <strong>STOP</strong> to unsubscribe. Reply{" "}
                          <strong>HELP</strong> for help. You must be 18+ to opt
                          in. See our{" "}
                          <a
                            href="/privacy-policy"
                            className="text-[#146EF5] underline"
                          >
                            Privacy Policy
                          </a>{" "}
                          and{" "}
                          <a
                            href="/terms-and-conditions"
                            className="text-[#146EF5] underline"
                          >
                            Terms &amp; Conditions
                          </a>
                          .
                        </span>
                      </label>
                    </div>

                    <button type="submit" className="btn-primary w-full py-3.5">
                      Book My Free Demo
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
                    </button>

                    <p className="text-xs text-gray-400 text-center">
                      No commitment required. We'll schedule at your
                      convenience.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
