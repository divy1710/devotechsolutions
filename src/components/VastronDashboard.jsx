import { useState } from "react";
import {
  Activity,
  Layers,
  CheckCircle2,
  Users,
  BarChart2,
  ShieldCheck,
} from "lucide-react";

const loomRows = [
  { id: "LM-101", quality: "Cotton 40s Poplin", rpm: "680", efficiency: "93.2%", meters: "412 m", status: "Running" },
  { id: "LM-102", quality: "Cotton 40s Poplin", rpm: "675", efficiency: "91.8%", meters: "398 m", status: "Running" },
  { id: "LM-103", quality: "PC 65/35 Twill", rpm: "640", efficiency: "89.4%", meters: "365 m", status: "Running" },
  { id: "LM-104", quality: "Viscose Plain", rpm: "—", efficiency: "76.0%", meters: "240 m", status: "Beam Change" },
];

const yarnBeams = [
  { beam: "BM-442", count: "40s Combed", allocated: "LM-101 / LM-102", remaining: "1,840 m", progress: 74 },
  { beam: "BM-445", count: "30s Carded", allocated: "LM-103", remaining: "920 m", progress: 42 },
  { beam: "BM-449", count: "60s Compact", allocated: "LM-105 / LM-106", remaining: "2,450 m", progress: 91 },
];

const efficiencyBars = [
  { shed: "Shed A", value: 92 },
  { shed: "Shed B", value: 89 },
  { shed: "Shed C", value: 94 },
  { shed: "Shed D", value: 87 },
];

const qualityPayroll = [
  { shift: "Shift A · Day", inspected: "6,420 m", gradeA: "98.4%", weavers: "12 Operators", payrollStatus: "Verified" },
  { shift: "Shift B · Night", inspected: "5,980 m", gradeA: "97.9%", weavers: "12 Operators", payrollStatus: "Verified" },
];

