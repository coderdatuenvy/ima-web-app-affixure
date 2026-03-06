"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Track = "brands" | "creators";

const tracks = {
  brands: [
    {
      number: "01",
      emoji: "📋",
      title: "Share Your Brief",
      desc: "Tell us your campaign goals, budget, and target audience. Takes 5 minutes. No long forms.",
    },
    {
      number: "02",
      emoji: "🎯",
      title: "Get Matched",
      desc: "We handpick creators from our vetted network — engagement-verified, niche-fit, audience-authentic.",
    },
    {
      number: "03",
      emoji: "🚀",
      title: "We Handle Everything",
      desc: "Contracts, briefs, content review, ASCI compliance, posting schedules. You approve. We execute.",
    },
  ],
  creators: [
    {
      number: "01",
      emoji: "✍️",
      title: "Apply to Join",
      desc: "Submit your handle and niche. We review engagement quality and audience authenticity — no follower count gate.",
    },
    {
      number: "02",
      emoji: "💼",
      title: "Get Brand Deals",
      desc: "Matched to brands that fit your content and audience. No cold pitching, no chasing invoices.",
    },
    {
      number: "03",
      emoji: "💰",
      title: "Create & Earn",
      desc: "Focus on content. We handle contracts, compliance, and ensure you get paid 80% — on time, every time.",
    },
  ],
};

export default function HowItWorks() {
  const [active, setActive] = useState<Track>("brands");

  return (
    <section id="how-it-works" className="py-24 bg-bg-base">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            How Affixure Works
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Simple, structured, and built for both sides of the equation.
          </p>
        </motion.div>

        {/* Tab toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex rounded-xl border border-border bg-bg-card p-1 gap-1">
            <button
              onClick={() => setActive("brands")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                active === "brands"
                  ? "bg-gold text-bg-base shadow"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              For Brands
            </button>
            <button
              onClick={() => setActive("creators")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                active === "creators"
                  ? "bg-creator text-white shadow"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              For Creators
            </button>
          </div>
        </div>

        {/* Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {tracks[active].map((step, i) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-bg-card border border-border hover:border-gold/20 transition-colors duration-300"
              >
                {/* Step connector line (desktop) */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-16 right-0 translate-x-1/2 w-6 h-px bg-border z-10" />
                )}

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 ${
                    active === "brands" ? "bg-gold/10" : "bg-creator/10"
                  }`}
                >
                  {step.emoji}
                </div>

                <span
                  className={`text-xs font-bold tracking-widest mb-3 ${
                    active === "brands" ? "text-gold" : "text-indigo-400"
                  }`}
                >
                  STEP {step.number}
                </span>

                <h3 className="text-base font-bold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
