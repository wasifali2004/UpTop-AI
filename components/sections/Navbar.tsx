"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const NAV_LINKS = [
  { label: "Features",    href: "#features"    },
  { label: "How it works",href: "#how-it-works"},
  { label: "Pricing",     href: "#pricing"     },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/[0.06] bg-[#0d0d0f]/85 backdrop-blur-xl"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav
        className="shell flex h-[66px] items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#top"
          aria-label="UpTop AI home"
          className="text-[17px] font-semibold tracking-[-0.035em] text-white transition-opacity hover:opacity-80"
        >
          UpTop{" "}
          <span className="text-[#4f7cff]">AI</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm text-[#9898b0] transition-colors duration-200 hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            className="btn-outline rounded-full px-5 py-2 text-sm font-medium"
          >
            Get access
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="rounded-lg border border-white/[0.08] p-2 text-[#9898b0] transition-colors hover:text-white md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#0d0d0f]/95 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex flex-col gap-1 py-4">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-[#9898b0] transition-colors hover:bg-white/[0.04] hover:text-white"
                >
                  {label}
                </a>
              ))}
              <div className="mt-2 px-4">
                <a
                  href="#pricing"
                  onClick={() => setOpen(false)}
                  className="btn-outline block rounded-full px-5 py-2.5 text-center text-sm font-medium"
                >
                  Get access
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