export default function VastronDashboard() {
  const [activeTab, setActiveTab] = useState("looms");

  const tabs = [
    { id: "looms", label: "Looms", icon: Activity },
    { id: "beams", label: "Yarn & Beams", icon: Layers },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "quality", label: "Quality & Payroll", icon: ShieldCheck },
  ];

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-elevated ring-1 ring-slate-900/5">
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-brand-border bg-slate-50/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden items-center gap-1.5 pr-1 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-primary text-[11px] font-bold text-white shadow-sm">
            V
          </div>
          <p className="truncate text-xs font-bold tracking-tight text-brand-navy">
            VASTRON <span className="font-normal text-slate-300">|</span>{" "}
            <span className="font-medium text-slate-600">Textile Suite</span>
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulseSubtle" />
          Shift A Active
        </span>
      </div>

      {/* Navigation Pill Bar (wraps cleanly on mobile) */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-brand-border bg-white px-4 py-2.5 sm:px-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-brand-primary text-white shadow-sm"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-brand-navy sm:bg-transparent"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-px border-b border-brand-border bg-brand-border sm:grid-cols-4">
        <div className="bg-white p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Active Looms</span>
            <Activity className="h-3.5 w-3.5 text-brand-primary" />
          </div>
          <p className="mt-1 font-mono text-base font-bold text-brand-navy sm:text-lg">
            46 <span className="text-xs font-normal text-slate-400">/ 48</span>
          </p>
        </div>
        <div className="bg-white p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Avg Efficiency</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          </div>
          <p className="mt-1 font-mono text-base font-bold text-brand-navy sm:text-lg">
            90.8%
          </p>
        </div>
        <div className="bg-white p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Shift Output</span>
            <Layers className="h-3.5 w-3.5 text-brand-primary" />
          </div>
          <p className="mt-1 font-mono text-base font-bold text-brand-navy sm:text-lg">
            14,820 m
          </p>
        </div>
        <div className="bg-white p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Shift Crew</span>
            <Users className="h-3.5 w-3.5 text-slate-500" />
          </div>
          <p className="mt-1 font-mono text-base font-bold text-brand-navy sm:text-lg">
            24 Active
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[235px] p-4 sm:p-5">
        {activeTab === "looms" ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Loom Production Summary · Shift A
              </p>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-brand-primary">
                Real-Time Floor Log
              </span>
            </div>

            {/* Mobile Card List (no clipping on small screens) */}
            <div className="space-y-2.5 sm:hidden">
              {loomRows.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-brand-border bg-slate-50/70 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-navy">
                        {row.id}
                      </span>
                      <span className="mx-1.5 text-slate-300">•</span>
                      <span className="text-xs font-medium text-slate-700">
                        {row.quality}
                      </span>
                    </div>
                    <span
                      className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        row.status === "Running"
                          ? "bg-blue-50 text-brand-primary"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 border-t border-slate-200/70 pt-2 text-[11px]">
                    <div>
                      <span className="block text-[10px] text-slate-400">RPM</span>
                      <span className="font-mono font-medium text-slate-700">{row.rpm}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400">Efficiency</span>
                      <span className="font-mono font-semibold text-brand-primary">
                        {row.efficiency}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-slate-400">Output</span>
                      <span className="font-mono font-medium text-brand-navy">{row.meters}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-brand-border text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="pb-2 pr-3">Loom</th>
                    <th className="pb-2 pr-3">Fabric Quality</th>
                    <th className="pb-2 pr-3">RPM</th>
                    <th className="pb-2 pr-3">Efficiency</th>
                    <th className="pb-2 pr-3">Meters</th>
                    <th className="pb-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loomRows.map((row) => (
                    <tr key={row.id} className="transition-colors hover:bg-blue-50/40">
                      <td className="py-2.5 pr-3 font-mono font-semibold text-brand-navy">
                        {row.id}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-700">{row.quality}</td>
                      <td className="py-2.5 pr-3 font-mono text-slate-600">{row.rpm}</td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-brand-primary">
                        {row.efficiency}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-700">{row.meters}</td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            row.status === "Running"
                              ? "bg-blue-50 text-brand-primary"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {activeTab === "beams" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Active Beam &amp; Yarn Allocation
              </p>
              <span className="text-[11px] font-medium text-slate-500">
                Lot Traceability Enabled
              </span>
            </div>
            <div className="space-y-2.5">
              {yarnBeams.map((item) => (
                <div
                  key={item.beam}
                  className="rounded-xl border border-brand-border bg-slate-50/70 p-3 transition-colors hover:border-blue-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-mono font-bold text-brand-navy">
                        {item.beam}
                      </span>
                      <span className="mx-2 text-slate-300">•</span>
                      <span className="font-medium text-slate-700">{item.count}</span>
                    </div>
                    <div className="font-mono text-slate-600">
                      Remaining: <strong className="text-brand-navy">{item.remaining}</strong>
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    Assigned Looms: {item.allocated}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "analytics" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Shed-Wise Efficiency Comparison
              </p>
              <span className="font-mono text-[11px] font-semibold text-brand-primary">
                Target: 88.0%
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3 pt-2">
              {efficiencyBars.map((bar) => (
                <div key={bar.shed} className="flex flex-col items-center">
                  <span className="mb-1.5 font-mono text-xs font-bold text-brand-navy">
                    {bar.value}%
                  </span>
                  <div className="flex h-28 w-full max-w-[48px] items-end rounded-lg bg-slate-100 p-1">
                    <div
                      className="w-full rounded-md bg-gradient-to-t from-brand-primary to-brand-accent transition-all duration-500"
                      style={{ height: `${bar.value}%` }}
                    />
                  </div>
                  <span className="mt-2 text-[11px] font-medium text-slate-600">
                    {bar.shed}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "quality" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Quality Inspection &amp; Weaver Payroll Sync
              </p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Auto-Calculated
              </span>
            </div>
            <div className="grid gap-3">
              {qualityPayroll.map((item) => (
                <div
                  key={item.shift}
                  className="rounded-xl border border-brand-border bg-slate-50/70 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-brand-navy">
                      {item.shift}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-brand-primary">
                      Payroll: {item.payrollStatus}
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] text-slate-400">Inspected</span>
                      <span className="font-mono font-semibold text-brand-navy">{item.inspected}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400">Grade A</span>
                      <span className="font-mono font-semibold text-emerald-600">{item.gradeA}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400">Workforce</span>
                      <span className="font-medium text-slate-700">{item.weavers}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
