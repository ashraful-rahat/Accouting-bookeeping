import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HisabBD",
  description: "Accounting & Tax",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/*
        suppressHydrationWarning on <body> is the official Next.js fix for
        browser extensions (ColorZilla, Grammarly, LastPass, etc.) that inject
        attributes into the DOM before React hydrates.
        It ONLY suppresses warnings one level deep — it does NOT hide real bugs
        inside your components.
      */}
      <body
        className="min-h-full flex flex-col bg-white text-black"
        suppressHydrationWarning
      >
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer></Footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
