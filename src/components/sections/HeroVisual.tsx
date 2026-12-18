"use client";

import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

/** Nodes of the small constellation — a quiet nod to graph/AI work. */
/** Kept in the upper half so the code card never covers a node. */
const NODES = [
  { x: 14, y: 20, r: 2.6 },
  { x: 38, y: 9, r: 2.1 },
  { x: 66, y: 12, r: 2.4 },
  { x: 88, y: 26, r: 2.8 },
  { x: 22, y: 43, r: 2.3 },
  { x: 78, y: 46, r: 2.5 },
  { x: 50, y: 29, r: 4.6 },
];
const EDGES: [number, number][] = [
  [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [0, 1], [1, 2], [2, 3], [4, 0], [5, 3],
];

const CODE: { t: string; c?: string }[][] = [
  [{ t: "const", c: "kw" }, { t: " engineer " }, { t: "=", c: "op" }, { t: " {" }],
  [{ t: "  name" }, { t: ":", c: "op" }, { t: ' "Ahoussinou Pacome"', c: "str" }, { t: "," }],
  [{ t: "  focus" }, { t: ":", c: "op" }, { t: " [" }, { t: '"web"', c: "str" }, { t: ", " }, { t: '"ai"', c: "str" }, { t: "]," }],
  [{ t: "  status" }, { t: ":", c: "op" }, { t: ' "open to junior roles"', c: "str" }, { t: "," }],
  [{ t: "};" }],
];

const tone: Record<string, string> = {
  kw: "text-accent",
  str: "text-[var(--ok)]",
  op: "text-faint",
};

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden="true">
      {/* soft halo behind the hub node */}
      <div
        className="absolute left-1/2 top-[18%] size-56 -translate-x-1/2 rounded-full opacity-[0.18] blur-[56px]"
        style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
      />
      {/* Constellation */}
      <svg viewBox="0 0 100 58" className="absolute inset-x-0 top-0 h-[58%] w-full overflow-visible">
        <g stroke="var(--line-strong)" strokeWidth="0.25">
          {EDGES.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease, delay: 0.6 + i * 0.07 }}
            />
          ))}
        </g>
        {NODES.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            className={i === NODES.length - 1 ? "fill-accent" : "fill-[var(--text-faint)]"}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: i === NODES.length - 1 ? 1 : 0.6 }}
            transition={{ duration: 0.55, ease, delay: 0.75 + i * 0.07 }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          />
        ))}
        <motion.circle
          cx={NODES[6].x}
          cy={NODES[6].y}
          r={NODES[6].r}
          className="fill-none stroke-accent"
          strokeWidth="0.4"
          animate={{ r: [4.6, 13], opacity: [0.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
      </svg>

      {/* Code card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease, delay: 0.5 }}
        className="absolute bottom-6 left-1/2 w-[min(23.5rem,100%)] -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-[color-mix(in_srgb,var(--bg-elevated)_92%,transparent)] shadow-[var(--shadow-card)] backdrop-blur-md"
      >
        <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[var(--line-strong)]" />
            <span className="size-2 rounded-full bg-[var(--line-strong)]" />
            <span className="size-2 rounded-full bg-[var(--line-strong)]" />
          </span>
          <span className="ml-1 font-mono text-[0.6875rem] text-faint">profile.ts</span>
        </div>
        <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[0.72rem] leading-[1.75]">
          <code>
            {CODE.map((row, i) => (
              <motion.span
                key={i}
                className="flex gap-3"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.95 + i * 0.1 }}
              >
                <span className="w-3 select-none text-right text-[var(--line-strong)]">{i + 1}</span>
                <span className="text-muted">
                  {row.map((tk, j) => (
                    <span key={j} className={tk.c ? tone[tk.c] : undefined}>
                      {tk.t}
                    </span>
                  ))}
                </span>
              </motion.span>
            ))}
            <motion.span
              className="ml-6 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-accent"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
            />
          </code>
        </pre>
      </motion.div>
    </div>
  );
}
