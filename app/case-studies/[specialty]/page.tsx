import type { Metadata } from "next";
import Link from "next/link";

interface Props {
  params: { specialty: string };
}

function formatSpecialty(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace("Glp 1", "GLP-1");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = formatSpecialty(params.specialty);
  return {
    title: `${name} Marketing Case Studies | Omulus.AI`,
    description: `See how Omulus AI has helped ${name} practices grow with digital marketing, paid ads, SEO, and practice management software.`,
  };
}

const stats = [
  { label: "Average Lead Increase", value: "340%" },
  { label: "Cost Reduction", value: "52%" },
  { label: "Booked Consultations", value: "4.8x" },
];

export default function CaseStudyPage({ params }: Props) {
  const name = formatSpecialty(params.specialty);

  return (
    <div className="pt-[72px] bg-white min-h-screen">
      <div className="gradient-bg py-20">
        <div className="container-custom text-center">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3">
            Case Studies
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            {name} Marketing
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            How Omulus AI drives growth for {name} practices across the country.
          </p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="text-4xl font-extrabold gradient-text mb-2">{s.value}</div>
                <p className="text-gray-600 font-medium">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Want results like these for your {name} practice?
            </h2>
            <p className="text-gray-500 mb-8">
              Book a free strategy demo and we&apos;ll show you exactly how we&apos;d
              grow your practice.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/#demo" className="btn-primary px-8 py-3.5">
                Book a Free Demo
              </Link>
              <Link href="/portfolio" className="btn-secondary px-8 py-3.5">
                See Our Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
