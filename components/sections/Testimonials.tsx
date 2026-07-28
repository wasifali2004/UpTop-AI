"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const TESTIMONIALS = [
  {
    quote:
      "It feels less like opening an assistant and more like having someone beside me who already understands the screen.",
    name: "Maya Chen",
    role: "Product designer",
    initials: "MC",
  },
  {
    quote:
      "I stopped sending my parents screen recordings. UpTop walks them through it in the moment, calmly.",
    name: "Adrian Cole",
    role: "Software engineer",
    initials: "AC",
  },
  {
    quote:
      "The pointer overlay is the magic. You still feel in control but you never feel lost.",
    name: "Nia Roberts",
    role: "Creative director",
    initials: "NR",
  },
  {
    quote:
      "A genuinely useful layer on top of Android. It turns vague intent into the next obvious tap.",
    name: "Sami Noor",
    role: "Founder",
    initials: "SN",
  },
  {
    quote:
      "I use dozens of apps for work. Having one voice interface across all of them is a huge unlock.",
    name: "Elena Park",
    role: "Operations lead",
    initials: "EP",
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 sm:py-36"
      aria-labelledby="testimonials-heading"
    >
      <div className="shell">
        <SectionHeader
          eyebrow="Early voices"
          title="It just clicks."
          body="A calmer way to navigate the apps and tasks that used to slow you down."
          id="testimonials-heading"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map(({ quote, name, role, initials }) => (
            <motion.article
              key={name}
              variants={itemVariants}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#111115] p-7"
            >
              {/* Quote */}
              <p className="text-[0.95rem] leading-7 text-[#c8c8d8]">
                &ldquo;{quote}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-8 flex items-center gap-3">
                <div
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[rgba(79,124,255,0.2)] bg-[rgba(79,124,255,0.08)] text-[11px] font-semibold text-[#4f7cff]"
                  aria-hidden="true"
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{name}</p>
                  <p className="text-xs text-[#6b6b82]">{role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
