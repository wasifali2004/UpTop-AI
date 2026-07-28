"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { NodeGraph, type Cluster } from "@/components/graph/NodeGraph";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

interface Step {
  cluster: Cluster;
  number: string;
  title: string;
  body: string;
  apps: string[];
}

const STEPS: Step[] = [
  {
    cluster: 1,
    number: "01",
    title: "Say what you need",
    body: "Speak naturally to UpTop. It maps your words to exactly what's on your screen—no rigid syntax, no mode-switching, no setup.",
    apps: ["Gmail", "Slack", "WhatsApp"],
  },
  {
    cluster: 2,
    number: "02",
    title: "It reads the full picture",
    body: "Real-time screen awareness gives your request the context it needs. The app, the state, the controls—all understood in the moment.",
    apps: ["Chrome", "Settings", "Photos"],
  },
  {
    cluster: 3,
    number: "03",
    title: "Everything connects and acts",
    body: "Tasks that span multiple apps flow through one voice thread. UpTop coordinates across your tools so you don't have to.",
    apps: ["Notion", "Calendar", "Spotify"],
  },
];

/* ── Step article ── */
function StepArticle({
  step,
  index,
  isActive,
  stepRef,
}: {
  step: Step;
  index: number;
  isActive: boolean;
  stepRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.article
      ref={stepRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: EASE, delay: index * 0.06 }}
      className={`rounded-2xl border p-8 transition-all duration-700 lg:p-10 ${
        isActive
          ? "border-[rgba(79,124,255,0.3)] bg-[rgba(79,124,255,0.04)]"
          : "border-white/[0.07] bg-[#111115]"
      }`}
    >
      {/* Step number */}
      <p
        className={`mb-4 font-mono text-[11px] font-semibold tracking-[0.22em] transition-colors duration-700 ${
          isActive ? "text-[#4f7cff]" : "text-[#6b6b82]"
        }`}
      >
        STEP {step.number}
      </p>

      {/* Title */}
      <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white lg:text-3xl">
        {step.title}
      </h3>

      {/* Body */}
      <p className="mt-4 text-[0.95rem] leading-7 text-[#9898b0]">{step.body}</p>

      {/* App tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {step.apps.map((app) => (
          <span
            key={app}
            className={`rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.04em] transition-all duration-700 ${
              isActive
                ? "border-[rgba(79,124,255,0.35)] text-[#4f7cff]"
                : "border-white/[0.07] text-[#6b6b82]"
            }`}
          >
            {app}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/* ── Section ── */

export function HowItWorks() {
  const [activeCluster, setActiveCluster] = useState<0 | Cluster>(0);

  const ref0 = useRef<HTMLDivElement | null>(null);
  const ref1 = useRef<HTMLDivElement | null>(null);
  const ref2 = useRef<HTMLDivElement | null>(null);
  const refs = [ref0, ref1, ref2];

  const inView0 = useInView(ref0, { amount: 0.55 });
  const inView1 = useInView(ref1, { amount: 0.55 });
  const inView2 = useInView(ref2, { amount: 0.55 });

  useEffect(() => {
    if (inView2)      setActiveCluster(3);
    else if (inView1) setActiveCluster(2);
    else if (inView0) setActiveCluster(1);
    else              setActiveCluster(0);
  }, [inView0, inView1, inView2]);

  const inViews = [inView0, inView1, inView2];

  return (
    <section
      id="how-it-works"
      className="relative py-28 sm:py-36"
      aria-labelledby="hiw-heading"
    >
      <div className="shell">
        <SectionHeader
          eyebrow="How it works"
          title="One connected layer."
          body="Three moments, one voice. UpTop bridges intent and action across every app on your screen."
          id="hiw-heading"
        />

        <div className="mt-20 grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* ── Sticky graph panel (desktop) ── */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <NodeGraph
                activeCluster={activeCluster}
                className="w-full max-w-[520px]"
                aria-hidden="true"
              />
              {/* Cluster legend */}
              <div className="mt-6 flex items-center justify-center gap-6">
                {STEPS.map((step) => (
                  <div key={step.cluster} className="flex items-center gap-1.5">
                    <span
                      className="block h-1.5 w-1.5 rounded-full transition-all duration-700"
                      style={{
                        background: activeCluster === step.cluster ? "#4f7cff" : "rgba(255,255,255,0.18)",
                      }}
                    />
                    <span
                      className="text-[10px] font-medium tracking-[0.08em] transition-colors duration-700"
                      style={{
                        color: activeCluster === step.cluster ? "#4f7cff" : "#6b6b82",
                      }}
                    >
                      {step.title.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Mobile graph (above steps) ── */}
          <div className="lg:hidden">
            <NodeGraph
              activeCluster={activeCluster}
              className="mx-auto w-full max-w-sm"
              aria-hidden="true"
            />
          </div>

          {/* ── Scrolling steps ── */}
          <div className="flex flex-col gap-6">
            {STEPS.map((step, i) => (
              <StepArticle
                key={step.cluster}
                step={step}
                index={i}
                isActive={inViews[i]}
                stepRef={refs[i]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
