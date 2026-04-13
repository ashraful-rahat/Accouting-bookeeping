"use client";

import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
  FaArrowRight,
  FaBuilding,
  FaChartLine,
  FaCheck,
  FaFileInvoiceDollar,
  FaShieldAlt,
  FaTimes,
} from "react-icons/fa";

const PRICING_PLANS = [
  {
    id: 1,
    name: "Essential",
    monthlyPrice: "5,000",
    yearlyPrice: "51,000",
    period: "month",
    description: "Perfect for startups and small businesses",
    icon: FaBuilding,
    color: "teal",
    features: [
      { name: "Monthly Bookkeeping", included: true },
      { name: "Financial Statements", included: true },
      { name: "Bank Reconciliation", included: true },
      { name: "Income Tax Return Filing", included: true },
      { name: "VAT Registration", included: false },
      { name: "Payroll Management", included: false },
      { name: "Audit Support", included: false },
      { name: "Dedicated Account Manager", included: false },
      { name: "24/7 Priority Support", included: false },
    ],
    popular: false,
    buttonText: "Get Started",
  },
  {
    id: 2,
    name: "Professional",
    monthlyPrice: "12,000",
    yearlyPrice: "122,400",
    period: "month",
    description: "Ideal for growing businesses",
    icon: FaChartLine,
    color: "teal",
    features: [
      { name: "Monthly Bookkeeping", included: true },
      { name: "Financial Statements", included: true },
      { name: "Bank Reconciliation", included: true },
      { name: "Income Tax Return Filing", included: true },
      { name: "VAT Registration", included: true },
      { name: "Payroll Management", included: true },
      { name: "Audit Support", included: true },
      { name: "Dedicated Account Manager", included: false },
      { name: "24/7 Priority Support", included: false },
    ],
    popular: true,
    buttonText: "Get Started",
  },
  {
    id: 3,
    name: "Enterprise",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    period: "custom",
    description: "For large enterprises and corporations",
    icon: FaShieldAlt,
    color: "teal",
    features: [
      { name: "Monthly Bookkeeping", included: true },
      { name: "Financial Statements", included: true },
      { name: "Bank Reconciliation", included: true },
      { name: "Income Tax Return Filing", included: true },
      { name: "VAT Registration", included: true },
      { name: "Payroll Management", included: true },
      { name: "Audit Support", included: true },
      { name: "Dedicated Account Manager", included: true },
      { name: "24/7 Priority Support", included: true },
    ],
    popular: false,
    buttonText: "Contact Sales",
  },
];

const ADD_ON_SERVICES = [
  {
    name: "Tax Planning & Advisory",
    price: "3,000",
    period: "session",
    description:
      "Expert tax planningg strategies to minimize your tax liability",
    icon: FaFileInvoiceDollar,
  },
  {
    name: "Company Registration",
    price: "15,000",
    period: "one-time",
    description: "Complete company formation with RJSC and all authorities",
    icon: FaBuilding,
  },
  {
    name: "Audit & Assurance",
    price: "25,000",
    period: "year",
    description: "Statutory audit and compliance review services",
    icon: FaShieldAlt,
  },
  {
    name: "Financial Consulting",
    price: "5,000",
    period: "hour",
    description: "Strategic financial advice for business growth",
    icon: FaChartLine,
  },
];

