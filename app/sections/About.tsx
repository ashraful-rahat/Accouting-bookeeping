"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  FaBuilding,
  FaChartLine,
  FaFileInvoiceDollar,
  FaUsers,
} from "react-icons/fa";

const STATS = [
  {
    value: "9+",
    label: "Years of Practice",
    note: "Since 2015",
    icon: FaChartLine,
  },
  {
    value: "500+",
    label: "Business Clients",
    note: "Across BD",
    icon: FaBuilding,
  },
  {
    value: "1,200+",
    label: "Tax Filings Done",
    note: "Zero penalties",
    icon: FaFileInvoiceDollar,
  },
  {
    value: "98%",
    label: "Satisfaction Rate",
    note: "Client-reported",
    icon: FaUsers,
  },
];

const VALUES = [
  {
    label: "Integrity",
    desc: "We never compromise on accuracy or ethics — your trust is earned every engagement.",
  },
  {
    label: "Precision",
    desc: "Every figure is verified. Every filing is reviewed twice before submission.",
  },
  {
    label: "Confidentiality",
    desc: "Your financial data stays strictly between us — governed by professional ethics.",
  },
  {
    label: "Responsiveness",
    desc: "You get a real person, not a queue. We respond within one business day.",
  },
];

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | HisabBD</title>
        <meta
          name="description"
          content="Professional accounting and financial services for businesses in Bangladesh since 2015."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8] font-sans">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(#E5E4E0 1px, transparent 1px),
                  linear-gradient(90deg, #E5E4E0 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
                maskImage:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-teal-600 rounded-full" />
                About Our Firm
              </div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal text-gray-900 mb-6 leading-tight">
                Trusted financial
                <br />
                <span className="italic text-teal-600">
                  counsel since 2015.
                </span>
              </h1>
              <p className="text-gray-600 text-base font-light leading-relaxed max-w-lg mb-10">
                We are a Dhaka-based accounting and advisory firm helping
                businesses navigate Bangladesh&lsquo;s financial landscape —
                from NBR compliance to corporate growth strategy.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link
                  href="/contact"
                  className="bg-teal-600 text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-teal-700 transition"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/services"
                  className="border border-gray-200 text-gray-600 px-7 py-3 rounded-lg text-sm font-medium hover:border-teal-600 hover:text-teal-600 transition"
                >
                  Our Services →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="border-y border-gray-200 bg-[#F4F3EF] py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className="text-center md:border-r md:border-gray-200 last:border-r-0 px-4"
                  >
                    <div className="flex justify-center mb-2">
                      <Icon className="w-6 h-6 text-teal-500" />
                    </div>
                    <div className="font-serif text-4xl md:text-5xl font-medium text-teal-600 mb-1">
                      {s.value}
                    </div>
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      {s.label}
                    </div>
                    <div className="text-xs text-gray-400">{s.note}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Story Section - Simple Image without fill */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image Column - Simple working image */}
              <div className="relative">
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                  <Image
                    src="/about.jpg"
                    alt="HisabBD team at work"
                    width={600}
                    height={380}
                    className="w-full h-auto object-cover"
                    style={{ height: "380px", width: "100%" }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        "https://placehold.co/600x400/0D9488/FFFFFF?text=HisabBD+Team";
                    }}
                  />
                  {/* Floating Badge */}
                  <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-2 z-10">
                    <span className="font-serif text-4xl font-medium text-teal-600">
                      9+
                    </span>
                    <span className="text-xs font-medium text-gray-600 uppercase leading-tight">
                      Years
                      <br />
                      Practice
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-teal-600 rounded-full opacity-5 -z-10" />
              </div>

              {/* Text Column */}
              <div>
                <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-3">
                  <div className="w-5 h-px bg-teal-600 rounded-full" />
                  Our Story
                </div>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-4">
                  Built on trust,
                  <br />
                  driven by accuracy.
                </h2>
                <div className="w-10 h-0.5 bg-teal-600 rounded-full my-5" />

                <p className="text-gray-600 text-sm font-light leading-relaxed mb-4">
                  Founded in 2015, HisabBD began as a small tax consultancy in
                  Dhaka&lsquo;s Mirpur area. Over nine years, we&#39;ve grown
                  into a full-service accounting firm serving SMEs, startups,
                  and corporate clients across Bangladesh.
                </p>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-4">
                  Our team of chartered accountants and certified advisors
                  brings deep expertise in NBR regulations, VAT compliance, and
                  corporate financial management — ensuring you never face
                  unexpected liabilities.
                </p>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
                  We believe clear, honest financial guidance is a right — not a
                  luxury. That&lsquo;s why every client, regardless of size,
                  receives the same level of rigour and care.
                </p>

                <div className="flex flex-wrap gap-2">
                  {["Integrity", "Accuracy", "Client First", "Excellence"].map(
                    (v) => (
                      <span
                        key={v}
                        className="px-4 py-1.5 border border-gray-200 rounded-full text-sm text-gray-600 hover:border-teal-600 hover:text-teal-600 transition cursor-pointer"
                      >
                        {v}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-[#F4F3EF]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-3">
                <div className="w-5 h-px bg-teal-600 rounded-full" />
                How We Work
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900">
                What guides every engagement
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-gray-200 rounded-2xl overflow-hidden border border-gray-200">
              {VALUES.map((v, i) => (
                <div
                  key={i}
                  className="bg-[#F4F3EF] p-8 md:p-10 hover:bg-white transition"
                >
                  <div className="font-serif text-4xl font-normal text-teal-600/30 mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-medium text-gray-900 mb-2">
                    {v.label}
                  </h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
