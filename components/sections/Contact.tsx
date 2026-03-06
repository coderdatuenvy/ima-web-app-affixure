"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Tab = "brand" | "creator";
type Status = "idle" | "loading" | "success" | "error";

interface BrandForm {
  companyName: string;
  contactName: string;
  email: string;
  budget: string;
  brief: string;
}

interface CreatorForm {
  fullName: string;
  handle: string;
  platform: string;
  niche: string;
  followers: string;
  email: string;
  why: string;
}

const inputClass =
  "w-full bg-bg-elevated border border-border rounded-xl px-4 py-3 text-text-primary placeholder-text-muted text-sm focus:outline-none focus:border-gold/50 transition-colors duration-200";

const selectClass =
  "w-full bg-bg-elevated border border-border rounded-xl px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-gold/50 transition-colors duration-200 appearance-none cursor-pointer";

const labelClass = "block text-text-muted text-xs font-semibold uppercase tracking-wide mb-2";

export default function Contact() {
  const [tab, setTab] = useState<Tab>("brand");
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState("");

  const [brandForm, setBrandForm] = useState<BrandForm>({
    companyName: "",
    contactName: "",
    email: "",
    budget: "",
    brief: "",
  });

  const [creatorForm, setCreatorForm] = useState<CreatorForm>({
    fullName: "",
    handle: "",
    platform: "",
    niche: "",
    followers: "",
    email: "",
    why: "",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 5000);
  };

  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "brand", ...brandForm }),
      });
      if (res.ok) {
        showToast("We received your brief! We'll be in touch within 24 hours.");
        setBrandForm({ companyName: "", contactName: "", email: "", budget: "", brief: "" });
        setStatus("success");
      } else throw new Error();
    } catch {
      showToast("Something went wrong. Email us directly at hello@affixure.in");
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  const handleCreatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "creator", ...creatorForm }),
      });
      if (res.ok) {
        showToast("Application received! We review every creator personally. Expect a reply within 48 hours.");
        setCreatorForm({ fullName: "", handle: "", platform: "", niche: "", followers: "", email: "", why: "" });
        setStatus("success");
      } else throw new Error();
    } catch {
      showToast("Something went wrong. Email us directly at hello@affixure.in");
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-bg-base relative">
      {/* Background accent */}
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[120px] opacity-8"
          style={{ background: "radial-gradient(ellipse, #E8BC52, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Let&rsquo;s Work Together
          </h2>
          <p className="text-text-muted text-lg">
            Tell us who you are and what you need. We&rsquo;ll take it from there.
          </p>
        </motion.div>

        {/* Tab toggle */}
        <div className="flex justify-center mb-8">
          <div className="flex rounded-xl border border-border bg-bg-card p-1 gap-1">
            <button
              onClick={() => setTab("brand")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === "brand"
                  ? "bg-gold text-bg-base shadow"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              I&rsquo;m a Brand
            </button>
            <button
              onClick={() => setTab("creator")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === "creator"
                  ? "bg-creator text-white shadow"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              I&rsquo;m a Creator
            </button>
          </div>
        </div>

        {/* Forms */}
        <AnimatePresence mode="wait">
          {tab === "brand" ? (
            <motion.form
              key="brand"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleBrandSubmit}
              className="bg-bg-card border border-border rounded-2xl p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Brand / Company</label>
                  <input
                    type="text"
                    placeholder="UrbanSprout"
                    required
                    value={brandForm.companyName}
                    onChange={(e) => setBrandForm({ ...brandForm, companyName: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Your Name</label>
                  <input
                    type="text"
                    placeholder="Priya Mehta"
                    required
                    value={brandForm.contactName}
                    onChange={(e) => setBrandForm({ ...brandForm, contactName: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Work Email</label>
                <input
                  type="email"
                  placeholder="priya@brand.com"
                  required
                  value={brandForm.email}
                  onChange={(e) => setBrandForm({ ...brandForm, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Campaign Budget</label>
                <div className="relative">
                  <select
                    required
                    value={brandForm.budget}
                    onChange={(e) => setBrandForm({ ...brandForm, budget: e.target.value })}
                    className={selectClass}
                  >
                    <option value="" disabled>Select budget range</option>
                    <option>Under ₹1 Lakh</option>
                    <option>₹1L – ₹5L</option>
                    <option>₹5L – ₹20L</option>
                    <option>₹20L+</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>Campaign Brief</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about the campaign — product, goals, target audience, timeline..."
                  required
                  value={brandForm.brief}
                  onChange={(e) => setBrandForm({ ...brandForm, brief: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 bg-gold text-bg-base font-semibold rounded-xl hover:bg-gold-light transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending..." : "Send Brief →"}
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="creator"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleCreatorSubmit}
              className="bg-bg-card border border-border rounded-2xl p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Rahil Shaikh"
                    required
                    value={creatorForm.fullName}
                    onChange={(e) => setCreatorForm({ ...creatorForm, fullName: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Primary Handle</label>
                  <input
                    type="text"
                    placeholder="@yourhandle"
                    required
                    value={creatorForm.handle}
                    onChange={(e) => setCreatorForm({ ...creatorForm, handle: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Primary Platform</label>
                  <div className="relative">
                    <select
                      required
                      value={creatorForm.platform}
                      onChange={(e) => setCreatorForm({ ...creatorForm, platform: e.target.value })}
                      className={selectClass}
                    >
                      <option value="" disabled>Select platform</option>
                      <option>Instagram</option>
                      <option>YouTube</option>
                      <option>LinkedIn</option>
                      <option>Moj / Josh</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Content Niche</label>
                  <div className="relative">
                    <select
                      required
                      value={creatorForm.niche}
                      onChange={(e) => setCreatorForm({ ...creatorForm, niche: e.target.value })}
                      className={selectClass}
                    >
                      <option value="" disabled>Select niche</option>
                      <option>Beauty</option>
                      <option>Fashion</option>
                      <option>Food</option>
                      <option>Finance</option>
                      <option>EdTech</option>
                      <option>Gaming</option>
                      <option>Fitness</option>
                      <option>Tech</option>
                      <option>Health / Medical</option>
                      <option>Travel</option>
                      <option>Parenting</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Follower Count</label>
                  <div className="relative">
                    <select
                      required
                      value={creatorForm.followers}
                      onChange={(e) => setCreatorForm({ ...creatorForm, followers: e.target.value })}
                      className={selectClass}
                    >
                      <option value="" disabled>Select range</option>
                      <option>1K – 10K</option>
                      <option>10K – 100K</option>
                      <option>100K – 500K</option>
                      <option>500K – 1M</option>
                      <option>1M+</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    required
                    value={creatorForm.email}
                    onChange={(e) => setCreatorForm({ ...creatorForm, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Why Affixure?</label>
                <textarea
                  rows={3}
                  placeholder="Tell us briefly what kind of brands you want to work with and what you're looking for in an agency..."
                  required
                  value={creatorForm.why}
                  onChange={(e) => setCreatorForm({ ...creatorForm, why: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 bg-creator text-white font-semibold rounded-xl hover:bg-creator-light transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending..." : "Apply to Join →"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Toast notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-sm w-full mx-4 px-5 py-4 rounded-xl bg-bg-elevated border border-border shadow-2xl"
            >
              <p className="text-text-primary text-sm font-medium text-center">
                {toast}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
