"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { BeforeAfterGraph } from "@/components/graph/BeforeAfterGraph";
import { Reveal } from "@/components/ui/Reveal";

export function ContextShowcase() {
  return (
    <section
      className="relative py-28 sm:py-36"
      aria-labelledby="context-showcase-heading"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-[15%] top-1/4 h-[320px] rounded-full bg-[#4f7cff]/[0.05] blur-[130px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <SectionHeader
          eyebrow="The connected layer"
          title="From scattered apps to one thread."
          body="Every tool on your screen becomes part of the same conversation. UpTop is the connective layer between you and everything you use."
          id="context-showcase-heading"
        />

        <Reveal className="mt-16" delay={0.1}>
          <BeforeAfterGraph />
        </Reveal>

        {/* Three-stat row */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { stat: "12+",  label: "App integrations at launch" },
            { stat: "∞",    label: "Context across sessions"    },
            { stat: "1",    label: "Voice thread for everything" },
          ].map(({ stat, label }) => (
            <Reveal key={label} className="rounded-2xl border border-white/[0.07] bg-[#111115] px-6 py-8 text-center">
              <p className="text-4xl font-semibold tracking-[-0.06em] text-white">{stat}</p>
              <p className="mt-2 text-sm text-[#6b6b82]">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
