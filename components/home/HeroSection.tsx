"use client";

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    setTimeout(() => {
      el.classList.add("visible");
    }, 100);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-[72px]">
      {/* Background gradient orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl"
        style={{
          background: "radial-gradient(circle, #146EF5 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06] blur-3xl"
        style={{
          background: "radial-gradient(circle, #766AA1 0%, transparent 70%)",
          animation: "float 10s ease-in-out infinite reverse",
        }}
      />

      <div className="container-custom relative z-10 py-20 text-center">
        {/* Badge */}
        <div
          ref={heroRef}
          className="animate-on-scroll inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-[#146EF5] text-xs font-semibold px-4 py-2 rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-[#146EF5] rounded-full animate-pulse" />
          Healthcare&apos;s #1 Growth Platform
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.08] tracking-tight mb-6 animate-on-scroll">
          The Growth Partner
          <br />
          <span className="gradient-text">for Practices</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed mb-10 animate-on-scroll">
          Marketing services + practice management software that drive{" "}
          <strong className="text-gray-700">qualified leads</strong> and expand{" "}
          <strong className="text-gray-700">office capacity.</strong>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-on-scroll">
          <a href="#demo" className="btn-primary text-base px-8 py-4">
            Book a Demo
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
          <a href="#platform" className="btn-secondary text-base px-8 py-4">
            See the Platform
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400 animate-on-scroll">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>No long-term contracts</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Dedicated account manager</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Results in 90 days</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>HIPAA-compliant software</span>
          </div>
        </div>

        {/* Hero visual — dashboard mockup */}
        <div className="mt-20 relative max-w-5xl mx-auto animate-on-scroll">
          <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            {/* Browser chrome */}
            <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="ml-3 bg-white rounded-md px-4 py-1 text-xs text-gray-400 flex-1 max-w-sm">
                app.omulus.ai/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-6 bg-gray-50">
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "New Leads", value: "247", change: "+32%", color: "blue" },
                  { label: "Booked Appts", value: "89", change: "+18%", color: "green" },
                  { label: "Calls Made", value: "1,204", change: "+54%", color: "purple" },
                  { label: "Revenue", value: "$84K", change: "+41%", color: "orange" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600 font-medium mt-1">{stat.change} this month</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-white rounded-xl p-4 border border-gray-100 shadow-sm h-40 flex flex-col justify-between">
                  <p className="text-sm font-semibold text-gray-700">Lead Pipeline</p>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 65, 50, 80, 70, 90, 75].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md gradient-bg opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Recent Activity</p>
                  <div className="space-y-2">
                    {["New lead: Dr. Smith", "SMS sent: 12 contacts", "Appt booked: 2pm"].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#146EF5]" />
                        <p className="text-xs text-gray-500">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect under dashboard */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-20 blur-2xl opacity-20 gradient-bg rounded-full" />
        </div>
      </div>
    </section>
  );
}
