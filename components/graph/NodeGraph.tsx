"use client";

import type { CSSProperties } from "react";

/* ─── Types ──────────────────────────────────────────────────── */

export type Cluster = 1 | 2 | 3;

interface NodeData {
  id: string;
  label: string;
  x: number;
  y: number;
  isHub?: boolean;
  cluster?: Cluster;
}

interface EdgeData {
  from: string;
  to: string;
  delay: number;   // animation-delay in seconds
  duration: number; // animation-duration in seconds
}

/* ─── Graph data ─────────────────────────────────────────────── */
// ViewBox: 900 × 500 — hub at center (450, 250)

const NODES: NodeData[] = [
  { id: "hub",      label: "UpTop AI",  x: 450, y: 250, isHub: true },
  // Cluster 1 — communication
  { id: "gmail",    label: "Gmail",     x: 142, y: 108, cluster: 1 },
  { id: "slack",    label: "Slack",     x: 316, y: 72,  cluster: 1 },
  { id: "whatsapp", label: "WhatsApp",  x: 98,  y: 320, cluster: 1 },
  { id: "drive",    label: "Drive",     x: 248, y: 428, cluster: 1 },
  // Cluster 2 — visual / browser
  { id: "chrome",   label: "Chrome",    x: 598, y: 66,  cluster: 2 },
  { id: "settings", label: "Settings",  x: 78,  y: 200, cluster: 2 },
  { id: "photos",   label: "Photos",    x: 178, y: 405, cluster: 2 },
  // Cluster 3 — productivity / output
  { id: "notion",   label: "Notion",    x: 772, y: 122, cluster: 3 },
  { id: "calendar", label: "Calendar",  x: 818, y: 278, cluster: 3 },
  { id: "maps",     label: "Maps",      x: 742, y: 412, cluster: 3 },
  { id: "spotify",  label: "Spotify",   x: 496, y: 442, cluster: 3 },
];

const EDGES: EdgeData[] = [
  // Hub → cluster 1
  { from: "hub",  to: "gmail",    delay: 0.0, duration: 4.6 },
  { from: "hub",  to: "slack",    delay: 0.9, duration: 5.1 },
  { from: "hub",  to: "whatsapp", delay: 1.8, duration: 4.3 },
  { from: "hub",  to: "drive",    delay: 1.1, duration: 5.4 },
  // Hub → cluster 2
  { from: "hub",  to: "chrome",   delay: 0.4, duration: 5.6 },
  { from: "hub",  to: "settings", delay: 2.2, duration: 4.9 },
  { from: "hub",  to: "photos",   delay: 1.3, duration: 4.1 },
  // Hub → cluster 3
  { from: "hub",  to: "notion",   delay: 0.7, duration: 5.3 },
  { from: "hub",  to: "calendar", delay: 1.6, duration: 4.8 },
  { from: "hub",  to: "maps",     delay: 0.2, duration: 5.9 },
  { from: "hub",  to: "spotify",  delay: 2.5, duration: 4.4 },
  // Cross connections (slower, subtler)
  { from: "gmail",    to: "calendar", delay: 3.1, duration: 6.2 },
  { from: "slack",    to: "notion",   delay: 3.6, duration: 5.7 },
  { from: "drive",    to: "photos",   delay: 4.1, duration: 6.6 },
  { from: "chrome",   to: "notion",   delay: 2.9, duration: 7.1 },
];

/* ─── Helpers ────────────────────────────────────────────────── */

const byId = (id: string) => NODES.find((n) => n.id === id)!;

/** Place label away from the hub center so it never overlaps edges */
function labelPos(node: NodeData): { x: number; y: number; anchor: "start" | "middle" | "end" } {
  if (node.isHub) return { x: node.x, y: node.y + 34, anchor: "middle" };
  const dx = node.x - 450;
  const dy = node.y - 250;
  const r = 7;
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx > 0
      ? { x: node.x + r + 9, y: node.y + 4, anchor: "start" }
      : { x: node.x - r - 9, y: node.y + 4, anchor: "end" };
  }
  return dy > 0
    ? { x: node.x, y: node.y + r + 15, anchor: "middle" }
    : { x: node.x, y: node.y - r - 7,  anchor: "middle" };
}

/* ─── NodeGraph ──────────────────────────────────────────────── */

interface NodeGraphProps {
  /** When non-zero, only this cluster + hub are fully lit */
  activeCluster?: 0 | Cluster;
  className?: string;
  /** Omit text labels (used in compact contexts) */
  hideLabels?: boolean;
}

