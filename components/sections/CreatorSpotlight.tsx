"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const tiers = [
  { name: "Nano", followers: "1K – 10K", minEr: ">6%", rate: "₹3K – ₹10K" },
  { name: "Micro", followers: "10K – 100K", minEr: ">4%", rate: "₹10K – ₹50K" },
  { name: "Mid", followers: "100K – 500K", minEr: ">2.5%", rate: "₹50K – ₹2L" },
  { name: "Macro", followers: "500K – 1M", minEr: ">1.5%", rate: "₹2L – ₹5L" },
  { name: "Mega", followers: "1M+", minEr: ">1%", rate: "₹5L+" },
];

const benefits = [
  "Vetted brand deals — no spam, no irrelevant pitches",
  "Contract protection on every collaboration",
  "80% payout — industry-standard, no hidden cuts",
  "Zero upfront fees for creators",
  "ASCI compliance handled on your behalf",
];

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    className="flex-shrink-0 mt-0.5"
  >
    <circle cx="7" cy="7" r="6.5" fill="rgba(232,188,82,0.12)" stroke="#E8BC52" strokeWidth="1" />
    <path d="M4.5 7l2 2 3-3" stroke="#E8BC52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CreatorSpotlight() {
  return (
    <section id="creators" className="py-24 bg-bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Join the Affixure{" "}
            <span className="text-gold">Creator Network</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            We work with creators at every tier — what matters is authentic
            engagement, not just follower count.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-text-muted text-sm font-semibold uppercase tracking-widest mb-6">
              Why join Affixure
            </p>
            <ul className="space-y-4 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-text-muted text-sm">
                  <CheckIcon />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 rounded-2xl border border-indigo-600/20 bg-indigo-600/5">
              <p className="text-indigo-400 text-sm font-semibold mb-1">
                How the payout works
              </p>
              <p className="text-text-muted text-sm leading-relaxed">
                You quote your rate. We invoice the brand at the gross value (your
                rate ÷ 0.80). You receive exactly what you quoted. Affixure takes
                20% on top — never from your cut.
              </p>
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-creator text-white font-semibold rounded-xl hover:bg-creator-light transition-all duration-200 hover:shadow-[0_0_40px_rgba(46,46,255,0.35)]"
            >
              Apply to Join
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Right: Tier table */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p className="text-text-muted text-sm font-semibold uppercase tracking-widest mb-6">
              Creator Tier Rates — India
            </p>
            <div className="rounded-2xl border border-border overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-4 bg-bg-elevated px-5 py-3">
                <span className="text-text-muted text-xs font-semibold uppercase tracking-wide">
                  Tier
                </span>
                <span className="text-text-muted text-xs font-semibold uppercase tracking-wide">
                  Followers
                </span>
                <span className="text-text-muted text-xs font-semibold uppercase tracking-wide text-center">
                  Min ER
                </span>
                <span className="text-text-muted text-xs font-semibold uppercase tracking-wide text-right">
                  Rate / Reel
                </span>
              </div>

              {tiers.map((tier, i) => (
                <div
                  key={tier.name}
                  className={`grid grid-cols-4 px-5 py-4 items-center transition-colors hover:bg-bg-elevated/50 ${
                    i < tiers.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="text-text-primary text-sm font-semibold">
                    {tier.name}
                  </span>
                  <span className="text-text-muted text-xs">{tier.followers}</span>
                  <span className="text-gold text-xs font-medium text-center">
                    {tier.minEr}
                  </span>
                  <span className="text-text-primary text-xs font-medium text-right">
                    {tier.rate}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-text-muted text-xs mt-4 leading-relaxed">
              Rates are per Instagram Reel. YouTube, LinkedIn & Moj rates vary.
              Final rates are negotiated per brief.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
