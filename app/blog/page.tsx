"use client";

import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookmark,
  FaBuilding,
  FaCalendarAlt,
  FaChartLine,
  FaFileInvoiceDollar,
  FaLightbulb,
  FaRegClock,
  FaShare,
  FaUser,
} from "react-icons/fa";

// Blog post data
const BLOG_POSTS = [
  {
    id: 1,
    title: "A Complete Guide to Income Tax Return Filing in Bangladesh",
    excerpt:
      "Learn everything you need to know about filing income tax returns in Bangladesh, including deadlines, documents required, and common mistakes to avoid.",
    content: "Full content here...",
    category: "Tax Guide",
    author: "Md. Rafiqul Islam",
    authorRole: "Managing Partner, CA",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "/banner1.jpg",
    slug: "complete-guide-income-tax-return-bangladesh",
    featured: true,
    tags: ["Tax", "Income Tax", "NBR"],
  },
  {
    id: 2,
    title: "VAT Registration Process for Small Businesses in 2024",
    excerpt:
      "Step-by-step guide to VAT registration for small and medium enterprises in Bangladesh. Everything you need to know about the new VAT law.",
    content: "Full content here...",
    category: "VAT",
    author: "Nusrat Jahan",
    authorRole: "Senior Tax Advisor",
    date: "March 10, 2024",
    readTime: "6 min read",
    image: "/banner2.jpg",
    slug: "vat-registration-process-small-businesses",
    featured: false,
    tags: ["VAT", "Business", "Registration"],
  },
  {
    id: 3,
    title: "Top 5 Accounting Mistakes That Cost Your Business Money",
    excerpt:
      "Avoid these common accounting errors that can hurt your business finances. Learn how proper bookkeeping can save you money.",
    content: "Full content here...",
    category: "Accounting",
    author: "Ariful Hoque",
    authorRole: "Corporate Affairs",
    date: "March 5, 2024",
    readTime: "5 min read",
    image: "/about.jpg",
    slug: "top-accounting-mistakes-cost-business",
    featured: false,
    tags: ["Accounting", "Bookkeeping", "Business Tips"],
  },
  {
    id: 4,
    title: "How to Choose the Right Accounting Software for Your Business",
    excerpt:
      "Compare popular accounting software options available in Bangladesh and find the best fit for your business needs.",
    content: "Full content here...",
    category: "Technology",
    author: "Md. Rafiqul Islam",
    authorRole: "Managing Partner, CA",
    date: "February 28, 2024",
    readTime: "7 min read",
    image: "/banner1.jpg",
    slug: "choose-right-accounting-software",
    featured: false,
    tags: ["Software", "Technology", "Digital"],
  },
  {
    id: 5,
    title: "Understanding Corporate Tax Rates in Bangladesh",
    excerpt:
      "A comprehensive breakdown of corporate tax rates, exemptions, and benefits for different types of businesses in Bangladesh.",
    content: "Full content here...",
    category: "Tax Guide",
    author: "Nusrat Jahan",
    authorRole: "Senior Tax Advisor",
    date: "February 20, 2024",
    readTime: "9 min read",
    image: "/banner2.jpg",
    slug: "corporate-tax-rates-bangladesh",
    featured: false,
    tags: ["Corporate Tax", "Tax Rate", "Business"],
  },
  {
    id: 6,
    title: "Financial Planning Tips for Startup Success",
    excerpt:
      "Essential financial planning strategies for new businesses to ensure sustainable growth and avoid common pitfalls.",
    content: "Full content here...",
    category: "Advisory",
    author: "Ariful Hoque",
    authorRole: "Corporate Affairs",
    date: "February 15, 2024",
    readTime: "6 min read",
    image: "/about.jpg",
    slug: "financial-planning-tips-startup",
    featured: false,
    tags: ["Startup", "Financial Planning", "Advisory"],
  },
];

// Helper function to get category color
const getCategoryColor = (category: string) => {
  switch (category) {
    case "Tax Guide":
      return "bg-teal-50 text-teal-600";
    case "Accounting":
      return "bg-amber-50 text-amber-600";
    case "VAT":
      return "bg-rose-50 text-rose-600";
    case "Advisory":
      return "bg-emerald-50 text-emerald-600";
    case "Technology":
      return "bg-purple-50 text-purple-600";
    default:
      return "bg-teal-50 text-teal-600";
  }
};

