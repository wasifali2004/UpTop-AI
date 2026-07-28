"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const TIERS = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    description: "Try the essentials. No card needed.",
    features: [
      "Basic voice assistant",
      "10 guided sessions daily",
      "Core Android apps",
      "Community support",
    ],
    cta: "Start free",
    popular: false,
  },
  {
    name: "Pro",
    monthly: 19,
    yearly: 15,
    description: "Your always-on personal copilot.",
    features: [
      "Unlimited voice sessions",
      "Full screen awareness",
      "Background agents",
      "Advanced app coverage",
      "Priority beta features",
      "Email support",
    ],
    cta: "Start Pro trial",
    popular: true,
  },
  {
    name: "Team",
    monthly: 39,
    yearly: 32,
    description: "Bring every teammate up to speed.",
    features: [
      "Everything in Pro",
      "Multi-seat workspace",
      "Shared agent templates",
      "Admin dashboard",
      "Priority support",
      "SLA guarantee",
    ],
    cta: "Contact sales",
    popular: false,
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section
      id="pricing"
      className="relative py-28 sm:py-36"
      aria-labelledby="pricing-heading"
    >
      {/* Ambient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[350px] bg-[#4f7cff]/[0.04] blur-[160px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <SectionHeader
          eyebrow="Simple pricing"
          title="Start free. Upgrade when it clicks."
          body="Every plan begins with the same idea: less searching, fewer dead ends, more done."
          id="pricing-heading"
        />

        {/* Billing toggle */}
        <Reveal className="mt-10 flex justify-center">
          <div
            className="inline-flex items-center rounded-full border border-white/[0.07] bg-[#111115] p-1"
            role="group"
            aria-label="Billing period"
          >
            {[
              { label: "Monthly", value: false },
              { label: "Yearly · save 20%", value: true },
            ].map(({ label, value }) => (
              <button
                key={label}
                onClick={() => setYearly(value)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                  yearly === value ? "text-white" : "text-[#6b6b82] hover:text-[#9898b0]"
                }`}
                aria-pressed={yearly === value}
              >
                {yearly === value && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Tier cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid items-stretch gap-4 lg:grid-cols-3"
        >
          {TIERS.map((tier) => (
            <motion.article
              key={tier.name}
              variants={itemVariants}
              className={[
                "relative flex flex-col rounded-2xl border p-7 sm:p-8",
                tier.popular
                  ? "border-[rgba(79,124,255,0.38)] bg-[rgba(79,124,255,0.03)] lg:-my-3 lg:py-11"
                  : "border-white/[0.07] bg-[#111115]",
              ].join(" ")}
            >
              {/* Popular: thin top accent line */}
              {tier.popular && (
                <div
                  className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-[#4f7cff]/60"
                  aria-hidden="true"
                />
              )}

              <p className="text-lg font-semibold text-white">{tier.name}</p>
              <p className="mt-2 min-h-[3rem] text-sm leading-6 text-[#6b6b82]">
                {tier.description}
              </p>

              {/* Price */}
              <div className="mt-7 flex items-end gap-1" aria-live="polite">
                <span className="text-base text-[#6b6b82]">$</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={yearly ? tier.yearly : tier.monthly}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="text-5xl font-semibold tracking-[-0.065em] text-white"
                  >
                    {yearly ? tier.yearly : tier.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="mb-1.5 text-sm text-[#6b6b82]">/ mo</span>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-white/[0.07]" />

              {/* Features */}
              <ul className="space-y-3.5 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#9898b0]">
                    <span
                      className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[rgba(79,124,255,0.12)] text-[#4f7cff]"
                      aria-hidden="true"
                    >
                      <Check size={10} strokeWidth={2.5} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#top"
                id={`pricing-cta-${tier.name.toLowerCase()}`}
                className={[
                  "mt-8 flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300",
                  tier.popular
                    ? "btn-primary"
                    : "border border-white/[0.1] bg-white/[0.03] text-[#9898b0] hover:bg-white/[0.06] hover:text-white",
                ].join(" ")}
              >
                {tier.cta}
              </a>
            </motion.article>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-[#6b6b82]">
          Yearly plans billed annually. Cancel any time.
        </p>
      </div>
    </section>
  );
}
