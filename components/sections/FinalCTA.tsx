"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden py-28 sm:py-40"
      aria-labelledby="final-cta-heading"
    >
      {/* Subtle ambient behind text */}
      <div
        className="pointer-events-none absolute inset-x-[25%] top-1/4 h-[300px] rounded-full bg-[#4f7cff]/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="shell relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2
            id="final-cta-heading"
            className="mx-auto max-w-4xl text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.91] tracking-[-0.07em] text-white"
          >
            Stop searching.<br />
            <span className="text-[#4f7cff]">Just ask.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-md text-base leading-7 text-[#9898b0] sm:text-[1.05rem]">
            Your phone already knows how to do it. UpTop helps you find the way.
          </p>

          <a
            href="#pricing"
            id="final-cta-btn"
            className="btn-primary mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            Try UpTop AI free <ArrowRight size={15} strokeWidth={2.2} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
