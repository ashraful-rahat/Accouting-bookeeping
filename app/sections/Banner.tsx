"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ─── slides config ─── */
const SLIDES = [
  {
    image: "/banner1.jpg",
    tag: "Tax Advisory",
    headline: ["Your finances,", "handled properly."],
    sub: "Expert tax filing and bookkeeping tailored for Bangladeshi businesses — accurate, confidential, on time.",
  },
  {
    image: "/banner2.jpg",
    tag: "Business Accounting",
    headline: ["Numbers that", "tell your story."],
    sub: "Real-time financial insights and advisory services that help you make better decisions, faster.",
  },
];

const ACCENT = "#0D9488";
const DURATION = 5000; // ms per slide

export default function Banner() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    /* progress bar */
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 100 / (DURATION / 50);
      });
    }, 50);

    /* slide advance */
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, DURATION);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, []);

  /* restart timer whenever slide changes */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 100 / (DURATION / 50)));
    }, 50);
    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [index]);

  const goTo = (i: number) => {
    setIndex(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, DURATION);
  };

  const slide = SLIDES[index];

  return (
    <section className="banner-root">
      {/* ── background images ── */}
      <div className="banner-bg">
        <AnimatePresence mode="sync">
          <motion.div
            key={index}
            className="banner-img-wrap"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={slide.image}
              alt={slide.tag}
              className="banner-img"
              fill
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* layered overlay: dark bottom-up + teal tint top-left */}
        <div className="banner-overlay-dark" />
        <div className="banner-overlay-teal" />
      </div>

      {/* ── content ── */}
      <div className="banner-content">
        {/* eyebrow tag */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`tag-${index}`}
            className="banner-tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span className="banner-tag-dot" />
            {slide.tag}
          </motion.div>
        </AnimatePresence>

        {/* headline */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={`h-${index}`}
            className="banner-h1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.05,
            }}
          >
            {slide.headline[0]}
            <br />
            <em className="banner-h1-em">{slide.headline[1]}</em>
          </motion.h1>
        </AnimatePresence>

        {/* subheadline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`p-${index}`}
            className="banner-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.12 }}
          >
            {slide.sub}
          </motion.p>
        </AnimatePresence>

        {/* CTAs */}
        <motion.div
          className="banner-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <Link href="/contact" className="banner-btn-primary">
            Free Consultation
          </Link>
          <Link href="/services" className="banner-btn-ghost">
            Our Services
          </Link>
        </motion.div>

        {/* trust row */}
        <motion.div
          className="banner-trust"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          {["NBR Registered", "100% Confidential", "Dhaka-based Team"].map(
            (t) => (
              <div key={t} className="banner-trust-item">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <circle
                    cx="6.5"
                    cy="6.5"
                    r="6"
                    stroke={ACCENT}
                    strokeWidth="1"
                  />
                  <polyline
                    points="3.5,6.5 5.5,8.5 9.5,4.5"
                    stroke={ACCENT}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t}
              </div>
            ),
          )}
        </motion.div>
      </div>

      {/* ── slide controls (bottom-right) ── */}
      <div className="banner-controls">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`banner-dot ${i === index ? "active" : ""}`}
          >
            {i === index && (
              <svg className="banner-dot-ring" viewBox="0 0 28 28" fill="none">
                <circle
                  cx="14"
                  cy="14"
                  r="12"
                  stroke={ACCENT}
                  strokeWidth="1.5"
                  strokeDasharray={`${2 * Math.PI * 12}`}
                  strokeDashoffset={`${2 * Math.PI * 12 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                  style={{ transition: "stroke-dashoffset 0.05s linear" }}
                  transform="rotate(-90 14 14)"
                />
              </svg>
            )}
            <span className="banner-dot-inner" />
          </button>
        ))}
      </div>

      {/* ── slide number ── */}
      <div className="banner-counter">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="banner-counter-num"
          >
            0{index + 1}
          </motion.span>
        </AnimatePresence>
        <span className="banner-counter-sep" />
        <span className="banner-counter-total">0{SLIDES.length}</span>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');

        .banner-root {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 560px;
          overflow: hidden;
          background: #060e0d;
        }

        /* ── background ── */
        .banner-bg { position: absolute; inset: 0; }
        .banner-img-wrap { position: absolute; inset: 0; }
        .banner-img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center;
          display: block;
        }
        .banner-overlay-dark {
          position: absolute; inset: 0;
          background: linear-gradient(
            to right,
            rgba(4,12,11,0.88) 0%,
            rgba(4,12,11,0.65) 55%,
            rgba(4,12,11,0.25) 100%
          );
        }
        .banner-overlay-teal {
          position: absolute; inset: 0;
          background: radial-gradient(
            ellipse at 0% 100%,
            rgba(13,148,136,0.18) 0%,
            transparent 60%
          );
          pointer-events: none;
        }

        /* ── content ── */
        .banner-content {
          position: relative; z-index: 10;
          display: flex; flex-direction: column;
          justify-content: center;
          height: 100%;
          padding: 88px clamp(24px, 6vw, 96px) clamp(40px, 6vh, 72px);
          max-width: 820px;
        }

        /* eyebrow */
        .banner-tag {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px; font-weight: 500;
          letter-spacing: 2.5px; text-transform: uppercase;
          color: #0D9488;
          margin-bottom: 20px;
        }
        .banner-tag-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #0D9488; flex-shrink: 0;
        }

        /* headline */
        .banner-h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(44px, 7.5vw, 82px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.5px;
          color: #FAFAF9;
          margin: 0 0 20px;
        }
        .banner-h1-em {
          font-style: italic;
          color: #0D9488;
        }

        /* sub */
        .banner-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(14px, 1.5vw, 16px);
          font-weight: 300;
          line-height: 1.75;
          color: rgba(250,250,249,0.65);
          max-width: 480px;
          margin: 0 0 36px;
        }

        /* ctas */
        .banner-ctas { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 36px; }
        .banner-btn-primary {
          display: inline-block;
          padding: 13px 30px;
          background: #0D9488;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
          letter-spacing: 0.2px;
        }
        .banner-btn-primary:hover { background: #0F766E; transform: translateY(-1px); }

        .banner-btn-ghost {
          display: inline-block;
          padding: 12px 28px;
          border: 1px solid rgba(250,250,249,0.25);
          color: rgba(250,250,249,0.85);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 400;
          border-radius: 8px;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, transform 0.15s;
          letter-spacing: 0.2px;
        }
        .banner-btn-ghost:hover {
          border-color: rgba(250,250,249,0.55);
          color: #fff;
          transform: translateY(-1px);
        }

        /* trust */
        .banner-trust { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        .banner-trust-item {
          display: flex; align-items: center; gap: 7px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; font-weight: 400;
          color: rgba(250,250,249,0.45);
          letter-spacing: 0.3px;
        }

        /* controls (dots) */
        .banner-controls {
          position: absolute; z-index: 20;
          right: clamp(24px, 4vw, 56px);
          bottom: clamp(36px, 6vh, 64px);
          display: flex; flex-direction: column; align-items: center; gap: 10px;
        }
        .banner-dot {
          position: relative;
          width: 28px; height: 28px;
          display: flex; align-items: center; justify-content: center;
          background: transparent; border: none; cursor: pointer; padding: 0;
        }
        .banner-dot-inner {
          width: 5px; height: 5px; border-radius: 50%;
          background: rgba(250,250,249,0.35);
          transition: background 0.2s;
          display: block;
        }
        .banner-dot.active .banner-dot-inner {
          background: #0F766E;
        }
        .banner-dot-ring {
          position: absolute; inset: 0;
          width: 28px; height: 28px;
        }

        /* counter */
        .banner-counter {
          position: absolute; z-index: 20;
          right: clamp(24px, 4vw, 56px);
          top: 50%;
          transform: translateY(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 6px;
        }
        .banner-counter-num {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 500;
          color: rgba(250,250,249,0.80);
        }
        .banner-counter-sep {
          display: block; width: 1px; height: 28px;
          background: rgba(250,250,249,0.20);
        }
        .banner-counter-total {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 400;
          color: rgba(250,250,249,0.30);
        }

        /* ── mobile ── */
        @media (max-width: 640px) {
          .banner-counter { display: none; }
          .banner-controls {
            right: 50%; transform: translateX(50%);
            bottom: 24px; flex-direction: row;
          }
        }
      `}</style>
    </section>
  );
}
