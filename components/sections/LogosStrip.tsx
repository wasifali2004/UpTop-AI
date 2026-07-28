"use client";

import { motion } from "framer-motion";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

/* SVG marks for each app — minimal line-art */
function GmailMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M3 7.5l9 7 9-7V18H3V7.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M3 7.5l9 7 9-7" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
function ChromeMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <path d="M12 3l5 9M3.8 8.5h10.4M7 20.5l5-9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function SlackMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M9 3a2 2 0 0 1 2 2v4H9a3 3 0 1 1 0-6Zm6 0a3 3 0 1 1 0 6h-2V5a2 2 0 0 1 2-2Zm3 12a2 2 0 0 1-2 2h-4v-2a3 3 0 1 1 6 0Zm-12 0a3 3 0 1 1 0-6v2H3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3Z" fill="currentColor" />
    </svg>
  );
}
function NotionMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 17V7l3 1.5 7 7.5V7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
function SpotifyMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M7 9.8c4.2-1.2 8-.8 11 .8M7.5 13c3.6-1 6.8-.5 9.5.8M8 16c2.8-.7 5.5-.3 7.5.7" stroke="#0d0d0f" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M12 3a9 9 0 0 1 7.9 13.3L21 21l-4.7-1.1A9 9 0 1 1 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 10s.5 1 1.5 2 2 1.5 2 1.5l1-1c.5-.5 1.5 0 2 .5l.5.5c.5.5.5 1.5 0 2-.5.6-1.5 1-3 .5C11 15.5 8.5 13 8 11c-.5-1.5 0-2.5.5-3l.5-.5c.5-.5 1.5-.5 2 0l.5.5c.5.5 1 1.5.5 2Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function MapsMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M12 22s8-6.5 8-12a8 8 0 1 0-16 0c0 5.5 8 12 8 12Z" fill="currentColor" />
      <circle cx="12" cy="10" r="3" fill="#0d0d0f" />
    </svg>
  );
}
function CalendarMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-full w-full">
      <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 2v4M8 2v4M3 9h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8" cy="14" r="1.2" fill="currentColor" />
      <circle cx="12" cy="14" r="1.2" fill="currentColor" />
      <circle cx="16" cy="14" r="1.2" fill="currentColor" />
    </svg>
  );
}

const LOGOS = [
  { name: "Gmail",    mark: <GmailMark />    },
  { name: "Chrome",   mark: <ChromeMark />   },
  { name: "Slack",    mark: <SlackMark />    },
  { name: "Notion",   mark: <NotionMark />   },
  { name: "Spotify",  mark: <SpotifyMark />  },
  { name: "WhatsApp", mark: <WhatsAppMark /> },
  { name: "Maps",     mark: <MapsMark />     },
  { name: "Calendar", mark: <CalendarMark /> },
];

export function LogosStrip() {
  return (
    <section
      className="border-y border-white/[0.06] py-10"
      aria-label="Supported applications"
    >
      <div className="shell">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6b6b82]"
        >
          Works wherever you work
        </motion.p>

        {/* Static fade-in group — no marquee */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-x-9 gap-y-5 sm:gap-x-12"
        >
          {LOGOS.map(({ name, mark }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 text-white opacity-[0.28] grayscale"
              title={name}
            >
              <span className="block h-5 w-5 shrink-0">{mark}</span>
              <span className="text-sm font-medium tracking-[-0.02em]">{name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
