"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { NodeGraph } from "@/components/graph/NodeGraph";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-8 pt-36 sm:pt-44"
      aria-label="Hero — UpTop AI"
    >
      {/* ── Content ── */}
      <div className="shell relative z-10 text-center">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto max-w-[15ch] text-[clamp(2.9rem,8vw,7rem)] font-semibold leading-[0.91] tracking-[-0.068em] text-white"
        >
          One copilot,{" "}
          <span className="text-[#4f7cff]">every app,</span>{" "}
          full context.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.18 }}
          className="mx-auto mt-7 max-w-[520px] text-base leading-7 text-[#9898b0] sm:text-[1.05rem]"
        >
          UpTop sees your screen and understands what you're doing across every
          app—then guides or acts on your behalf.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.32 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#pricing"
            id="hero-cta-primary"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Get early access <ArrowRight size={15} strokeWidth={2.2} />
          </a>
          <a
            href="#how-it-works"
            id="hero-cta-secondary"
            className="inline-flex items-center gap-1 text-sm text-[#9898b0] transition-colors hover:text-white"
          >
            See how it works <ChevronRight size={14} strokeWidth={2} />
          </a>
        </motion.div>

        {/* Node graph visual */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.5 }}
          className="relative mx-auto mt-14 max-w-[920px]"
          aria-hidden="true"
        >
          {/* Ambient glow behind graph */}
          <div className="pointer-events-none absolute inset-x-[20%] top-[20%] h-64 rounded-full bg-[#4f7cff]/[0.08] blur-[90px]" />
          <NodeGraph className="relative z-10 w-full" />

          {/* Fade to next section */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0d0d0f] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
