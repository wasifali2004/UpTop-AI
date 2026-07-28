"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const FAQS = [
  [
    "What exactly can UpTop see?",
    "Only the screen context needed to answer your specific request—and only while screen awareness is active. You can pause access or hide the assistant at any time with a single tap.",
  ],
  [
    "Does it control my phone for me?",
    "UpTop can guide you step by step with a visual overlay, or—when you explicitly choose—handle supported repeatable actions through background agents. You're always in control.",
  ],
  [
    "Which Android apps will it work with?",
    "The goal is broad compatibility across standard Android interfaces. The beta starts with common productivity, communication, media, and settings workflows, with more added regularly.",
  ],
  [
    "Do I need to learn special voice commands?",
    "No. UpTop is built for conversational language. Say what you want, add context, interrupt, or correct it just as you would with a person. No special syntax or trigger words.",
  ],
  [
    "When is iOS coming?",
    "Android comes first. iOS is on the roadmap and you can join the waitlist to hear when testing opens.",
  ],
] as const;

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="py-28 sm:py-36"
      aria-labelledby="faq-heading"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
        {/* Left: heading */}
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#4f7cff]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl"
          >
            A few things you might be thinking.
          </h2>
          <p className="mt-6 text-[0.95rem] leading-7 text-[#6b6b82]">
            Still curious?{" "}
            <a
              href="mailto:hello@uptop.ai"
              className="text-[#9898b0] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
            >
              hello@uptop.ai
            </a>
          </p>
        </Reveal>

        {/* Right: accordion */}
        <Reveal delay={0.1}>
          <div
            className="divide-y divide-white/[0.07] border-y border-white/[0.07]"
            role="list"
          >
            {FAQS.map(([question, answer], index) => (
              <div key={question} role="listitem">
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                >
                  <span className="text-[0.95rem] font-medium text-[#e8e8f2] sm:text-base">
                    {question}
                  </span>
                  <motion.span
                    animate={{ rotate: open === index ? 180 : 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="shrink-0 text-[#6b6b82]"
                    aria-hidden="true"
                  >
                    <ChevronDown size={18} strokeWidth={1.8} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-8 text-sm leading-7 text-[#6b6b82]">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
