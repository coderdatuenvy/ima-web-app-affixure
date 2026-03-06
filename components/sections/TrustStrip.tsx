"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 50, prefix: "", suffix: "+", label: "Creators in Network" },
  { value: 2, prefix: "₹", suffix: "Cr+", label: "in Deals Facilitated" },
  { value: 20, prefix: "", suffix: "+", label: "Brand Partnerships" },
  { value: 100, prefix: "", suffix: "%", label: "ASCI Compliant" },
];

function StatCard({
  value,
  prefix,
  suffix,
  label,
  index,
}: {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  index: number;
}) {
  const { count, ref } = useCountUp(value, 1800);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center justify-center text-center py-10 px-4"
    >
      {/* Ref div for counter observer */}
      <div ref={ref}>
        <span className="block text-4xl sm:text-5xl font-extrabold text-gold tabular-nums mb-2">
          {prefix}
          {count}
          {suffix}
        </span>
        <span className="text-text-muted text-sm font-medium">{label}</span>
      </div>
    </motion.div>
  );
}

export default function TrustStrip() {
  return (
    <section className="bg-bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-border">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`${
                i < stats.length - 1
                  ? "border-b md:border-b-0 md:border-r border-border"
                  : ""
              } ${i % 2 === 0 && i + 1 < stats.length ? "border-r md:border-r border-border" : ""}`}
            >
              <StatCard {...stat} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
