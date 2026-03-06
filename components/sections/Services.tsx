"use client";

import { motion } from "framer-motion";

const CampaignIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const VettingIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
    <path d="M8 11h6" />
    <path d="M11 8v6" />
  </svg>
);

const ContractIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

const ContentIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const AsciIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const services = [
  {
    icon: <CampaignIcon />,
    title: "Campaign Management",
    desc: "End-to-end brand campaign execution — brief to final post. One point of contact, zero gaps.",
    accent: "gold",
  },
  {
    icon: <VettingIcon />,
    title: "Creator Vetting",
    desc: "Engagement audits, fake-follower checks, niche-fit scoring. Every creator is verified before a brand sees them.",
    accent: "indigo",
  },
  {
    icon: <ContractIcon />,
    title: "Contracts & Legal",
    desc: "Representation agreements, IP clauses, kill fees — drafted under Indian law. Nothing moves without a signature.",
    accent: "gold",
  },
  {
    icon: <AnalyticsIcon />,
    title: "Performance Analytics",
    desc: "CPM, CPE, reach benchmarks calibrated against India creator tier standards. Reports brands actually read.",
    accent: "indigo",
  },
  {
    icon: <ContentIcon />,
    title: "Content Strategy",
    desc: "Brief writing, creative direction, caption compliance. We make the brief so tight the content practically writes itself.",
    accent: "gold",
  },
  {
    icon: <AsciIcon />,
    title: "ASCI Compliance",
    desc: "Every post #ad-tagged in the first 3 lines, same language as content. Agency takes responsibility — always.",
    accent: "indigo",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-bg-card border-y border-border">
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
            What We Do
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Every part of the campaign lifecycle — covered.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group relative p-7 rounded-2xl bg-bg-base border border-border hover:border-gold/40 hover:-translate-y-1 hover:shadow-[0_8px_50px_rgba(232,188,82,0.13)] transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-5 transition-colors duration-300 ${
                  svc.accent === "gold"
                    ? "bg-gold/10 text-gold group-hover:bg-gold/15"
                    : "bg-indigo-600/10 text-indigo-400 group-hover:bg-indigo-600/15"
                }`}
              >
                {svc.icon}
              </div>

              <h3 className="text-base font-bold text-text-primary mb-2">
                {svc.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
