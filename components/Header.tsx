"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const marketingLinks = [
  { label: "Website Design", href: "/website-design" },
  { label: "Paid Ads", href: "/paid-ads" },
  { label: "SEO", href: "/seo" },
  { label: "Social Media Marketing", href: "/social-media" },
  { label: "Email Marketing", href: "/email-marketing" },
  { label: "Automation", href: "/automation" },
];

const caseStudySpecialties = [
  "ENT",
  "Cardiology",
  "Dentistry",
  "Dermatology",
  "Primary Care",
  "Podiatry",
  "Chiropractors",
  "Surgery",
  "Mental Health",
  "Plastic Surgery",
  "Aesthetics",
  "Weight Loss / GLP-1",
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMarketing, setMobileMarketing] = useState(false);
  const [mobileCaseStudies, setMobileCaseStudies] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100"
          : "bg-white"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">O</span>
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">
                omulus<span className="gradient-text">.ai</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Marketing Dropdown */}
            <div className="dropdown-trigger relative group">
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[#146EF5] font-medium text-sm transition-colors rounded-lg hover:bg-blue-50">
                Marketing
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="dropdown-menu absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                {marketingLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:text-[#146EF5] hover:bg-blue-50 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Case Studies Dropdown */}
            <div className="dropdown-trigger relative group">
              <button className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[#146EF5] font-medium text-sm transition-colors rounded-lg hover:bg-blue-50">
                Case Studies
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="dropdown-menu absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                <div className="px-4 py-2">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Medical Specialties
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {caseStudySpecialties.map((specialty) => (
                      <Link
                        key={specialty}
                        href={`/case-studies/${specialty
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/\//g, "")}`}
                        className="text-sm text-gray-700 hover:text-[#146EF5] py-1 transition-colors"
                      >
                        {specialty}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/portfolio"
              className="px-4 py-2 text-gray-700 hover:text-[#146EF5] font-medium text-sm transition-colors rounded-lg hover:bg-blue-50"
            >
              Portfolio
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:8001234567"
              className="text-sm font-medium text-gray-600 hover:text-[#146EF5] transition-colors"
            >
              (800) 123 4567
            </a>
            <a href="#demo" className="btn-primary text-sm py-2.5 px-5">
              Book a Demo
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu lg:hidden bg-white border-t border-gray-100 ${
          mobileOpen ? "open" : ""
        }`}
      >
        <div className="container-custom py-4 space-y-1">
          <button
            className="w-full flex items-center justify-between px-4 py-3 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50"
            onClick={() => setMobileMarketing(!mobileMarketing)}
          >
            Marketing
            <svg
              className={`w-4 h-4 transition-transform ${mobileMarketing ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {mobileMarketing && (
            <div className="pl-4 space-y-1">
              {marketingLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-2 text-sm text-gray-600 hover:text-[#146EF5] rounded-lg hover:bg-blue-50"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <button
            className="w-full flex items-center justify-between px-4 py-3 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50"
            onClick={() => setMobileCaseStudies(!mobileCaseStudies)}
          >
            Case Studies
            <svg
              className={`w-4 h-4 transition-transform ${mobileCaseStudies ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {mobileCaseStudies && (
            <div className="pl-4 grid grid-cols-2 gap-1">
              {caseStudySpecialties.map((specialty) => (
                <Link
                  key={specialty}
                  href={`/case-studies/${specialty
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/\//g, "")}`}
                  className="text-sm text-gray-600 hover:text-[#146EF5] py-2 px-4 rounded-lg hover:bg-blue-50"
                  onClick={() => setMobileOpen(false)}
                >
                  {specialty}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/portfolio"
            className="block px-4 py-3 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50"
            onClick={() => setMobileOpen(false)}
          >
            Portfolio
          </Link>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <a
              href="tel:8001234567"
              className="block px-4 py-2 text-sm font-medium text-gray-600"
            >
              (800) 123 4567
            </a>
            <a href="#demo" className="btn-primary w-full text-sm py-3 px-5">
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
