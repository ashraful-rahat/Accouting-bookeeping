"use client";

import Head from "next/head";
import Link from "next/link";
import { useRef, useState } from "react";

const SERVICES = [
  {
    num: "01",
    title: "Tax Advisory & Filing",
    short: "Full-cycle tax management — from planning to NBR submission.",
    description:
      "We handle income tax returns, VAT registrations, and advance tax planning to keep your business compliant and penalty-free year-round.",
    features: [
      "Income Tax Return",
      "VAT Registration & Filing",
      "Advance Tax Planning",
      "NBR Audit Representation",
    ],
    tag: "Most Popular",
  },
  {
    num: "02",
    title: "Business Accounting",
    short: "Accurate books, on-time reports, zero surprises.",
    description:
      "Daily bookkeeping, monthly financial statements, and payroll management — handled by qualified accountants who understand Bangladesh's compliance requirements.",
    features: [
      "Daily Bookkeeping",
      "Financial Statements",
      "Bank Reconciliation",
      "Payroll Management",
    ],
    tag: null,
  },
  {
    num: "03",
    title: "Audit & Assurance",
    short: "Independent verification that builds stakeholder trust.",
    description:
      "Statutory and internal audit services conducted to international standards, with clear reporting and actionable recommendations.",
    features: [
      "Statutory Audit",
      "Internal Audit",
      "Tax Audit",
      "Compliance Review",
    ],
    tag: null,
  },
  {
    num: "04",
    title: "Corporate Advisory",
    short: "Strategic financial counsel for growth and risk.",
    description:
      "From business restructuring to M&A due diligence, our corporate advisors help you make informed decisions backed by rigorous financial analysis.",
    features: [
      "Business Planning",
      "Risk Management",
      "Mergers & Acquisitions",
      "Due Diligence",
    ],
    tag: null,
  },
  {
    num: "05",
    title: "Company Registration",
    short: "Hassle-free formation with all statutory authorities.",
    description:
      "We manage your entire company setup — RJSC registration, trade license, TIN certificate, and ongoing compliance filings — so you can focus on building.",
    features: [
      "Company Formation",
      "Trade License",
      "TIN Registration",
      "RJSC Compliance",
    ],
    tag: null,
  },
  {
    num: "06",
    title: "Financial Consulting",
    short: "Optimise performance, manage cash, invest wisely.",
    description:
      "Our financial consultants work alongside your management team to design budgets, improve cash flow, and identify the best investment and financing options.",
    features: [
      "Financial Planning",
      "Budgeting",
      "Cash Flow Management",
      "Investment Advisory",
    ],
    tag: null,
  },
];

const WHY = [
  {
    title: "Qualified team",
    desc: "Chartered accountants and NBR-certified advisors with 9+ years of Bangladeshi market experience.",
  },
  {
    title: "Fast turnaround",
    desc: "Most filings and reports delivered within 2–3 business days. Urgent cases handled same-day.",
  },
  {
    title: "Strict confidentiality",
    desc: "Your financial data is protected under professional ethics and never shared with third parties.",
  },
];

export default function Services() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <Head>
        <title>Services | HisabBD</title>
        <meta
          name="description"
          content="Professional accounting, tax, audit and financial advisory services for businesses in Bangladesh."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8]">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(#E5E4E0 1px, transparent 1px),
                  linear-gradient(90deg, #E5E4E0 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
                maskImage:
                  "radial-gradient(ellipse 90% 80% at 20% 50%, black 30%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 90% 80% at 20% 50%, black 30%, transparent 100%)",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 bg-teal-600 rounded-full" />
                What We Offer
              </div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal text-gray-900 mb-6 leading-tight">
                Six ways we keep
                <br />
                <span className="italic text-teal-600">
                  your finances sound.
                </span>
              </h1>
              <p className="text-gray-600 text-base font-light leading-relaxed max-w-xl mb-10">
                End-to-end accounting, tax, and advisory services — built for
                Bangladeshi businesses, delivered by people who know the rules
                inside-out.
              </p>

              {/* Stats */}
              <div className="flex items-center gap-6 flex-wrap">
                <div>
                  <div className="font-serif text-3xl font-medium text-teal-600">
                    500+
                  </div>
                  <div className="text-xs text-gray-400">Clients served</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <div className="font-serif text-3xl font-medium text-teal-600">
                    9+
                  </div>
                  <div className="text-xs text-gray-400">Years experience</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <div className="font-serif text-3xl font-medium text-teal-600">
                    98%
                  </div>
                  <div className="text-xs text-gray-400">Satisfaction rate</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid Section */}
        <section className="py-24 bg-[#F4F3EF]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-3">
                <div className="w-5 h-px bg-teal-600 rounded-full" />
                All Services
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900">
                Solutions for every financial need
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((s, i) => (
                <div
                  key={i}
                  className={`relative bg-white rounded-xl p-6 transition-all duration-300 shadow-sm ${
                    activeCard === i
                      ? "shadow-lg scale-[1.02]"
                      : "hover:shadow-md"
                  }`}
                  onMouseEnter={() => setActiveCard(i)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {s.tag && (
                    <div className="absolute top-4 right-4 bg-teal-50 text-teal-600 text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full">
                      {s.tag}
                    </div>
                  )}

                  <div className="font-serif text-3xl font-normal text-teal-600/30 mb-3">
                    {s.num}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">
                    {s.short}
                  </p>

                  <div className="border-t border-gray-100 my-4"></div>

                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {s.description}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                        <span className="text-gray-700">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-gray-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:gap-3 transition-all"
                    >
                      Get a Quote
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column */}
              <div>
                <div className="inline-flex items-center gap-2 text-teal-600 text-xs font-medium uppercase tracking-wider mb-3">
                  <div className="w-5 h-px bg-teal-600 rounded-full" />
                  Why HisabBD
                </div>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-4">
                  Why businesses
                  <br />
                  trust us with their books.
                </h2>
                <Link
                  href="/about"
                  className="inline-block text-teal-600 text-sm mt-4 hover:opacity-70 transition"
                >
                  Read our story →
                </Link>
              </div>

              {/* Right Column */}
              <div className="border-t border-gray-200">
                {WHY.map((w, i) => (
                  <div
                    key={i}
                    className="flex gap-6 py-7 border-b border-gray-200"
                  >
                    <div className="font-serif text-2xl font-normal text-teal-600/30 shrink-0">
                      0{i + 1}
                    </div>
                    <div>
                      <div className="text-base font-semibold text-gray-900 mb-1.5">
                        {w.title}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {w.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
