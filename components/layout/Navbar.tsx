"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Creators", href: "#creators" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-bg-elevated/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Wordmark */}
            <Link
              href="/"
              className="text-gold font-bold text-xl tracking-tight select-none"
            >
              Affixure
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-muted hover:text-text-primary transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="#contact"
                className="px-4 py-2 text-sm font-medium text-text-muted border border-border rounded-lg hover:border-gold/40 hover:text-text-primary transition-all duration-200"
              >
                For Brands
              </Link>
              <Link
                href="#contact"
                className="px-4 py-2 text-sm font-semibold bg-gold text-bg-base rounded-lg hover:bg-gold-light transition-all duration-200"
              >
                Join as Creator
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={isMobileOpen}
              className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-current rounded transition-transform duration-300 origin-center ${
                    isMobileOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded transition-opacity duration-300 ${
                    isMobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded transition-transform duration-300 origin-center ${
                    isMobileOpen ? "-rotate-45 -translate-y-2.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-bg-elevated/95 backdrop-blur-md border-b border-border px-4 py-6 flex flex-col gap-2 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="py-3 px-2 text-text-muted hover:text-text-primary transition-colors text-base font-medium border-b border-border/50 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <Link
                href="#contact"
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 text-center text-sm font-medium border border-border rounded-xl hover:border-gold/40 transition-colors"
              >
                For Brands
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsMobileOpen(false)}
                className="w-full py-3 text-center text-sm font-semibold bg-gold text-bg-base rounded-xl hover:bg-gold-light transition-colors"
              >
                Join as Creator
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
