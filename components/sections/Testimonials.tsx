"use client";

import { motion } from "framer-motion";

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="#D4A853">
    <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7L7 1z" />
  </svg>
);

const testimonials = [
  {
    quote:
      "Affixure matched us with 3 nano-creators in the wellness space. Our ROAS from the campaign beat paid ads by 2x. First influencer campaign that actually delivered numbers we could take to investors.",
    name: "Priya Mehta",
    role: "Co-founder, UrbanSprout",
    type: "Brand",
    accentColor: "gold",
  },
  {
    quote:
      "I was skeptical about agencies — most just spam you with irrelevant briefs. Affixure was different. They understood my medical content, handled the entire contract, and I got paid exactly when promised. First try.",
    name: "Dr. Rahil Shaikh",
    role: "BHMS Doctor & Content Creator",
    type: "Creator",
    accentColor: "indigo",
  },
  {
    quote:
      "Campaign was live in 8 days. All posts were ASCI-compliant from day one — no back-and-forth corrections. Honestly, zero follow-up needed on our end. That's rare in this industry.",
    name: "Nisha Reddy",
    role: "Brand Manager, FreshLeaf",
    type: "Brand",
    accentColor: "gold",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            What They Say
          </h2>
          <p className="text-text-muted text-lg max-w-md mx-auto">
            From the brands we serve and the creators we represent.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col p-7 rounded-2xl bg-bg-base border border-border hover:border-gold/20 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-text-muted text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                {/* Avatar placeholder */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
                    t.accentColor === "gold"
                      ? "bg-gold/15 text-gold"
                      : "bg-indigo-600/15 text-indigo-400"
                  }`}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-text-primary text-sm font-semibold">
                    {t.name}
                  </p>
                  <p className="text-text-muted text-xs">{t.role}</p>
                </div>
                <span
                  className={`ml-auto text-xs font-medium px-2.5 py-1 rounded-full ${
                    t.type === "Brand"
                      ? "bg-gold/10 text-gold"
                      : "bg-indigo-600/10 text-indigo-400"
                  }`}
                >
                  {t.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
