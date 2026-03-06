"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const WORDS = ["Marketing Agency.", "Growth Engine.", "Creator Network."];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = WORDS[wordIdx];
    const speed = isDeleting ? 45 : 75;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        const next = current.slice(0, displayed.length - 1);
        setDisplayed(next);
        if (next === "") {
          setIsDeleting(false);
          setWordIdx((i) => (i + 1) % WORDS.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIdx]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Gradient orbs — ambient lighting, pure CSS */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gold — top left, primary brand warmth */}
        <div
          className="absolute -top-24 -left-24 w-[700px] h-[700px] rounded-full blur-[130px] opacity-35"
          style={{ background: "radial-gradient(circle, #E8BC52, transparent 70%)" }}
        />
        {/* Electric blue — bottom right, creator track depth */}
        <div
          className="absolute -bottom-24 -right-24 w-[800px] h-[800px] rounded-full blur-[150px] opacity-30"
          style={{ background: "radial-gradient(circle, #2E2EFF, transparent 70%)" }}
        />
        {/* Electric blue accent — top right, three-point lighting */}
        <div
          className="absolute top-[12%] right-[8%] w-[280px] h-[280px] rounded-full blur-[90px] opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #5252FF, transparent 70%)" }}
        />
        {/* Warm center ambient — ties the two colors together */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.10]"
          style={{ background: "radial-gradient(circle, #E8BC52, transparent 60%)" }}
        />
      </div>

      {/* Dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #F0EDE8 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/25 bg-gold/8 text-gold text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Influencer Marketing · Made for India
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6"
          >
            <span className="text-text-primary">Connecting Brands</span>
            <br />
            <span className="text-text-primary">with India&rsquo;s Best</span>
            <br />
            <span className="text-gold">
              {displayed}
              <span className="inline-block w-0.5 h-[0.85em] bg-gold ml-0.5 align-middle animate-pulse" />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We partner authentic Indian creators with brands that mean business.
            Vetted talent, contracts handled, ASCI-compliant — every campaign.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-gold text-bg-base font-semibold rounded-xl hover:bg-gold-light transition-all duration-200 hover:shadow-[0_0_50px_rgba(232,188,82,0.35)] text-center text-base"
            >
              Launch a Campaign
            </Link>
            <Link
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-creator text-white font-semibold rounded-xl hover:bg-creator-light transition-all duration-200 hover:shadow-[0_0_50px_rgba(46,46,255,0.40)] text-center text-base"
            >
              Join as Creator
            </Link>
          </motion.div>

          {/* Micro proof */}
          <motion.p
            variants={item}
            className="mt-8 text-text-muted text-sm"
          >
            Trusted by creators & brands across India &nbsp;·&nbsp; 100% ASCI Compliant
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
          >
            <path
              d="M8 3v10M3 9l5 4 5-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
