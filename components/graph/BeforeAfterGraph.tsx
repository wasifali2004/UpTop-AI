"use client";

import type { CSSProperties } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

/* ─── Types ──────────────────────────────────────────────────── */

interface MiniNode {
  id: string;
  x: number;
  y: number;
  isHub?: boolean;
}

interface MiniEdge {
  from: string;
  to: string;
  /** draw-in delay in seconds (after section enters view) */
  delay: number;
  dim?: boolean; // for "before" graph crossed/dim edges
}

/* ─── Before graph ─────────────────────────────────────────────
   7 nodes scattered with overlapping edges — "disconnected chaos"
────────────────────────────────────────────────────────────────*/

const BEFORE_NODES: MiniNode[] = [
  { id: "b1", x: 62,  y: 58  },
  { id: "b2", x: 290, y: 32  },
  { id: "b3", x: 468, y: 82  },
  { id: "b4", x: 120, y: 195 },
  { id: "b5", x: 380, y: 205 },
  { id: "b6", x: 445, y: 315 },
  { id: "b7", x: 88,  y: 315 },
];

/** Some edges cross — visually "chaotic" */
const BEFORE_EDGES: MiniEdge[] = [
  { from: "b1", to: "b3",  delay: 0,    dim: false }, // long diagonal
  { from: "b2", to: "b6",  delay: 0,    dim: true  }, // crossing
  { from: "b4", to: "b3",  delay: 0,    dim: false }, // crossing
  { from: "b5", to: "b7",  delay: 0,    dim: true  }, // crossing
  { from: "b1", to: "b5",  delay: 0,    dim: false },
  { from: "b7", to: "b3",  delay: 0,    dim: true  }, // long crossing
];

/* ─── After graph ──────────────────────────────────────────────
   7 nodes in hub-spoke with UpTop at center — "connected order"
────────────────────────────────────────────────────────────────*/

const AFTER_NODES: MiniNode[] = [
  { id: "hub", x: 265, y: 185, isHub: true },
  { id: "a1",  x: 88,  y: 60  },
  { id: "a2",  x: 270, y: 38  },
  { id: "a3",  x: 458, y: 72  },
  { id: "a4",  x: 472, y: 196 },
  { id: "a5",  x: 378, y: 325 },
  { id: "a6",  x: 148, y: 322 },
];

const AFTER_EDGES: MiniEdge[] = [
  { from: "hub", to: "a1", delay: 0.0 },
  { from: "hub", to: "a2", delay: 0.1 },
  { from: "hub", to: "a3", delay: 0.2 },
  { from: "hub", to: "a4", delay: 0.3 },
  { from: "hub", to: "a5", delay: 0.4 },
  { from: "hub", to: "a6", delay: 0.5 },
];

/* ─── App labels (paired by position) ───────────────────────── */
const AFTER_LABELS: Record<string, string> = {
  hub: "UpTop AI",
  a1: "Gmail",
  a2: "Calendar",
  a3: "Chrome",
  a4: "Notion",
  a5: "Spotify",
  a6: "WhatsApp",
};

/* ─── Helpers ────────────────────────────────────────────────── */
const miniById = (nodes: MiniNode[], id: string) => nodes.find((n) => n.id === id)!;

/* ─── Mini graph sub-components ─────────────────────────────── */

