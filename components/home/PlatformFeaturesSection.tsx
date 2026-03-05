"use client";

import { useState } from "react";

const features = [
  {
    id: "inbox",
    title: "Inbox + 2-Way Communication",
    subtitle: "Centralized Hub",
    description:
      "Consolidate texts, calls, and emails into one powerful inbox. Your team handles every patient touchpoint from a single dashboard — no more switching between platforms.",
    bullets: [
      "SMS, email, and call logs in one view",
      "Auto-respond to missed calls and messages",
      "Team assignments and internal notes",
      "Real-time notifications across devices",
    ],
    visual: (
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
          <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white text-sm font-bold">JD</div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Jane Doe</p>
            <p className="text-xs text-gray-400">Lead • ENT Practice</p>
          </div>
          <div className="ml-auto flex gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-[#146EF5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { from: "Jane", msg: "Hi, I'm interested in a consultation", time: "2 min ago", mine: false },
            { from: "You", msg: "Hi Jane! We'd love to help. Are you available tomorrow at 2pm?", time: "1 min ago", mine: true },
            { from: "Jane", msg: "Yes, that works perfectly!", time: "Just now", mine: false },
          ].map((m, i) => (
            <div key={i} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${m.mine ? "gradient-bg text-white" : "bg-white border border-gray-200 text-gray-700"}`}>
                <p>{m.msg}</p>
                <p className={`text-xs mt-1 ${m.mine ? "text-white/70" : "text-gray-400"}`}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "calendar",
    title: "Multi-View Calendar",
    subtitle: "Smart Scheduling",
    description:
      "Schedule appointments across all providers with monthly, weekly, and daily views. Patients can self-book 24/7 — reducing no-shows by 40% with automated reminders.",
    bullets: [
      "Monthly, weekly, and daily views",
      "Multi-provider and multi-location support",
      "Automated reminder texts and emails",
      "Self-booking page for patients",
    ],
    visual: (
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-900 text-sm">March 2026</h4>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-xs bg-white border border-gray-200 rounded-lg">Month</button>
            <button className="px-3 py-1 text-xs gradient-bg text-white rounded-lg">Week</button>
            <button className="px-3 py-1 text-xs bg-white border border-gray-200 rounded-lg">Day</button>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { time: "9:00 AM", patient: "Dr. John Smith — Consultation", color: "blue" },
            { time: "10:30 AM", patient: "Sarah K. — Follow-up", color: "purple" },
            { time: "12:00 PM", patient: "BREAK", color: "gray" },
            { time: "2:00 PM", patient: "Michael T. — New Patient", color: "blue" },
            { time: "3:30 PM", patient: "Emma L. — Procedure", color: "green" },
          ].map((appt) => (
            <div key={appt.time} className={`flex items-center gap-3 p-2.5 rounded-lg bg-white border border-gray-100`}>
              <p className="text-xs text-gray-400 w-16 flex-shrink-0">{appt.time}</p>
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appt.color === "blue" ? "bg-[#146EF5]" : appt.color === "purple" ? "bg-purple-500" : appt.color === "green" ? "bg-green-500" : "bg-gray-300"}`} />
              <p className="text-sm text-gray-700">{appt.patient}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "leads",
    title: "Lead Management",
    subtitle: "Pipeline Control",
    description:
      "Track every lead from first contact to booked appointment. Know who owns each lead, what stage they're in, and which marketing channel brought them in.",
    bullets: [
      "Visual Kanban pipeline view",
      "Source attribution per lead",
      "Automatic lead scoring",
      "Task assignment and reminders",
    ],
    visual: (
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <div className="grid grid-cols-3 gap-3">
          {[
            { stage: "New Leads", count: 24, color: "blue", leads: ["Jane D.", "Mike R.", "Sarah K."] },
            { stage: "Contacted", count: 18, color: "yellow", leads: ["Tom H.", "Lisa M.", "Anna P."] },
            { stage: "Booked", count: 12, color: "green", leads: ["Chris L.", "Amy W.", "Bob J."] },
          ].map((col) => (
            <div key={col.stage}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-600">{col.stage}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${col.color === "blue" ? "bg-blue-100 text-blue-700" : col.color === "yellow" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{col.count}</span>
              </div>
              <div className="space-y-2">
                {col.leads.map((lead) => (
                  <div key={lead} className="bg-white border border-gray-100 rounded-lg p-2.5 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold ${col.color === "blue" ? "bg-[#146EF5]" : col.color === "yellow" ? "bg-yellow-400" : "bg-green-500"}`}>
                        {lead[0]}
                      </div>
                      <p className="text-xs text-gray-700">{lead}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "reporting",
    title: "Real-Time Reporting",
    subtitle: "20+ Report Types",
    description:
      "Instantly see what's working and what isn't. From lead source attribution to revenue forecasting, Omulus turns data into decisions — no spreadsheets required.",
    bullets: [
      "20+ built-in report types",
      "Lead source & ROI attribution",
      "Team performance metrics",
      "Custom dashboards per location",
    ],
    visual: (
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[{ label: "Total Revenue", value: "$127K" }, { label: "Leads", value: "384" }, { label: "Cost/Lead", value: "$22" }].map((s) => (
            <div key={s.label} className="bg-white rounded-lg p-3 border border-gray-100 text-center">
              <p className="text-lg font-bold gradient-text">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-xs font-semibold text-gray-600 mb-3">Lead Sources</p>
          <div className="space-y-2">
            {[
              { src: "Google Ads", pct: 42 },
              { src: "Meta Ads", pct: 28 },
              { src: "SEO / Organic", pct: 20 },
              { src: "Referrals", pct: 10 },
            ].map((s) => (
              <div key={s.src} className="flex items-center gap-3">
                <p className="text-xs text-gray-500 w-24 flex-shrink-0">{s.src}</p>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="gradient-bg h-2 rounded-full" style={{ width: `${s.pct}%` }} />
                </div>
                <p className="text-xs font-semibold text-gray-700 w-8 text-right">{s.pct}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

export default function PlatformFeaturesSection() {
  const [active, setActive] = useState(0);
  const feat = features[active];

  return (
    <section id="platform" className="section-py bg-white">
      <div className="container-custom">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="text-sm font-semibold text-[#146EF5] uppercase tracking-widest mb-3">
            The Platform
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            One platform. Every tool
            <br />
            <span className="gradient-text">your practice needs.</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Omulus replaces 6+ separate tools with one unified platform built
            specifically for healthcare practices.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
          {features.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === i
                  ? "gradient-bg text-white shadow-lg shadow-blue-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.subtitle}
            </button>
          ))}
        </div>

        {/* Feature Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="animate-on-scroll-left">
            <p className="text-xs font-semibold text-[#146EF5] uppercase tracking-widest mb-3">
              {feat.subtitle}
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              {feat.title}
            </h3>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              {feat.description}
            </p>
            <ul className="space-y-3">
              {feat.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full gradient-bg flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-on-scroll-right">{feat.visual}</div>
        </div>
      </div>
    </section>
  );
}
