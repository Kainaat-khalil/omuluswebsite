"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 340,
    suffix: "%",
    label: "Increase in qualified leads",
    description: "Average across all practice types",
  },
  {
    value: 52,
    suffix: "%",
    label: "Lower cost per acquisition",
    description: "Compared to traditional marketing",
  },
  {
    value: 4.8,
    suffix: "x",
    label: "More booked consultations",
    description: "Within first 90 days",
    decimal: true,
  },
  {
    value: 200,
    suffix: "+",
    label: "Practices served nationwide",
    description: "Across 20+ medical specialties",
  },
];

function CounterStat({
  value,
  suffix,
  decimal,
  visible,
}: {
  value: number;
  suffix: string;
  decimal?: boolean;
  visible: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!visible || startedRef.current) return;
    startedRef.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCurrent(Math.min(increment * step, value));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [visible, value]);

  const display = decimal
    ? current.toFixed(1)
    : Math.round(current).toLocaleString();

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function ResultsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-py bg-gray-950" ref={sectionRef}>
      <div className="container-custom">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="text-sm font-semibold text-[#146EF5] uppercase tracking-widest mb-3">
            Proven Results
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Real numbers from real practices
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our clients don't just grow — they dominate their local market.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-on-scroll text-center bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-[#146EF5]/50 transition-all hover:bg-gray-800/60"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl font-extrabold gradient-text mb-2">
                <CounterStat
                  value={stat.value}
                  suffix={stat.suffix}
                  decimal={stat.decimal}
                  visible={visible}
                />
              </div>
              <p className="text-white font-semibold text-lg mb-2">
                {stat.label}
              </p>
              <p className="text-gray-500 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