export function NodeGraph({
  activeCluster = 0,
  className = "",
  hideLabels = false,
}: NodeGraphProps) {
  const filtered = activeCluster !== 0;

  function edgeActive(edge: EdgeData) {
    if (!filtered) return true;
    const f = byId(edge.from);
    const t = byId(edge.to);
    return (
      (f.isHub && t.cluster === activeCluster) ||
      (t.isHub && f.cluster === activeCluster) ||
      (f.cluster === activeCluster && t.cluster === activeCluster)
    );
  }

  function nodeActive(node: NodeData) {
    return !filtered || node.isHub || node.cluster === activeCluster;
  }

  return (
    <svg
      viewBox="0 0 900 500"
      aria-label="Application network graph showing UpTop AI connected to your apps"
      className={`w-full overflow-visible select-none ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="ng-hub-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="ng-node-glow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="ng-hub-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#4f7cff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#4f7cff" stopOpacity="0.06" />
        </radialGradient>
      </defs>

      {/* ── Base edge lines (very dim) ── */}
      {EDGES.map((edge) => {
        const f = byId(edge.from);
        const t = byId(edge.to);
        const active = edgeActive(edge);
        return (
          <line
            key={`base-${edge.from}-${edge.to}`}
            x1={f.x} y1={f.y}
            x2={t.x} y2={t.y}
            stroke="#4f7cff"
            strokeWidth={1}
            style={{
              opacity: active ? 0.16 : 0.05,
              transition: "opacity 0.7s ease-in-out",
            }}
          />
        );
      })}

      {/* ── Traveling dot on each edge ── */}
      {EDGES.map((edge) => {
        const f = byId(edge.from);
        const t = byId(edge.to);
        const active = edgeActive(edge);
        return (
          <path
            key={`dot-${edge.from}-${edge.to}`}
            d={`M ${f.x} ${f.y} L ${t.x} ${t.y}`}
            pathLength={100}
            stroke="#4f7cff"
            strokeWidth={active ? 2 : 1.5}
            strokeDasharray="4 200"
            strokeLinecap="round"
            fill="none"
            style={
              {
                animation: `dot-travel ${edge.duration}s ${edge.delay}s linear infinite`,
                opacity: active ? 0.75 : 0.18,
                transition: "opacity 0.7s ease-in-out",
              } as CSSProperties
            }
          />
        );
      })}

      {/* ── Nodes ── */}
      {NODES.map((node, i) => {
        const R = node.isHub ? 18 : 5.5;
        const active = nodeActive(node);
        const breathDelay = ((i * 0.7) % 4).toFixed(1);
        const breathDur  = (3 + (i % 3)).toString();
        const lp = labelPos(node);

        return (
          <g key={node.id}>
            {/* Hub: outer breathing ring */}
            {node.isHub && (
              <circle
                cx={node.x} cy={node.y}
                r={30}
                fill="none"
                stroke="#4f7cff"
                strokeWidth={1}
                style={{
                  animation: `hub-ring 4.5s ${breathDelay}s ease-in-out infinite`,
                  transition: "opacity 0.7s ease-in-out",
                }}
              />
            )}

            {/* Hub: ambient fill background */}
            {node.isHub && (
              <circle
                cx={node.x} cy={node.y}
                r={28}
                fill="url(#ng-hub-fill)"
                style={{ filter: "blur(6px)" }}
              />
            )}

            {/* Main node circle */}
            <circle
              cx={node.x} cy={node.y}
              r={R}
              fill={node.isHub ? "rgba(79,124,255,0.18)" : "rgba(79,124,255,0.55)"}
              stroke="#4f7cff"
              strokeWidth={node.isHub ? 1.5 : 1}
              filter={node.isHub ? "url(#ng-hub-glow)" : active ? "url(#ng-node-glow)" : undefined}
              style={{
                animation: `node-breathe ${breathDur}s ${breathDelay}s ease-in-out infinite`,
                opacity: active ? 1 : 0.22,
                transition: "opacity 0.7s ease-in-out",
              }}
            />

            {/* Label */}
            {!hideLabels && (
              <text
                x={lp.x} y={lp.y}
                textAnchor={lp.anchor}
                fontSize={node.isHub ? 11 : 9}
                style={{
                  fontFamily: "ui-sans-serif, system-ui, sans-serif",
                  fill: node.isHub
                    ? "rgba(200,213,255,0.92)"
                    : active
                    ? "rgba(255,255,255,0.42)"
                    : "rgba(255,255,255,0.15)",
                  fontWeight: node.isHub ? 600 : 400,
                  letterSpacing: node.isHub ? "-0.01em" : "0.01em",
                  transition: "fill 0.7s ease-in-out",
                }}
              >
                {node.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
