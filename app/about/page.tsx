"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  FaChartLine,
  FaCheckCircle,
  FaClock,
  FaHandshake,
  FaRocket,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

const STATS = [
  {
    value: "9+",
    label: "Years of Practice",
    icon: FaChartLine,
    color: "text-teal-600",
  },
  {
    value: "500+",
    label: "Business Clients",
    icon: FaUsers,
    color: "text-amber-600",
  },
  {
    value: "1,200+",
    label: "Tax Filings Done",
    icon: FaClock,
    color: "text-rose-600",
  },
  {
    value: "98%",
    label: "Satisfaction Rate",
    icon: FaShieldAlt,
    color: "text-emerald-600",
  },
];

const VALUES = [
  {
    title: "Integrity First",
    description:
      "We never compromise on accuracy or ethics — your trust is earned every engagement.",
    icon: FaHandshake,
    color: "teal",
  },
  {
    title: "Precision Driven",
    description:
      "Every figure is verified. Every filing is reviewed twice before submission.",
    icon: FaCheckCircle,
    color: "amber",
  },
  {
    title: "Absolute Confidentiality",
    description:
      "Your financial data stays strictly between us — governed by professional ethics.",
    icon: FaShieldAlt,
    color: "rose",
  },
  {
    title: "Client First Approach",
    description:
      "You get a real person, not a queue. We respond within one business day.",
    icon: FaUsers,
    color: "emerald",
  },
];

const TEAM = [
  {
    name: "Md. Rafiqul Islam",
    role: "Managing Partner, CA",
    bio: "Chartered Accountant with 12+ years in corporate taxation and audit for listed companies.",
    initial: "RI",
    color: "teal",
  },
  {
    name: "Nusrat Jahan",
    role: "Senior Tax Advisor",
    bio: "NBR-certified specialist in VAT compliance and income tax planning for SMEs.",
    initial: "NJ",
    color: "amber",
  },
  {
    name: "Ariful Hoque",
    role: "Corporate Affairs",
    bio: "Expert in RJSC filings, company formation, and legal compliance across Bangladesh.",
    initial: "AH",
    color: "rose",
  },
];

const MILESTONES = [
  {
    year: "2015",
    title: "Company Founded",
    description: "Started as a small tax consultancy in Mirpur, Dhaka.",
  },
  {
    year: "2017",
    title: "Expanded Services",
    description: "Added full accounting and audit services.",
  },
  {
    year: "2020",
    title: "Digital Transformation",
    description: "Launched online consultation services.",
  },
  {
    year: "2024",
    title: "Trusted Partner",
    description: "Serving 500+ businesses across Bangladesh.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>
          About Us | HisabBD - Trusted Accounting & Tax Firm in Bangladesh
        </title>
        <meta
          name="description"
          content="Professional accounting and financial services for businesses in Bangladesh since 2015."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8] pt-28">
        {/* Hero Section */}
        <section className="relative bg-linear-to-br from-teal-50 via-white to-amber-50 py-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                  <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                  About Our Firm
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
                  Trusted Financial
                  <br />
                  <span className="text-teal-600">Counsel Since 2015</span>
                </h1>
                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                  We are a Dhaka-based accounting and advisory firm helping
                  businesses navigate Bangladesh&apos;s financial landscape —
                  from NBR compliance to corporate growth strategy.
                </p>
                <div className="flex gap-3">
                  <Link
                    href="/contact"
                    className="bg-teal-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-teal-700 transition"
                  >
                    Book a Consultation
                  </Link>
                  <Link
                    href="/services"
                    className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold text-sm hover:border-teal-600 hover:text-teal-600 transition"
                  >
                    Our Services
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/about.jpg"
                    alt="HisabBD team working"
                    width={500}
                    height={350}
                    className="w-full h-auto"
                    style={{ height: "280px", objectFit: "cover" }}
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-teal-500/10 rounded-full -z-10"></div>
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-amber-500/10 rounded-full -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="text-center">
                    <div className="flex justify-center mb-2">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div
                      className={`text-2xl md:text-3xl font-bold ${stat.color} mb-1`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-gray-600 text-xs">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                  <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                  Our Story
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Built on Trust,
                  <br />
                  <span className="text-teal-600">Driven by Accuracy</span>
                </h2>
                <div className="w-12 h-0.5 bg-teal-600 rounded-full mb-5"></div>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  Founded in 2015, HisabBD began as a small tax consultancy in
                  Dhaka&apos;s Mirpur area. Over nine years, we&apos;ve grown
                  into a full-service accounting firm serving SMEs, startups,
                  and corporate clients across Bangladesh.
                </p>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  Our team of chartered accountants and certified advisors
                  brings deep expertise in NBR regulations, VAT compliance, and
                  corporate financial management.
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We believe clear, honest financial guidance is a right — not a
                  luxury.
                </p>
              </div>
              <div className="relative">
                <div className="bg-linear-to-br from-teal-50 to-amber-50 rounded-xl p-6">
                  <div className="space-y-4">
                    {MILESTONES.map((milestone, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="shrink-0 w-16">
                          <span className="text-teal-600 font-bold text-sm">
                            {milestone.year}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm mb-0.5">
                            {milestone.title}
                          </h3>
                          <p className="text-gray-500 text-xs">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Our Values
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                What Guides Every Engagement
              </h2>
              <p className="text-gray-600 text-sm max-w-2xl mx-auto">
                These core principles define how we work and serve our clients
                every day.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map((value, idx) => {
                const Icon = value.icon;
                const colorClasses = {
                  teal: "bg-teal-50 text-teal-600",
                  amber: "bg-amber-50 text-amber-600",
                  rose: "bg-rose-50 text-rose-600",
                  emerald: "bg-emerald-50 text-emerald-600",
                };
                return (
                  <div
                    key={idx}
                    className="bg-[#FAFAF8] rounded-xl p-5 text-center hover:shadow-md transition"
                  >
                    <div
                      className={`w-12 h-12 ${colorClasses[value.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center mx-auto mb-3`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 text-xs">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-[#FAFAF8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                The People
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Who You&lsquo;ll Work With
              </h2>
              <p className="text-gray-600 text-sm max-w-2xl mx-auto">
                Meet our expert team of chartered accountants and financial
                advisors.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TEAM.map((member, idx) => {
                const colorClasses = {
                  teal: "bg-teal-50 text-teal-600",
                  amber: "bg-amber-50 text-amber-600",
                  rose: "bg-rose-50 text-rose-600",
                };
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition"
                  >
                    <div
                      className={`w-14 h-14 ${colorClasses[member.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center mb-3`}
                    >
                      <span className="text-lg font-bold">
                        {member.initial}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-0.5">
                      {member.name}
                    </h3>
                    <p className="text-xs text-teal-600 font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-linear-to-r from-teal-600 to-teal-700">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Ready to Simplify Your Finances?
            </h2>
            <p className="text-teal-100 text-sm mb-5 max-w-2xl mx-auto">
              Get started with a free consultation. Our experts are ready to
              help you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-teal-600 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-100 transition"
            >
              Book Free Consultation
              <FaRocket className="w-3 h-3" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
