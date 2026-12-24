import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, Layers, Workflow } from "lucide-react";

const pipelineNodes = [
  {
    id: "inward",
    label: "Material Inward",
    sub: "Yarn & Lot Logs",
    icon: Layers,
    detail: "Party challans, yarn counts, beam gaiting, and net weight verification logged at entry.",
  },
  {
    id: "floor",
    label: "Floor Execution",
    sub: "Looms & TFO",
    icon: Cpu,
    detail: "Shift-wise loom picks, RPM, efficiency monitoring, and roll-wise TFO twisting records.",
  },
  {
    id: "output",
    label: "Analytics & Output",
    sub: "Quality & Reports",
    icon: Activity,
    detail: "Automated production summaries, quality grading, payroll prep, and dispatch ledgers.",
  },
];

export default function HeroTechVisual() {
  const [selectedNode, setSelectedNode] = useState("floor");
  const activeDetail = pipelineNodes.find((n) => n.id === selectedNode);

  return (
    <div className="relative mx-auto w-full max-w-[560px] select-none">
      {/* Subtle ambient glow behind composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-sky-400/10 to-transparent blur-2xl"
      />

      {/* Main architectural dark navy frame */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-brand-navy p-5 shadow-elevated ring-1 ring-white/10 sm:p-6">
        <div className="dark-tech-grid-bg pointer-events-none absolute inset-0 opacity-60" />

        {/* Top system bar */}
        <div className="relative flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-accent animate-pulseSubtle" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
              Manufacturing Software Stack
            </span>
          </div>
          <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
            CONNECTED FLOOR
          </span>
        </div>

        <div className="relative mt-5 grid gap-4">
          {/* Row 1: Two primary platform telemetry modules */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <motion.a
              href="#vastron"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="group rounded-xl border border-slate-700/70 bg-slate-900/90 p-4 transition-all hover:border-sky-400/50 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                  VASTRON
                </span>
                <Activity className="h-4 w-4 text-sky-400 transition-transform group-hover:scale-110" />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">
                Weaving &amp; Loom Control
              </p>
              <div className="mt-3 flex items-end justify-between border-t border-slate-800 pt-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Shift Efficiency
                  </span>
                  <span className="font-mono text-lg font-bold text-white">
                    91.4%
                  </span>
                </div>
                <svg width="72" height="26" viewBox="0 0 72 26" fill="none">
                  <path
                    d="M2 20 L16 17 L28 19 L42 10 L56 12 L70 4"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 20 L16 17 L28 19 L42 10 L56 12 L70 4 L70 25 L2 25 Z"
                    fill="url(#vastronSpark)"
                  />
                  <defs>
                    <linearGradient id="vastronSpark" x1="0" y1="0" x2="0" y2="25" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#38BDF8" stopOpacity="0.3" />
                      <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.a>

            <motion.a
              href="#twistra"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="group rounded-xl border border-slate-700/70 bg-slate-900/90 p-4 transition-all hover:border-blue-400/50 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-blue-400">
                  TWISTRA
                </span>
                <Workflow className="h-4 w-4 text-blue-400 transition-transform group-hover:scale-110" />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">
                TFO Job Work &amp; Rolls
              </p>
              <div className="mt-3 flex items-end justify-between border-t border-slate-800 pt-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Twist Spec
                  </span>
                  <span className="font-mono text-lg font-bold text-white">
                    850 <span className="text-xs font-medium text-sky-300">TPM · S</span>
                  </span>
                </div>
                <div className="flex gap-1">
                  {[65, 85, 72, 94, 88].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-2 rounded-sm bg-blue-500/80 transition-all group-hover:bg-sky-400"
                      style={{ height: `${Math.round(h * 0.26)}px` }}
                    />
                  ))}
                </div>
              </div>
            </motion.a>
          </div>

          {/* Row 2: Interactive Operational Data Pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="rounded-xl border border-slate-700/60 bg-[#0F213E]/90 p-4"
          >
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-mono uppercase tracking-wider">
                Operational Pipeline (Click stage)
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulseSubtle" />
                SYNCED
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {pipelineNodes.map((node, index) => {
                const Icon = node.icon;
                const isSelected = selectedNode === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node.id)}
                    className={`relative rounded-lg border px-2.5 py-3 text-center transition-all ${
                      isSelected
                        ? "border-sky-400/70 bg-slate-900 shadow-sm"
                        : "border-slate-700/60 bg-slate-900/50 hover:border-slate-600"
                    }`}
                  >
                    <Icon
                      className={`mx-auto h-4 w-4 ${
                        isSelected ? "text-brand-accent" : "text-slate-400"
                      }`}
                    />
                    <p className="mt-1.5 text-[11px] font-semibold text-white">
                      {node.label}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {node.sub}
                    </p>
                    {index < 2 ? (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block absolute -right-2.5 top-1/2 h-[2px] w-3 -translate-y-1/2 bg-sky-400/40"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {activeDetail ? (
              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                <span className="font-mono font-semibold text-brand-accent">
                  {activeDetail.label}:{" "}
                </span>
                {activeDetail.detail}
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
