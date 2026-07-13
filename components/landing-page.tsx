"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  CirclePlay,
  Command,
  Eye,
  Headphones,
  Layers3,
  Menu,
  MessageCircle,
  Mic2,
  MousePointer2,
  Play,
  ShieldCheck,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const parentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease } },
};

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

function Brand({ hero = false }: { hero?: boolean }) {
  const letters = "UpTop".split("");
  return (
    <span className={hero ? "inline-flex items-baseline" : "inline-flex items-baseline tracking-[-0.04em]"}>
      {hero ? (
        <span className="inline-flex">
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + index * 0.04, duration: 0.48, ease }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ) : (
        <span>UpTop</span>
      )}
      <motion.span
        className="gradient-text ml-[0.18em]"
        initial={hero ? { opacity: 0, y: 24 } : undefined}
        animate={hero ? { opacity: 1, y: 0 } : undefined}
        transition={hero ? { delay: 0.36, duration: 0.48, ease } : undefined}
      >
        AI
      </motion.span>
    </span>
  );
}

function AmbientBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="blob-a absolute -left-40 top-10 h-[440px] w-[440px] rounded-full bg-indigo-600/15 blur-[110px]" />
      <div className="blob-b absolute -right-48 top-56 h-[500px] w-[500px] rounded-full bg-fuchsia-600/12 blur-[120px]" />
      <div className="blob-a absolute left-[42%] top-[48%] h-[320px] w-[320px] rounded-full bg-blue-500/8 blur-[100px] [animation-delay:-9s]" />
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Features", "#features"],
    ["How it works", "#how-it-works"],
    ["Pricing", "#pricing"],
    ["Testimonials", "#testimonials"],
  ];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/8 bg-[#09090d]/75 backdrop-blur-xl" : "bg-transparent"}`}>
      <nav className="container-shell flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <motion.a
          href="#top"
          className="text-[19px] font-semibold"
          whileHover={{ scale: 1.03, filter: "drop-shadow(0 0 12px rgba(139,92,246,.65))" }}
          aria-label="UpTop AI home"
        >
          <Brand />
        </motion.a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-zinc-400 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <div className="hidden md:block">
          <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="#pricing" className="button-primary inline-flex rounded-full px-5 py-2.5 text-sm font-semibold text-white">
            Get started
          </motion.a>
        </div>
        <button className="rounded-full border border-white/10 p-2 text-zinc-200 md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/8 bg-[#09090d]/95 backdrop-blur-xl md:hidden">
            <div className="container-shell flex flex-col gap-1 py-4">
              {links.map(([label, href]) => (
                <a key={label} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm text-zinc-300 hover:bg-white/5">{label}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function CursorGlow({ className = "" }: { className?: string }) {
  const [position, setPosition] = useState({ x: 50, y: 45 });
  const reduced = useReducedMotion();
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
  };
  return (
    <div
      onMouseMove={move}
      className={`pointer-events-auto absolute inset-0 ${className}`}
      style={{ background: `radial-gradient(420px circle at ${position.x}% ${position.y}%, rgba(100,86,255,.12), transparent 65%)` }}
      aria-hidden="true"
    />
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <section ref={ref} id="top" className="relative min-h-[980px] overflow-hidden pt-32 sm:pt-40 lg:min-h-[1040px]">
      <AmbientBlobs />
      <CursorGlow />
      <motion.div style={{ y, opacity }} className="container-shell relative z-10 text-center">
        <h1 className="mx-auto max-w-5xl text-[clamp(3.15rem,9vw,7.6rem)] font-semibold leading-[.88] tracking-[-0.072em] text-white">
          <Brand hero />
        </h1>
        <motion.h2 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42, duration: 0.55, ease }} className="mx-auto mt-8 max-w-4xl text-[clamp(2rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.055em] text-zinc-100">
          Your screen finally has a copilot.
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.5, ease }} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          Talk naturally. UpTop sees what you see, guides every tap, and gets things done across your Android apps.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.66, duration: 0.5, ease }} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <motion.a href="#pricing" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="button-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold sm:w-auto">
            Try UpTop AI free <ArrowRight size={16} />
          </motion.a>
          <motion.a href="#demo" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[.035] px-6 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/[.07] sm:w-auto">
            <CirclePlay size={16} /> Watch demo
          </motion.a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50, scale: .96 }}
          animate={{ opacity: 1, y: reduced ? 0 : [0, -10, 0], scale: 1 }}
          transition={{ opacity: { delay: .75, duration: .7 }, scale: { delay: .75, duration: .7 }, y: { delay: 1.5, duration: 4, repeat: Infinity, ease: "easeInOut" } }}
          className="glass relative mx-auto mt-16 w-full max-w-[880px] overflow-hidden rounded-[28px] p-3 sm:p-5"
        >
          <div className="absolute inset-x-1/4 top-0 h-28 bg-indigo-500/20 blur-[55px]" />
          <div className="relative grid min-h-[400px] items-center overflow-hidden rounded-[20px] border border-white/6 bg-[#07070b] sm:grid-cols-[1fr_1.08fr]">
            <div className="relative z-10 px-7 py-10 text-left sm:px-12">
              <div className="mb-7 flex w-fit items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/8 px-3 py-1.5 text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Listening
              </div>
              <p className="text-xs font-medium uppercase tracking-[.2em] text-zinc-500">You say</p>
              <p className="mt-3 text-2xl font-medium leading-tight tracking-[-.03em] text-white sm:text-3xl">“Show me where to change the notification settings.”</p>
              <div className="mt-7 flex items-center gap-2 text-sm text-zinc-400"><MousePointer2 size={15} className="text-indigo-400" /> Guiding you now</div>
            </div>
            <div className="relative h-[440px] overflow-hidden sm:h-[500px]">
              <Image src="/product/listening.png" alt="UpTop AI listening on an Android phone" fill priority sizes="(max-width: 640px) 100vw, 440px" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07070b] via-transparent to-transparent sm:block" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