function BeforeGraph({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 530 380"
      aria-hidden="true"
      className="w-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
    >
      {BEFORE_EDGES.map((edge) => {
        const f = miniById(BEFORE_NODES, edge.from);
        const t = miniById(BEFORE_NODES, edge.to);
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={f.x} y1={f.y}
            x2={t.x} y2={t.y}
            stroke={edge.dim ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.14)"}
            strokeWidth={1}
            strokeDasharray={edge.dim ? "4 5" : undefined}
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.6s ease-in-out",
            }}
          />
        );
      })}
      {BEFORE_NODES.map((node, i) => (
        <circle
          key={node.id}
          cx={node.x} cy={node.y}
          r={5}
          fill="rgba(255,255,255,0.35)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={1}
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity 0.5s ease-in-out ${i * 0.04}s`,
          }}
        />
      ))}
    </svg>
  );
}

function AfterGraph({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 530 380"
      aria-label="Clean hub-spoke network with UpTop AI at center"
      className="w-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="bag-hub-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="bag-hub-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#4f7cff" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#4f7cff" stopOpacity="0.05" />
        </radialGradient>
      </defs>

      {/* Draw-in edges */}
      {AFTER_EDGES.map((edge) => {
        const f = miniById(AFTER_NODES, edge.from);
        const t = miniById(AFTER_NODES, edge.to);
        return (
          <path
            key={`${edge.from}-${edge.to}`}
            d={`M ${f.x} ${f.y} L ${t.x} ${t.y}`}
            pathLength={1}
            stroke="#4f7cff"
            strokeWidth={1.5}
            strokeDasharray="1 1"
            fill="none"
            style={
              {
                animation: visible
                  ? `draw-in 0.55s ${edge.delay + 0.3}s cubic-bezier(0.25,0.46,0.45,0.94) forwards`
                  : "none",
                strokeDashoffset: visible ? undefined : 1,
                opacity: visible ? 0.55 : 0,
                transition: "opacity 0.4s ease-in-out",
              } as CSSProperties
            }
          />
        );
      })}

      {/* Nodes */}
      {AFTER_NODES.map((node, i) => {
        const isHub = node.isHub ?? false;
        const R = isHub ? 16 : 5;
        const label = AFTER_LABELS[node.id];

        // Label position
        const cx = 265, cy = 185;
        const dx = node.x - cx, dy = node.y - cy;
        let lx = node.x, ly = node.y + R + 14;
        let anchor: "start" | "middle" | "end" = "middle";
        if (!isHub) {
          if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) { lx = node.x + R + 8; ly = node.y + 4; anchor = "start"; }
            else         { lx = node.x - R - 8; ly = node.y + 4; anchor = "end";   }
          } else {
            if (dy > 0) { lx = node.x; ly = node.y + R + 14; anchor = "middle"; }
            else         { lx = node.x; ly = node.y - R - 7;  anchor = "middle"; }
          }
        }

        return (
          <g key={node.id}>
            {isHub && (
              <>
                <circle cx={node.x} cy={node.y} r={26} fill="url(#bag-hub-bg)" style={{ filter: "blur(5px)" }} />
                <circle cx={node.x} cy={node.y} r={24} fill="none" stroke="#4f7cff" strokeWidth={1}
                  style={{ opacity: 0.2, animation: "hub-ring 4s ease-in-out infinite" }} />
              </>
            )}
            <circle
              cx={node.x} cy={node.y}
              r={R}
              fill={isHub ? "rgba(79,124,255,0.18)" : "rgba(79,124,255,0.55)"}
              stroke="#4f7cff"
              strokeWidth={isHub ? 1.5 : 1}
              filter={isHub ? "url(#bag-hub-glow)" : undefined}
              style={{
                opacity: visible ? 1 : 0,
                transition: `opacity 0.5s ease-in-out ${0.1 + i * 0.05}s`,
              }}
            />
            <text
              x={lx} y={ly}
              textAnchor={anchor}
              fontSize={isHub ? 10 : 8.5}
              style={{
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
                fill: isHub ? "rgba(200,213,255,0.92)" : "rgba(255,255,255,0.4)",
                fontWeight: isHub ? 600 : 400,
                opacity: visible ? 1 : 0,
                transition: `opacity 0.5s ease-in-out ${0.15 + i * 0.06}s`,
              }}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ─── Main export ────────────────────────────────────────────── */

interface BeforeAfterGraphProps {
  className?: string;
}

export function BeforeAfterGraph({ className = "" }: BeforeAfterGraphProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10 ${className}`}
    >
      {/* Before panel */}
      <div
        className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0d0f] p-6"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease-in-out, transform 0.6s ease-in-out",
        }}
      >
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#6b6b82]">
          Before UpTop
        </p>
        <BeforeGraph visible={visible} />
        <p className="mt-4 text-xs leading-5 text-[#6b6b82]">
          Fragmented apps with no shared context. Every task starts from scratch.
        </p>
      </div>

      {/* After panel */}
      <div
        className="relative overflow-hidden rounded-2xl border border-[rgba(79,124,255,0.22)] bg-[#0d0d0f] p-6"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease-in-out 0.15s, transform 0.6s ease-in-out 0.15s",
        }}
      >
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4f7cff]">
          With UpTop
        </p>
        <AfterGraph visible={visible} />
        <p className="mt-4 text-xs leading-5 text-[#9898b0]">
          Every app connected through one layer. One voice, full context, instant action.
        </p>
      </div>
    </div>
  );
}