// Helper function to get category icon
const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Tax Guide":
      return <FaFileInvoiceDollar className="w-5 h-5" />;
    case "Accounting":
      return <FaChartLine className="w-5 h-5" />;
    case "Advisory":
      return <FaBuilding className="w-5 h-5" />;
    case "Technology":
      return <FaLightbulb className="w-5 h-5" />;
    default:
      return <FaFileInvoiceDollar className="w-5 h-5" />;
  }
};

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<
    (typeof BLOG_POSTS)[0] | null
  >(null);

  // If a post is selected, show single post view
  if (selectedPost) {
    return (
      <>
        <Head>
          <title>{selectedPost.title} | HisabBD Blog</title>
          <meta name="description" content={selectedPost.excerpt} />
        </Head>

        <main className="min-h-screen bg-[#FAFAF8] pt-28">
          <article className="max-w-4xl mx-auto px-6 py-12">
            {/* Back Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-600 mb-8 transition group"
            >
              <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
              Back to Blog
            </button>

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span
                  className={`${getCategoryColor(selectedPost.category)} text-sm font-semibold px-3 py-1 rounded-full`}
                >
                  {selectedPost.category}
                </span>
                <span className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaCalendarAlt className="w-4 h-4" />
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaRegClock className="w-4 h-4" />
                  {selectedPost.readTime}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {selectedPost.title}
              </h1>
              <div className="flex items-center justify-between py-4 border-y border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <FaUser className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedPost.author}
                    </p>
                    <p className="text-sm text-gray-500">
                      {selectedPost.authorRole}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="p-2 text-gray-400 hover:text-teal-600 transition">
                    <FaBookmark className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-teal-600 transition">
                    <FaShare className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="relative h-96 rounded-xl overflow-hidden mb-8 shadow-lg">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {selectedPost.excerpt}
              </p>
              <div className="bg-gradient-to-r from-teal-50 to-amber-50 p-6 rounded-xl my-8 border-l-4 border-teal-500">
                <p className="text-gray-700 italic">
                  This comprehensive guide provides detailed information about{" "}
                  {selectedPost.title.toLowerCase()}. Complete with step-by-step
                  instructions, expert tips, and actionable advice for
                  Bangladeshi businesses and individuals.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                Key Takeaways
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Important point one about this topic</li>
                <li>Second crucial insight for your business</li>
                <li>Practical tips you can implement today</li>
                <li>Common mistakes to avoid</li>
              </ul>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-medium text-gray-500">Tags:</span>
                {selectedPost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-teal-50 hover:text-teal-600 transition cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author Bio */}
            <div className="mt-10 p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex gap-4">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FaUser className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {selectedPost.author}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  {selectedPost.authorRole}
                </p>
                <p className="text-sm text-gray-600">
                  Experienced professional helping Bangladeshi businesses
                  navigate financial regulations and achieve sustainable growth
                  with practical, actionable advice.
                </p>
              </div>
            </div>
          </article>
        </main>
      </>
    );
  }

  // Blog Listing View
  const featuredPost = BLOG_POSTS.find((post) => post.featured);
  const regularPosts = BLOG_POSTS.filter((post) => !post.featured);

  return (
    <>
      <Head>
        <title>Blog | HisabBD - Accounting & Tax Insights for Bangladesh</title>
        <meta
          name="description"
          content="Expert insights, tax guides, and accounting tips for businesses and individuals in Bangladesh."
        />
      </Head>

      <main className="min-h-screen bg-[#FAFAF8] pt-28">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 text-teal-600 text-sm font-medium mb-4">
                <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                Our Blog
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Expert Insights on
                <br />
                <span className="text-teal-600">Accounting & Tax</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Stay updated with the latest tax laws, accounting tips, and
                financial strategies to help your business grow and stay
                compliant.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setSelectedPost(featuredPost)}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-80 md:h-full">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-8 md:p-10">
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span
                        className={`${getCategoryColor(featuredPost.category)} text-xs font-semibold px-3 py-1 rounded-full`}
                      >
                        {featuredPost.category}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <FaCalendarAlt className="w-3 h-3" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <FaRegClock className="w-3 h-3" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                          <FaUser className="w-4 h-4 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {featuredPost.author}
                          </p>
                          <p className="text-xs text-gray-500">
                            {featuredPost.authorRole}
                          </p>
                        </div>
                      </div>
                      <button className="inline-flex items-center gap-2 text-teal-600 font-medium hover:gap-3 transition-all">
                        Read Article
                        <FaArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* All Blog Posts Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                All Articles
              </h2>
              <div className="w-16 h-1 bg-teal-600 rounded-full mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer border border-gray-100"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span
                        className={`${getCategoryColor(post.category)} text-xs font-semibold px-2.5 py-1 rounded-full`}
                      >
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <FaCalendarAlt className="w-3 h-3" />
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-teal-600 transition">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <FaUser className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {post.author}
                        </span>
                      </div>
                      <button className="inline-flex items-center gap-1 text-teal-600 text-sm font-medium group-hover:gap-2 transition-all">
                        Read More
                        <FaArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <div className="text-4xl mb-4">📧</div>
              <h2 className="text-3xl font-bold text-white mb-3">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-teal-100 mb-6">
                Get the latest tax updates, accounting tips, and financial
                insights delivered to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-teal-200 text-xs mt-4">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