const integrations = [
  { name: "Slack", color: "#7c3aed", mark: "slack" },
  { name: "Notion", color: "#f4f4f5", mark: "notion" },
  { name: "Chrome", color: "#4285f4", mark: "chrome" },
  { name: "Canva", color: "#8b5cf6", mark: "canva" },
  { name: "Spotify", color: "#1ed760", mark: "spotify" },
  { name: "Gmail", color: "#ea4335", mark: "gmail" },
  { name: "Drive", color: "#34a853", mark: "drive" },
  { name: "Maps", color: "#4285f4", mark: "maps" },
];

function IntegrationMark({ mark }: { mark: string }) {
  if (mark === "chrome") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3l5.2 9M3.8 8h10.4M7.2 20l5.2-9" fill="none" stroke="currentColor" strokeWidth="1.7"/></svg>;
  if (mark === "spotify") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M6.5 9.3c4.4-1.3 8.4-.8 11.5.8M7.2 12.4c3.8-1 7.1-.6 9.9.8M8 15.3c3-.7 5.7-.4 8 .7" fill="none" stroke="#09090d" strokeWidth="1.55" strokeLinecap="round"/></svg>;
  if (mark === "gmail") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5l9 7 9-7v11H3v-11Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M3 6.5l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
  if (mark === "drive") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l6 10-3 5H6l-3-5L9 3Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M9 3l6 10m6 0H9m-3 5 6-10" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>;
  if (mark === "maps") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" fill="currentColor"/><circle cx="12" cy="10" r="2.7" fill="#09090d"/></svg>;
  if (mark === "notion") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M7 17V7l3 1 6 8V7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
  if (mark === "canva") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M15.7 8.5c-1.8-2-6.6-.4-6.7 3.5-.1 3.8 4.5 4.8 6.8 2.2" fill="none" stroke="#09090d" strokeWidth="1.8" strokeLinecap="round"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3a2 2 0 0 1 2 2v4H9a3 3 0 1 1 0-6Zm6 0a3 3 0 1 1 0 6h-2V5a2 2 0 0 1 2-2Zm6 12a2 2 0 0 1-2 2h-4v-2a3 3 0 1 1 6 0Zm0-6a3 3 0 1 1-6 0v2h4a2 2 0 0 0 2-2ZM9 21a3 3 0 1 1 0-6h2v2a4 4 0 0 1-2 4Z" fill="currentColor"/></svg>;
}

