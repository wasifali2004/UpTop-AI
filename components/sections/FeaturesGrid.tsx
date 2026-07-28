"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Eye,
  Layers3,
  MessageCircle,
  MousePointer2,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const FEATURES = [
  {
    icon: Eye,
    title: "Screen-aware context",
    text: "Understands the app, page, and controls in front of you—in real time, without interrupting your flow.",
  },
  {
    icon: MessageCircle,
    title: "Natural voice interface",
    text: "Speak normally. Interrupt, clarify, or change direction at any point. No rigid commands to memorise.",
  },
  {
    icon: Layers3,
    title: "Across every app",
    text: "One consistent copilot for the tools, settings, and workflows already on your device.",
  },
  {
    icon: MousePointer2,
    title: "Visual guidance overlay",
    text: "A precise overlay shows exactly where to tap. You stay in control—UpTop just shows the way.",
  },
  {
    icon: Bot,
    title: "Background agents",
    text: "Delegate repeatable actions. Come back when the work is done. UpTop handles it quietly in the background.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy by design",
    text: "Screen context is only used when you ask. Clear controls, explicit consent, no passive surveillance.",
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function FeaturesGrid() {
  return (
    <section
      id="features"
      className="relative py-28 sm:py-36"
      aria-labelledby="features-heading"
    >
      {/* Subtle ambient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[400px] bg-[#4f7cff]/[0.04] blur-[160px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <SectionHeader
          eyebrow="Built into the moment"
          title="Help that knows where you are."
          body="No app-switching, no hunting through help centres. UpTop understands the moment and stays out of the way."
          id="features-heading"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <motion.article
              key={title}
              variants={itemVariants}
              className="feature-card group relative rounded-2xl p-7"
            >
              {/* Icon */}
              <div
                className="feature-icon-glow mb-7 grid h-10 w-10 place-items-center rounded-xl border border-[rgba(79,124,255,0.18)] bg-[rgba(79,124,255,0.07)] text-[#4f7cff] transition-[box-shadow] duration-500"
                aria-hidden="true"
              >
                <Icon size={18} strokeWidth={1.7} />
              </div>

              <h3 className="text-[1.05rem] font-semibold tracking-[-0.035em] text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#6b6b82]">{text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