const FAQS = [
  {
    q: "Can I switch plans anytime?",
    a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect from the next billing cycle.",
  },
  {
    q: "Are there any hidden fees?",
    a: "No, our pricing is transparent. You only pay for the plan and add-ons you select.",
  },
  {
    q: "Do you offer discounts for annual payment?",
    a: "Yes, we offer 15% discounnt on annual payments for all plans.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, we offer a 14-day free trial for the Professional plan. No credit card required.",
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );

  const getDisplayPrice = (plan: (typeof PRICING_PLANS)[0]) => {
    if (plan.monthlyPrice === "Custom") return "Custom";
    if (billingCycle === "monthly") return plan.monthlyPrice;
    return plan.yearlyPrice;
  };

  const getPeriodText = (plan: (typeof PRICING_PLANS)[0]) => {
    if (plan.monthlyPrice === "Custom") return "";
    if (billingCycle === "monthly") return "month";
    return "year";
  };

  return (
    <>
      <Head>
        <title>
          Pricing | HisabBD - Affordable Accounting & Tax Services in Bangladesh
        </title>
        <meta
          name="description"
          content="Transparent pricing for professional accounting, tax filing, and financial advisory services in Bangladesh."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8] pt-28">
        {/* Hero Section */}
        <section className="relative bg-linear-to-br from-teal-50 via-white to-amber-50 py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Pricing
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Simple,{" "}
                <span className="text-teal-600">Transparent Pricing</span>
              </h1>
              <p className="text-base text-gray-600">
                Choose the perfect plan for your business needs. No hidden fees,
                no surprises.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              {PRICING_PLANS.map((plan) => {
                const Icon = plan.icon;
                const displayPrice = getDisplayPrice(plan);
                const periodText = getPeriodText(plan);
                const isPopular = plan.popular;
                const isCustom = displayPrice === "Custom";

                return (
                  <div
                    key={plan.id}
                    className={`relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all ${
                      isPopular ? "ring-2 ring-teal-500" : ""
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-bl-lg">
                          Most Popular
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-teal-600" />
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-gray-500 text-xs mb-3">
                        {plan.description}
                      </p>

                      <div className="mb-4">
                        {isCustom ? (
                          <div className="text-2xl font-bold text-gray-900">
                            Custom
                          </div>
                        ) : (
                          <>
                            <div className="flex items-baseline gap-1">
                              <span className="text-2xl font-bold text-gray-900">
                                ৳{displayPrice}
                              </span>
                              <span className="text-gray-400 text-xs">
                                /{periodText}
                              </span>
                            </div>
                            {billingCycle === "yearly" && !isCustom && (
                              <div className="text-xs text-teal-600 mt-1">
                                Save 15% vs monthly
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <Link
                        href="/contact"
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition ${
                          isPopular
                            ? "bg-teal-600 text-white hover:bg-teal-700"
                            : "border border-gray-300 text-gray-700 hover:border-teal-600 hover:text-teal-600"
                        }`}
                      >
                        {plan.buttonText}
                        <FaArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 p-6">
                      <p className="font-semibold text-gray-900 text-sm mb-3">
                        What&lsquo;s included:
                      </p>
                      <div className="space-y-2">
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            {feature.included ? (
                              <FaCheck className="w-3 h-3 text-teal-500 shrink-0" />
                            ) : (
                              <FaTimes className="w-3 h-3 text-gray-300 shrink-0" />
                            )}
                            <span
                              className={`text-xs ${feature.included ? "text-gray-600" : "text-gray-400"}`}
                            >
                              {feature.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Add-on Services */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Add-on Services
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Additional Services You Might Need
              </h2>
              <p className="text-gray-600 text-sm">
                Customize your plan with these add-on services
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ADD_ON_SERVICES.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#FAFAF8] rounded-xl p-5 border border-gray-100 hover:shadow-md transition"
                  >
                    <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center mb-2">
                      <Icon className="w-4 h-4 text-teal-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-0.5">
                      {service.name}
                    </h3>
                    <p className="text-gray-500 text-xs mb-2">
                      {service.description}
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-bold text-gray-900">
                        ৳{service.price}
                      </span>
                      <span className="text-xs text-gray-400">
                        /{service.period}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Compare All Features
              </h2>
              <p className="text-gray-600 text-sm">
                See what each plan includes in detail
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl overflow-hidden shadow-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                      Feature
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
                      Essential
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-teal-600 bg-teal-50">
                      Professional
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {PRICING_PLANS[0].features.map((feature, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 text-xs text-gray-600">
                        {feature.name}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        {PRICING_PLANS[0].features[idx].included ? (
                          <FaCheck className="w-3.5 h-3.5 text-teal-500 mx-auto" />
                        ) : (
                          <FaTimes className="w-3.5 h-3.5 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        {PRICING_PLANS[1].features[idx].included ? (
                          <FaCheck className="w-3.5 h-3.5 text-teal-500 mx-auto" />
                        ) : (
                          <FaTimes className="w-3.5 h-3.5 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        {PRICING_PLANS[2].features[idx].included ? (
                          <FaCheck className="w-3.5 h-3.5 text-teal-500 mx-auto" />
                        ) : (
                          <FaTimes className="w-3.5 h-3.5 text-gray-300 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-3">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                FAQ
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-sm">
                Have questions? We&lsquo;ve got answers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-[#FAFAF8] rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 text-sm mb-1.5">
                    {faq.q}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {faq.a}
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