function SocialProof() {
  const logoRow = [...integrations, ...integrations];
  return (
    <section className="overflow-hidden border-y border-white/[.055] py-9">
      <Reveal>
        <p className="mb-7 text-center text-[11px] font-medium uppercase tracking-[.22em] text-zinc-600">Works wherever you work</p>
        <div className="mask-fade w-full">
          <div className="social-marquee flex w-max items-center">
            {logoRow.map((logo, index) => (
              <div key={`${logo.name}-${index}`} className="integration-logo mx-7 flex shrink-0 items-center gap-3 sm:mx-11" style={{ "--brand": logo.color } as CSSProperties} title={logo.name}>
                <span className="block h-7 w-7"><IntegrationMark mark={logo.mark} /></span>
                <span className="text-base font-semibold tracking-[-.035em]">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const steps = [
  { number: "01", icon: Mic2, title: "Say what you need", text: "Talk to UpTop like you would a helpful teammate—no rigid commands to memorize." },
  { number: "02", icon: Eye, title: "It understands the screen", text: "Private, real-time screen awareness gives your request the context it needs." },
  { number: "03", icon: MousePointer2, title: "Follow the glow", text: "UpTop points to the exact control and talks you through each step as you go." },
  { number: "04", icon: Bot, title: "Or let it handle it", text: "Hand off repeatable tasks to background agents while you keep moving." },
];

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text: string }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-indigo-400">{eyebrow}</p>
      <h2 className="text-[clamp(2.35rem,6vw,4.6rem)] font-semibold leading-[.98] tracking-[-.06em] text-white">{title}</h2>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">{text}</p>
    </Reveal>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 sm:py-36">
      <div className="container-shell">
        <SectionHeader eyebrow="How it works" title={<>From question to <span className="gradient-text">done.</span></>} text="One conversation is all it takes. UpTop turns your intent into clear, in-context action." />
        <div className="relative mt-20">
          <svg className="pointer-events-none absolute left-[9%] right-[9%] top-7 hidden h-3 w-[82%] overflow-visible md:block" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6 H1000" stroke="rgba(255,255,255,.07)" strokeWidth="2" />
            <motion.path d="M0 6 H1000" stroke="url(#stepLineDesktop)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: .45 }} transition={{ duration: 1.35, ease }} />
            <defs><linearGradient id="stepLineDesktop"><stop stopColor="#4f46e5"/><stop offset=".55" stopColor="#a855f7"/><stop offset="1" stopColor="#60a5fa"/></linearGradient></defs>
          </svg>
          <svg className="pointer-events-none absolute bottom-12 left-[23px] top-7 w-1 overflow-visible md:hidden" viewBox="0 0 4 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 0 V1000" stroke="rgba(255,255,255,.07)" strokeWidth="2" />
            <motion.path d="M2 0 V1000" stroke="url(#stepLineMobile)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: 1.4, ease }} />
            <defs><linearGradient id="stepLineMobile" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4f46e5"/><stop offset=".6" stopColor="#a855f7"/><stop offset="1" stopColor="#60a5fa"/></linearGradient></defs>
          </svg>
          <div className="relative grid gap-9 md:grid-cols-4 md:gap-4">
            {steps.map(({ number, icon: Icon, title, text }, index) => {
              const stepImages = ["/product/home.png", "/product/listening.png", "/product/pointing.png", "/product/settings.png"];
              const imagePositions = ["center 74%", "center 72%", "center 53%", "center 54%"];
              return (
                <motion.article key={number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ delay: index * .12, duration: .52, ease }} className="relative pl-[68px] md:pl-0">
                  <motion.div initial={{ borderColor: "rgba(255,255,255,.1)", boxShadow: "0 0 0 rgba(79,70,229,0)", filter: "saturate(.45)" }} whileInView={{ borderColor: "rgba(129,140,248,.58)", boxShadow: "0 0 34px rgba(99,102,241,.36)", filter: "saturate(1)" }} viewport={{ once: true, amount: .65 }} transition={{ delay: index * .12 + .08, duration: .45 }} className="absolute left-0 top-0 z-10 grid h-12 w-12 place-items-center rounded-full border bg-gradient-to-br from-indigo-500/25 to-violet-500/20 text-indigo-200 md:relative md:mx-auto md:h-14 md:w-14">
                    <Icon size={20} />
                  </motion.div>
                  <div className="glass overflow-hidden rounded-2xl md:mt-7">
                    <div className="step-shot relative h-36 overflow-hidden border-b border-white/7 sm:h-44 md:h-36 lg:h-44">
                      <Image src={stepImages[index]} alt={`${title} product state`} fill sizes="(max-width: 768px) 80vw, 280px" className="object-cover" style={{ objectPosition: imagePositions[index] }} />
                      <span className="absolute bottom-3 left-3 z-10 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 font-mono text-[9px] text-zinc-400 backdrop-blur-md">STEP {number}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold tracking-[-.03em]">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Eye, title: "Screen aware", text: "Understands the app, page, and controls in front of you—in real time." },
  { icon: MessageCircle, title: "Natural voice", text: "Speak normally. Interrupt, clarify, or change direction whenever you need." },
  { icon: MousePointer2, title: "Visual guidance", text: "A precise overlay shows you exactly where to tap without taking control away." },
  { icon: Layers3, title: "Across every app", text: "One consistent copilot for the tools, settings, and workflows already on your phone." },
  { icon: WandSparkles, title: "Background agents", text: "Delegate repeatable actions and come back when the work is ready." },
  { icon: ShieldCheck, title: "Privacy by design", text: "Screen context is used only when you ask, with clear controls always in reach." },
];

function Features() {
  return (
    <section id="features" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-600/7 blur-[140px]" />
      <div className="container-shell relative">
        <SectionHeader eyebrow="Built into the moment" title="Help that knows where you are." text="No app switching. No hunting through forums. UpTop understands the moment and stays out of the way." />
        <motion.div variants={parentVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }} className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, index) => (
            <motion.article key={title} variants={itemVariants} whileHover={{ y: -6, scale: 1.02 }} className="feature-card glass relative isolate rounded-2xl p-7 transition-shadow duration-300 hover:shadow-[0_24px_80px_rgba(77,55,190,.22)]">
              <div className="relative z-10">
                <div className={`feature-icon feature-icon-${index % 3} mb-8 grid h-11 w-11 place-items-center rounded-xl border border-indigo-300/15 bg-indigo-400/[.07] text-indigo-300 shadow-[inset_0_1px_0_rgba(255,255,255,.08)]`}><Icon size={20} /></div>
                <h3 className="text-xl font-semibold tracking-[-.035em]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const productStates = [
  { name: "Idle", src: "/product/home.png", caption: "Always close. Never in the way." },
  { name: "Listening", src: "/product/listening.png", caption: "Ready the second you speak." },
  { name: "Guiding", src: "/product/pointing.png", caption: "Every next step, illuminated." },
  { name: "Settings", src: "/product/settings.png", caption: "Simple controls, fully yours." },
];

function ProductDemo() {
  const [active, setActive] = useState(2);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % productStates.length), 4200);
    return () => window.clearInterval(timer);
  }, []);
  const state = productStates[active];

  return (
    <section id="demo" className="relative py-28 sm:py-36">
      <div className="container-shell">
        <SectionHeader eyebrow="See it in action" title={<>The answer appears <span className="gradient-text">on your screen.</span></>} text="UpTop combines voice, vision, and a lightweight overlay so guidance feels immediate and obvious." />
        <Reveal className="mt-16">
          <div className="glass relative overflow-hidden rounded-[28px] p-3 sm:p-5" onMouseLeave={() => undefined}>
            <CursorGlow className="z-10" />
            <div className="relative grid min-h-[650px] overflow-hidden rounded-[21px] border border-white/6 bg-[#07070a] lg:grid-cols-[.8fr_1.2fr]">
              <div className="relative z-20 flex flex-col justify-between p-7 sm:p-11 lg:py-14">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-indigo-400"><Zap size={14} /> Live guidance</div>
                  <AnimatePresence mode="wait">
                    <motion.div key={state.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}>
                      <h3 className="mt-6 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{state.name}</h3>
                      <p className="mt-4 max-w-sm text-lg text-zinc-400">{state.caption}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-1">
                  {productStates.map((option, index) => (
                    <button key={option.name} onClick={() => setActive(index)} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${active === index ? "border-indigo-400/30 bg-indigo-400/10 text-white" : "border-white/6 bg-white/[.025] text-zinc-500 hover:text-zinc-300"}`}>
                      <span>{option.name}</span>{active === index && <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[520px] overflow-hidden">
                <div className="absolute inset-10 rounded-full bg-indigo-600/14 blur-[90px]" />
                <AnimatePresence mode="wait">
                  <motion.div key={state.src} initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.015 }} transition={{ duration: .45, ease }} className="absolute inset-0">
                    <Image src={state.src} alt={`UpTop AI ${state.name.toLowerCase()} state`} fill sizes="(max-width: 1024px) 100vw, 700px" className="object-cover object-top" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const testimonials = [
  { quote: "It feels less like opening an assistant and more like having someone beside me who already understands the screen.", name: "Maya Chen", role: "Product designer", initials: "MC" },
  { quote: "I stopped sending my parents screen recordings. UpTop can calmly walk them through it in the moment.", name: "Adrian Cole", role: "Software engineer", initials: "AC" },
  { quote: "The pointer overlay is the magic. You still feel in control, but you never feel lost.", name: "Nia Roberts", role: "Creative director", initials: "NR" },
  { quote: "A genuinely useful layer on top of Android. It turns vague intent into the next obvious tap.", name: "Sami Noor", role: "Founder", initials: "SN" },
  { quote: "I use dozens of apps for work. Having one voice interface across all of them is a huge unlock.", name: "Elena Park", role: "Operations lead", initials: "EP" },
];

function Testimonials() {
  const cards = [...testimonials, ...testimonials];
  return (
    <section id="testimonials" className="overflow-hidden py-28 sm:py-36">
      <div className="container-shell"><SectionHeader eyebrow="Early voices" title="It just clicks." text="A calmer way to navigate the apps and tasks that used to slow you down." /></div>
      <Reveal className="mask-fade mt-16 w-full">
        <div className="marquee flex w-max gap-4 px-2">
          {cards.map((item, index) => (
            <article key={`${item.name}-${index}`} className="glass flex w-[320px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:w-[380px] sm:p-7">
              <p className="text-base leading-7 text-zinc-300">“{item.quote}”</p>
              <div className="mt-8 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500/40 to-violet-500/30 text-xs font-semibold text-indigo-100">{item.initials}</div>
                <div><p className="text-sm font-medium text-white">{item.name}</p><p className="text-xs text-zinc-600">{item.role}</p></div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

const tiers = [
  { name: "Free", monthly: 0, yearly: 0, description: "Try the essentials, no card needed.", features: ["Basic voice assistant", "10 guided sessions daily", "Core Android apps"], cta: "Start free" },
  { name: "Pro", monthly: 19, yearly: 15, description: "Your always-on personal copilot.", features: ["Unlimited voice", "Full screen awareness", "Background agents", "Advanced app support", "Priority beta features"], cta: "Start Pro trial", popular: true },
  { name: "Team", monthly: 39, yearly: 32, description: "Bring every teammate up to speed.", features: ["Everything in Pro", "Multi-seat workspace", "Shared agent templates", "Admin controls", "Priority support"], cta: "Contact sales" },
];

function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-1/2 h-[420px] bg-indigo-600/6 blur-[150px]" />
      <div className="container-shell relative">
        <SectionHeader eyebrow="Simple pricing" title="Start free. Upgrade when it clicks." text="Every plan begins with the same idea: less searching, fewer dead ends, more done." />
        <Reveal className="mt-9 flex justify-center">
          <div className="glass inline-flex items-center rounded-full p-1" role="group" aria-label="Billing period">
            {[false, true].map((value) => (
              <button key={String(value)} onClick={() => setYearly(value)} className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${yearly === value ? "text-white" : "text-zinc-500"}`}>
                {yearly === value && <motion.span layoutId="billing-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative">{value ? "Yearly · save 20%" : "Monthly"}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div variants={parentVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }} className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {tiers.map((tier) => (
            <motion.article key={tier.name} variants={itemVariants} className={`glass relative flex flex-col rounded-[24px] p-7 sm:p-8 ${tier.popular ? "border-indigo-400/40 shadow-[0_25px_100px_rgba(79,70,229,.16)] lg:-my-3 lg:py-11" : ""}`}>
              {tier.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.14em] text-white">Most popular</div>}
              <p className="text-lg font-semibold">{tier.name}</p>
              <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-500">{tier.description}</p>
              <div className="mt-7 flex items-end gap-1">
                <span className="text-lg text-zinc-400">$</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={yearly ? tier.yearly : tier.monthly} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }} className="text-5xl font-semibold tracking-[-.06em]">{yearly ? tier.yearly : tier.monthly}</motion.span>
                </AnimatePresence>
                <span className="mb-1 text-sm text-zinc-600">/ month</span>
              </div>
              <div className="my-8 h-px bg-white/8" />
              <ul className="space-y-4">
                {tier.features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm text-zinc-400"><span className="grid h-5 w-5 place-items-center rounded-full bg-indigo-400/10 text-indigo-300"><Check size={12} /></span>{feature}</li>)}
              </ul>
              <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: .98 }} href="#top" className={`mt-10 flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${tier.popular ? "button-primary text-white" : "border border-white/10 bg-white/[.04] text-zinc-200 hover:bg-white/[.07]"}`}>{tier.cta}</motion.a>
            </motion.article>
          ))}
        </motion.div>
        <p className="mt-7 text-center text-xs text-zinc-600">Yearly plans are billed annually. Cancel whenever you like.</p>
      </div>
    </section>
  );
}

const faqs = [
  ["What exactly can UpTop see?", "Only the screen context needed to answer your request, and only while screen awareness is active. You can pause access or hide the assistant at any time."],
  ["Does it control my phone for me?", "UpTop can guide you with a visual pointer or, when you explicitly choose, handle supported repeatable actions through background agents."],
  ["Which Android apps will it work with?", "The goal is broad compatibility across standard Android interfaces. The beta starts with common productivity, communication, media, and settings workflows."],
  ["Do I need to learn special voice commands?", "No. UpTop is built for conversational language. Say what you want, add context, interrupt, or correct it just as you would with a person."],
  ["When is iOS coming?", "Android comes first. iOS is on the roadmap, and you can join the waitlist to hear when testing opens."],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-28 sm:py-36">
      <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-indigo-400">FAQ</p>
          <h2 className="text-5xl font-semibold leading-[.98] tracking-[-.06em]">A few things you might be thinking.</h2>
          <p className="mt-6 text-base leading-7 text-zinc-500">Still curious? Say hello at <a href="mailto:hello@uptop.ai" className="text-zinc-300 underline decoration-white/20 underline-offset-4">hello@uptop.ai</a></p>
        </Reveal>
        <motion.div variants={parentVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} className="divide-y divide-white/8 border-y border-white/8">
          {faqs.map(([question, answer], index) => (
            <motion.div variants={itemVariants} key={question}>
              <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 py-6 text-left" aria-expanded={open === index}>
                <span className="text-base font-medium text-zinc-200 sm:text-lg">{question}</span>
                <motion.span animate={{ rotate: open === index ? 180 : 0 }} className="shrink-0 text-zinc-500"><ChevronDown size={19} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3, ease }} className="overflow-hidden"><p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-zinc-500">{answer}</p></motion.div>}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      <AmbientBlobs />
      <div className="container-shell relative text-center">
        <Reveal>
          <div className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-2xl border border-indigo-400/20 bg-indigo-400/10 text-indigo-300 shadow-[0_0_50px_rgba(79,70,229,.2)]"><Command size={24} /></div>
          <h2 className="mx-auto max-w-4xl text-[clamp(3rem,8vw,7rem)] font-semibold leading-[.9] tracking-[-.07em]">Stop searching.<br /><span className="gradient-text">Just ask.</span></h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">Your phone already knows how to do it. UpTop helps you find the way.</p>
          <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: .98 }} href="#pricing" className="button-primary mt-9 inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold">Try UpTop AI free <ArrowRight size={16} /></motion.a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/7 py-10">
      <div className="container-shell flex flex-col items-center justify-between gap-7 sm:flex-row">
        <div><div className="text-lg font-semibold"><Brand /></div><p className="mt-2 text-xs text-zinc-600">© 2026 UpTop AI. All rights reserved.</p></div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500">
          <a href="#features" className="hover:text-zinc-200">Features</a><a href="#pricing" className="hover:text-zinc-200">Pricing</a><a href="mailto:hello@uptop.ai" className="hover:text-zinc-200">Contact</a><a href="#" className="hover:text-zinc-200">Privacy</a><a href="#" className="hover:text-zinc-200">Terms</a>
        </div>
        <div className="flex gap-2"><a href="#" aria-label="Community" className="grid h-9 w-9 place-items-center rounded-full border border-white/8 text-zinc-500 hover:text-white"><Headphones size={15} /></a><a href="#" aria-label="Product updates" className="grid h-9 w-9 place-items-center rounded-full border border-white/8 text-zinc-500 hover:text-white"><Play size={14} /></a></div>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Features />
      <ProductDemo />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
