"use client";

import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
  FaArrowRight,
  FaBuilding,
  FaChartLine,
  FaCheckCircle,
  FaFileInvoiceDollar,
  FaLightbulb,
  FaRegBuilding,
  FaSearch,
} from "react-icons/fa";

const SERVICES_LIST = [
  {
    id: 1,
    title: "Tax Advisory & Filing",
    icon: FaFileInvoiceDollar,
    iconColor: "text-teal-600",
    bgColor: "bg-teal-50",
    description:
      "Full-cycle tax management — from planning to NBR submission. We handle income tax returns, VAT registrations, and advance tax planning.",
    features: [
      "Income Tax Return Filing",
      "VAT Registration & Filing",
      "Advance Tax Planning",
      "NBR Audit Representation",
      "Tax Saving Strategies",
    ],
    price: "From 5,000 BDT",
    popular: true,
  },
  {
    id: 2,
    title: "Business Accounting",
    icon: FaChartLine,
    iconColor: "text-amber-600",
    bgColor: "bg-amber-50",
    description:
      "Accurate books, on-time reports, zero surprises. Daily bookkeeping and monthly financial statements handled by qualified accountants.",
    features: [
      "Daily Bookkeeping",
      "Financial Statements",
      "Bank Reconciliation",
      "Payroll Management",
      "Accounts Payable/Receivable",
    ],
    price: "From 8,000 BDT",
    popular: false,
  },
  {
    id: 3,
    title: "Audit & Assurance",
    icon: FaSearch,
    iconColor: "text-rose-600",
    bgColor: "bg-rose-50",
    description:
      "Independent verification that builds stakeholder trust. Statutory and internal audit services conducted to international standards.",
    features: [
      "Statutory Audit",
      "Internal Audit",
      "Tax Audit",
      "Compliance Review",
      "Financial Statement Audit",
    ],
    price: "Custom Quote",
    popular: false,
  },
  {
    id: 4,
    title: "Corporate Advisory",
    icon: FaBuilding,
    iconColor: "text-emerald-600",
    bgColor: "bg-emerald-50",
    description:
      "Strategic financial counsel for growth and risk. From business restructuring to M&A due diligence.",
    features: [
      "Business Planning",
      "Risk Management",
      "Mergers & Acquisitions",
      "Due Diligence",
      "Business Valuation",
    ],
    price: "Custom Quote",
    popular: false,
  },
  {
    id: 5,
    title: "Company Registration",
    icon: FaRegBuilding,
    iconColor: "text-purple-600",
    bgColor: "bg-purple-50",
    description:
      "Hassle-free formation with all statutory authorities. We manage your entire company setup process.",
    features: [
      "Company Formation",
      "Trade License",
      "TIN Registration",
      "RJSC Compliance",
      "Certificate of Incorporation",
    ],
    price: "From 15,000 BDT",
    popular: false,
  },
  {
    id: 6,
    title: "Financial Consulting",
    icon: FaLightbulb,
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50",
    description:
      "Optimise performance, manage cash, invest wisely. Financial consultants work alongside your management team.",
    features: [
      "Financial Planning",
      "Budgeting",
      "Cash Flow Management",
      "Investment Advisory",
      "Risk Assessment",
    ],
    price: "From 10,000 BDT",
    popular: false,
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Qualified Team",
    description:
      "Chartered accountants and NBR-certified advisors with 9+ years of Bangladeshi market experience.",
    stat: "9+ Years",
    statLabel: "Experience",
  },
  {
    title: "Fast Turnaround",
    description:
      "Most filings and reports delivered within 2–3 business days. Urgent cases handled same-day.",
    stat: "2-3 Days",
    statLabel: "Average Delivery",
  },
  {
    title: "Strict Confidentiality",
    description:
      "Your financial data is protected under professional ethics and never shared with third parties.",
    stat: "100%",
    statLabel: "Confidential",
  },
  {
    title: "Client Satisfaction",
    description:
      "98% of our clients continue working with us year after year. We build lasting relationships.",
    stat: "98%",
    statLabel: "Satisfaction Rate",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We discuss your needs and understand your financial situation.",
  },
  {
    step: "02",
    title: "Custom Proposal",
    description: "We prepare a tailored service plan with transparent pricing.",
  },
  {
    step: "03",
    title: "Service Delivery",
    description: "Our experts execute the plan with regular updates.",
  },
  {
    step: "04",
    title: "Review & Support",
    description: "We review results and provide ongoing support.",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <>
      <Head>
        <title>
          Our Services | HisabBD - Accounting & Tax Services in Bangladesh
        </title>
        <meta
          name="description"
          content="Professional accounting, tax, audit, and financial advisory services for businesses and individuals in Bangladesh. Free consultation available."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8] pt-28">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Our Expertise
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Comprehensive{" "}
                <span className="text-teal-600">Financial Services</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                From tax filing to corporate advisory, we provide end-to-end
                financial solutions tailored for Bangladeshi businesses and
                individuals.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-2xl font-bold text-teal-600">500+</div>
                  <div className="text-sm text-gray-500">Happy Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-teal-600">9+</div>
                  <div className="text-sm text-gray-500">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-teal-600">98%</div>
                  <div className="text-sm text-gray-500">Satisfaction Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-teal-600">1,200+</div>
                  <div className="text-sm text-gray-500">Tax Filings</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What We Offer
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Choose from our comprehensive range of professional services
                designed to help your business thrive.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_LIST.map((service) => {
                const Icon = service.icon;
                const isActive = activeService === service.id;

                return (
                  <div
                    key={service.id}
                    className={`group relative bg-white rounded-2xl transition-all duration-300 ${
                      isActive
                        ? "shadow-xl scale-[1.02]"
                        : "shadow-md hover:shadow-xl hover:-translate-y-1"
                    }`}
                    onMouseEnter={() => setActiveService(service.id)}
                    onMouseLeave={() => setActiveService(null)}
                  >
                    {service.popular && (
                      <div className="absolute -top-3 left-6">
                        <span className="bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="p-8">
                      {/* Icon */}
                      <div
                        className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-7 h-7 ${service.iconColor}`} />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-6">
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-sm text-gray-500"
                          >
                            <FaCheckCircle className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                          <span className="text-xs text-gray-400">
                            Starting from
                          </span>
                          <p className="text-lg font-bold text-gray-900">
                            {service.price}
                          </p>
                        </div>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 text-teal-600 font-medium text-sm hover:gap-3 transition-all"
                        >
                          Get Quote
                          <FaArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Businesses Trust HisabBD
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We combine expertise, technology, and personalized service to
                deliver the best financial solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAFAF8] rounded-xl p-6 text-center hover:shadow-md transition-all"
                >
                  <div className="text-2xl font-bold text-teal-600 mb-2">
                    {item.stat}
                  </div>
                  <div className="text-xs text-gray-400 mb-3">
                    {item.statLabel}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-[#FAFAF8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Simple Process
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our streamlined process ensures you get the financial help you
                need without any hassle.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step, idx) => (
                <div key={idx} className="relative text-center">
                  {idx < PROCESS_STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-teal-100"></div>
                  )}
                  <div className="relative z-10 w-16 h-16 mx-auto bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Info */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-10 text-center text-white">
              <h2 className="text-3xl font-bold mb-3">
                Need a Custom Package?
              </h2>
              <p className="text-teal-100 mb-6 max-w-2xl mx-auto">
                We offer tailored service packages based on your specific
                business needs. Contact us for a personalized quote.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
              >
                Get Custom Quote
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-[#FAFAF8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                FAQ
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Find answers to common questions about our services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: "How quickly can you respond to my inquiry?",
                  a: "We typically respond within 24 hours during business days. For urgent matters, please call us directly.",
                },
                {
                  q: "Do you offer free consultation?",
                  a: "Yes, we offer a free 30-minute initial consultation to understand your needs and recommend solutions.",
                },
                {
                  q: "Are your services available online?",
                  a: "Yes, we offer remote consultations and services for clients outside Dhaka.",
                },
                {
                  q: "What documents do I need for tax filing?",
                  a: "We'll provide a complete checklist based on your specific situation after consultation.",
                },
                {
                  q: "Is my financial data secure?",
                  a: "Absolutely. We follow strict confidentiality protocols and never share client information.",
                },
                {
                  q: "Do you serve clients outside Dhaka?",
                  a: "Yes, we serve clients across Bangladesh through our online platform and remote services.",
                },
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-10 text-center shadow-lg border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Ready to Simplify Your Finances?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Get started with a free consultation. Our experts are ready to
                help you.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
              >
                Book Free Consultation
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
