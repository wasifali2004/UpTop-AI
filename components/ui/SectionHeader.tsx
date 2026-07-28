"use client";

import { Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  body?: string;
  align?: "center" | "left";
  className?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = "center",
  className = "",
  id,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-xl"} ${className}`}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#4f7cff]">
        {eyebrow}
      </p>
      <h2 id={id} className="text-[clamp(2.1rem,5.2vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-white">
        {title}
      </h2>
      {body && (
        <p
          className={`mt-5 text-base leading-7 text-[#9898b0] sm:text-[1.05rem] ${
            centered ? "mx-auto max-w-2xl" : ""
          }`}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}
