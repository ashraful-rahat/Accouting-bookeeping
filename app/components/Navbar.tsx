"use client";

import { gsap } from "gsap";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/* ─── nav links ─── */
const NAV_LINKS = [
  { label: "Home", href: "/", ariaLabel: "Go to home page" },
  { label: "About Us", href: "/about", ariaLabel: "Learn more about us" },
  { label: "Services", href: "/services", ariaLabel: "View our services" },
  { label: "Pricing", href: "/pricing", ariaLabel: "See pricing plans" },
  { label: "Blog", href: "/blog", ariaLabel: "Read our blog" },
  { label: "Contact", href: "/contact", ariaLabel: "Get in touch" },
];

/*
  ─── COLOR PALETTE ───
  Warm slate / charcoal — professional, accounting-firm feel.
  Not colorful. Not blue. Just sharp and trustworthy.

  Header bg  : #FAFAF9  (warm off-white)
  Text       : #1C1917  (warm near-black)
  Accent     : #0D9488  (deep teal — calm, financial, distinct from blue)
  CTA bg     : #134E4A  (dark teal)
  Panel bg   : #0F1A19  (near-black teal)
  Pre-layers : #1A3330 → #0D9488
*/
const ACCENT = "#0D9488";
const PANEL_COLORS = ["#1A3330", "#0D9488"];
const PANEL_BG = "linear-gradient(160deg,#0F1A19 0%,#0D1C1A 55%,#071210 100%)";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openRef = useRef(false);
  const busyRef = useRef(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerEls = useRef<Element[]>([]);

  const plusHRef = useRef<HTMLSpanElement>(null);
  const plusVRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const textInnerRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleRef = useRef<gsap.core.Tween | null>(null);

  const [textLines, setTextLines] = useState(["Menu", "Close"]);

  /* scroll */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* body lock */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* close on desktop resize */
  useEffect(() => {
    const fn = () => {
      if (window.innerWidth >= 768) closeMenu();
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── GSAP init ── */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const pre = preLayersRef.current;
      if (!panel || !pre) return;

      const layers = Array.from(pre.querySelectorAll(".nb-prelayer"));
      preLayerEls.current = layers;

      gsap.set([panel, ...layers], { xPercent: 100 });
      gsap.set(plusHRef.current, { transformOrigin: "50% 50%", rotate: 0 });
      gsap.set(plusVRef.current, { transformOrigin: "50% 50%", rotate: 90 });
      gsap.set(iconRef.current, { rotate: 0, transformOrigin: "50% 50%" });
      gsap.set(textInnerRef.current, { yPercent: 0 });
    });
    return () => ctx.revert();
  }, []);

  /* ── open timeline ── */
  const buildOpenTl = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerEls.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const itemEls = Array.from(
      panel.querySelectorAll<HTMLElement>(".nb-item-label"),
    );
    const numEls = Array.from(
      panel.querySelectorAll<HTMLElement>(
        ".nb-panel-list[data-numbering] .nb-item-link",
      ),
    );

    const layerStates = layers.map((el) => ({
      el,
      start: Number(gsap.getProperty(el, "xPercent")),
    }));
    const panelStart = Number(gsap.getProperty(panel, "xPercent"));

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numEls.length) gsap.set(numEls, { "--nb-num-opacity": 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(
        ls.el,
        { xPercent: ls.start },
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        i * 0.07,
      );
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelAt = lastTime + 0.08;
    const panelDur = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDur, ease: "power4.out" },
      panelAt,
    );

    if (itemEls.length) {
      const at = panelAt + panelDur * 0.15;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.1 },
        },
        at,
      );
      if (numEls.length)
        tl.to(
          numEls,
          {
            duration: 0.6,
            ease: "power2.out",
            "--nb-num-opacity": 1,
            stagger: { each: 0.08 },
          },
          at + 0.1,
        );
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTl();
    if (tl) {
      tl.eventCallback("onComplete", () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTl]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    const panel = panelRef.current;
    const layers = preLayerEls.current;
    if (!panel) return;

    closeTweenRef.current?.kill();
    closeTweenRef.current = gsap.to([...layers, panel], {
      xPercent: 100,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        const itemEls = Array.from(
          panel.querySelectorAll<HTMLElement>(".nb-item-label"),
        );
        const numEls = Array.from(
          panel.querySelectorAll<HTMLElement>(
            ".nb-panel-list[data-numbering] .nb-item-link",
          ),
        );
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
        if (numEls.length) gsap.set(numEls, { "--nb-num-opacity": 0 });
        busyRef.current = false;
      },
    });
  }, []);

  const animateIcon = useCallback((opening: boolean) => {
    spinTweenRef.current?.kill();
    if (opening) {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .to(plusHRef.current, { rotate: 45, duration: 0.5 }, 0)
        .to(
          plusVRef.current,
          { rotate: -45, duration: 0.5 },
          0,
        ) as unknown as gsap.core.Timeline;
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: "power3.inOut" } })
        .to(plusHRef.current, { rotate: 0, duration: 0.35 }, 0)
        .to(
          plusVRef.current,
          { rotate: 90, duration: 0.35 },
          0,
        ) as unknown as gsap.core.Timeline;
    }
  }, []);

  const animateText = useCallback((opening: boolean) => {
    const inner = textInnerRef.current;
    if (!inner) return;
    textCycleRef.current?.kill();

    const cur = opening ? "Menu" : "Close";
    const target = opening ? "Close" : "Menu";
    const seq = [cur];
    let last = cur;
    for (let i = 0; i < 3; i++) {
      last = last === "Menu" ? "Close" : "Menu";
      seq.push(last);
    }
    if (last !== target) seq.push(target);
    seq.push(target);

    setTextLines(seq);
    gsap.set(inner, { yPercent: 0 });
    const finalShift = ((seq.length - 1) / seq.length) * 100;
    textCycleRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + seq.length * 0.07,
      ease: "power4.out",
    });
  }, []);

  const toggle = useCallback(() => {
    const next = !openRef.current;
    openRef.current = next;
    setOpen(next);
    if (next) {
      playOpen();
    } else {
      playClose();
    }
    animateIcon(next);
    animateText(next);
  }, [playOpen, playClose, animateIcon, animateText]);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    playClose();
    animateIcon(false);
    animateText(false);
  }, [playClose, animateIcon, animateText]);

  /* click-away */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(e.target as Node)
      )
        closeMenu();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, closeMenu]);

  return (
    <>
      {/* ══════════════════════════════
          HEADER - Increased Height
      ══════════════════════════════ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "#FAFAF9",
          boxShadow: scrolled
            ? "0 4px 24px rgba(13,148,136,.10), 0 1px 0 rgba(0,0,0,.06)"
            : "0 1px 0 rgba(0,0,0,.06)",
        }}
      >
        <nav
          className="mx-auto max-w-7xl px-6 lg:px-8"
          aria-label="Main navigation"
        >
          {/* Increased height from h-17.5 to h-20 (80px) */}
          <div className="flex h-20 items-center">
            {/* ── Logo: text-only, no icon ── */}
            <Link href="/" className="shrink-0 mr-10 group select-none">
              <div className="flex flex-col leading-none gap-0.75">
                {/* main wordmark - increased size slightly */}
                <div className="flex items-baseline gap-px">
                  <span
                    className="text-2xl font-black tracking-[-1px] leading-none"
                    style={{ color: "#1C1917" }}
                  >
                    Hisab
                  </span>
                  <span
                    className="text-2xl font-black tracking-[-1px] leading-none"
                    style={{ color: ACCENT }}
                  >
                    BD
                  </span>
                </div>
                {/* tagline */}
                <span
                  className="text-[10px] font-semibold tracking-[1.8px] uppercase leading-none"
                  style={{ color: "#A8A29E" }}
                >
                  Accounting &amp; Tax
                </span>
              </div>
            </Link>

            {/* ── Desktop nav links - consistent font styling ── */}
            <ul
              className="hidden md:flex items-center gap-0 flex-1 justify-center list-none m-0 p-0"
              role="list"
            >
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-label={l.ariaLabel}
                    className="nb-nav-link relative px-5 py-2.5 text-[15px] font-medium leading-none inline-flex items-center group transition-colors duration-150"
                    style={{
                      color: "#44403C",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    <span className="relative z-10 group-hover:text-[#0D9488] transition-colors duration-150">
                      {l.label}
                    </span>
                    {/* teal underline slide-in */}
                    <span
                      className="absolute bottom-0 left-5 right-5 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                      style={{ background: ACCENT }}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:flex items-center shrink-0 ml-auto">
              <Link
                href="/contact"
                className="relative px-6 py-2.5 text-[14px] font-semibold tracking-[0.1px] text-white rounded-lg overflow-hidden group inline-block transition-shadow duration-200 hover:shadow-lg"
                style={{
                  background: "#134E4A",
                  boxShadow: "0 0 0 0 rgba(13,148,136,0)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#0D9488";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#134E4A";
                }}
              >
                Free Consultation
              </Link>
            </div>

            {/* ── Mobile toggle ── */}
            <button
              ref={toggleBtnRef}
              onClick={toggle}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="nb-panel"
              className="md:hidden ml-auto inline-flex items-center gap-1.5 bg-transparent border-0 cursor-pointer font-semibold text-[14px] leading-none"
              style={{ color: "#1C1917", fontFamily: "'DM Sans', sans-serif" }}
            >
              <span
                className="relative inline-block h-[1em] overflow-hidden"
                aria-hidden="true"
              >
                <span ref={textInnerRef} className="flex flex-col leading-none">
                  {textLines.map((t, i) => (
                    <span key={i} className="block h-[1em] leading-none">
                      {t}
                    </span>
                  ))}
                </span>
              </span>
              <span
                ref={iconRef}
                className="relative w-3.5 h-3.5 inline-flex items-center justify-center"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="absolute left-1/2 top-1/2 w-full h-[1.5px] bg-current rounded -translate-x-1/2 -translate-y-1/2"
                />
                <span
                  ref={plusVRef}
                  className="absolute left-1/2 top-1/2 w-full h-[1.5px] bg-current rounded -translate-x-1/2 -translate-y-1/2"
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ══════════════════════════════
          MOBILE SLIDE PANEL
      ══════════════════════════════ */}
      <div className="md:hidden">
        {/* stagger pre-layers */}
        <div
          ref={preLayersRef}
          className="fixed top-0 right-0 bottom-0 w-full z-55 pointer-events-none"
        >
          {PANEL_COLORS.map((c, i) => (
            <div
              key={i}
              className="nb-prelayer absolute inset-0"
              style={{ background: c }}
            />
          ))}
        </div>

        {/* main panel */}
        <div
          id="nb-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-hidden={!open}
          className="fixed top-0 right-0 bottom-0 w-full z-60 flex flex-col overflow-y-auto"
          style={{ background: PANEL_BG }}
        >
          {/* panel top bar */}
          <div
            className="flex items-center justify-between px-8 shrink-0"
            style={{
              height: "70px",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {/* logo inside panel */}
            <div className="flex flex-col leading-none gap-0.75">
              <div className="flex items-baseline gap-px">
                <span className="text-[22px] font-black tracking-[-1px] leading-none text-white">
                  Hisab
                </span>
                <span
                  className="text-[22px] font-black tracking-[-1px] leading-none"
                  style={{ color: ACCENT }}
                >
                  BD
                </span>
              </div>
              <span
                className="text-[9px] font-semibold tracking-[1.8px] uppercase leading-none"
                style={{ color: "#5EEAD4" }}
              >
                Accounting &amp; Tax
              </span>
            </div>

            {/* ── Close × button ── */}
            <button
              onClick={closeMenu}
              aria-label="Close navigation menu"
              type="button"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.5)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.08)";
                el.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "transparent";
                el.style.color = "rgba(255,255,255,0.5)";
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <line x1="3" y1="3" x2="13" y2="13" />
                <line x1="13" y1="3" x2="3" y2="13" />
              </svg>
            </button>
          </div>

          {/* nav links */}
          <div className="flex-1 flex flex-col px-8 pt-8 pb-10">
            <ul
              className="nb-panel-list list-none m-0 p-0 flex flex-col"
              role="list"
              data-numbering=""
            >
              {NAV_LINKS.map((l, idx) => (
                <li
                  key={l.href}
                  className="overflow-hidden leading-none"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <Link
                    href={l.href}
                    aria-label={l.ariaLabel}
                    data-index={idx + 1}
                    onClick={closeMenu}
                    className="nb-item-link relative inline-block font-bold text-[3rem] leading-[1.2] tracking-[-2px] uppercase pr-[1.8em] no-underline py-1 transition-colors duration-150"
                    style={{
                      color: "#fff",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = ACCENT;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#fff";
                    }}
                  >
                    <span
                      className="nb-item-label inline-block"
                      style={{ transformOrigin: "50% 100%" }}
                    >
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center w-full py-4 rounded-xl font-semibold text-[15px] text-white active:scale-[0.98] transition-all duration-200"
                style={{
                  background: ACCENT,
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#0F766E";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = ACCENT;
                }}
              >
                Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800;9..40,900&display=swap');
        
        * {
          font-family: 'DM Sans', sans-serif;
        }
        
        .nb-panel-list[data-numbering] { counter-reset: nbItem; }
        .nb-panel-list[data-numbering] .nb-item-link::after {
          counter-increment: nbItem;
          content: counter(nbItem, decimal-leading-zero);
          position: absolute; top: 0.18em; right: 0;
          font-size: 12px; font-weight: 500;
          color: ${ACCENT};
          letter-spacing: 0; pointer-events: none; user-select: none;
          opacity: var(--nb-num-opacity, 0);
        }
      `}</style>
    </>
  );
}
