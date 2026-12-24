import { useState } from "react";
import { Scale, Disc, FileText, ArrowRightLeft, BarChart3 } from "lucide-react";

const rollRecords = [
  { roll: "RL-408", machine: "TFO-04", denier: "150D Poly", tpm: "850 · S", netWt: "4.82 kg", party: "Shree Textiles" },
  { roll: "RL-409", machine: "TFO-04", denier: "150D Poly", tpm: "850 · S", netWt: "4.85 kg", party: "Shree Textiles" },
  { roll: "RL-410", machine: "TFO-07", denier: "80D Nylon", tpm: "1120 · Z", netWt: "3.64 kg", party: "Navkar Yarns" },
  { roll: "RL-411", machine: "TFO-09", denier: "300D Poly", tpm: "620 · S", netWt: "5.10 kg", party: "Arvind Spinners" },
];

const inwardLots = [
  { challan: "INW-2041", party: "Shree Textiles", lot: "LOT-88A", inwardWt: "1,250.0 kg", twistedWt: "942.5 kg", balance: "307.5 kg", pct: 75 },
  { challan: "INW-2042", party: "Navkar Yarns", lot: "LOT-19C", inwardWt: "840.0 kg", twistedWt: "618.2 kg", balance: "221.8 kg", pct: 74 },
  { challan: "INW-2043", party: "Arvind Spinners", lot: "LOT-52B", inwardWt: "2,100.0 kg", twistedWt: "1,120.0 kg", balance: "980.0 kg", pct: 53 },
];

const jobWorkReports = [
  { party: "Shree Textiles", orders: "3 Active Lots", twist: "850 TPM (S)", dispatched: "942.5 kg", status: "Ready for Dispatch" },
  { party: "Navkar Yarns", orders: "2 Active Lots", twist: "1120 TPM (Z)", dispatched: "618.2 kg", status: "In Twisting" },
];

export default function TwistraDashboard() {
  const [view, setView] = useState("rolls");

  const views = [
    { id: "rolls", label: "Roll Records", icon: Disc },
    { id: "inward", label: "Yarn Inward & Weight", icon: Scale },
    { id: "reports", label: "Job Work Reports", icon: BarChart3 },
  ];

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-[#081424] text-slate-100 shadow-elevated ring-1 ring-white/10">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 bg-[#060F1C] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden items-center gap-1.5 pr-1 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-accent text-[11px] font-bold text-brand-navy">
            T
          </div>
          <p className="truncate text-xs font-bold tracking-tight text-white">
            TWISTRA <span className="font-normal text-slate-600">|</span>{" "}
            <span className="font-medium text-slate-300">TFO Ledger</span>
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
          TPM &amp; S/Z VERIFIED
        </span>
      </div>

      {/* Sub-navigation Tabs (wraps cleanly on mobile) */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 bg-[#0A182B] px-4 py-2.5 sm:px-5">
        {views.map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? "bg-brand-primary text-white shadow-sm"
                  : "bg-slate-900/60 text-slate-400 hover:bg-slate-800/80 hover:text-white sm:bg-transparent"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 gap-px border-b border-slate-800 bg-slate-800 sm:grid-cols-4">
        <div className="bg-[#0B192C] p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Inward Balance</span>
            <ArrowRightLeft className="h-3.5 w-3.5 text-brand-accent" />
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-white sm:text-base">
            1,509.3 <span className="text-xs font-normal text-slate-400">kg</span>
          </p>
        </div>
        <div className="bg-[#0B192C] p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Rolls Logged</span>
            <Disc className="h-3.5 w-3.5 text-brand-accent" />
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-white sm:text-base">
            184 Rolls
          </p>
        </div>
        <div className="bg-[#0B192C] p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Active Twist Spec</span>
            <FileText className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-sky-300 sm:text-base">
            850 TPM · S/Z
          </p>
        </div>
        <div className="bg-[#0B192C] p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Net Wt. Today</span>
            <Scale className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-white sm:text-base">
            842.6 kg
          </p>
        </div>
      </div>

      {/* Main Table View */}
      <div className="min-h-[235px] p-4 sm:p-5">
        {view === "rolls" ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Roll-Wise Production &amp; TPM Verification
              </p>
              <span className="font-mono text-[10px] text-slate-400">
                Doft &amp; Net Weight
              </span>
            </div>

            {/* Mobile Card List */}
            <div className="space-y-2.5 sm:hidden">
              {rollRecords.map((row) => (
                <div
                  key={row.roll}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-accent">
                        {row.roll}
                      </span>
                      <span className="mx-1.5 text-slate-600">•</span>
                      <span className="font-mono text-xs text-slate-300">
                        {row.machine}
                      </span>
                    </div>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                      {row.tpm}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 border-t border-slate-800 pt-2 text-[11px]">
                    <div>
                      <span className="block text-[10px] text-slate-500">Yarn</span>
                      <span className="text-slate-200">{row.denier}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Net Wt</span>
                      <span className="font-mono font-semibold text-white">
                        {row.netWt}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-slate-500">Party</span>
                      <span className="text-slate-300">{row.party}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="pb-2 pr-3">Roll ID</th>
                    <th className="pb-2 pr-3">TFO</th>
                    <th className="pb-2 pr-3">Yarn</th>
                    <th className="pb-2 pr-3">TPM &amp; S/Z</th>
                    <th className="pb-2 pr-3">Net Wt</th>
                    <th className="pb-2 text-right">Party</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {rollRecords.map((row) => (
                    <tr key={row.roll} className="transition-colors hover:bg-slate-800/50">
                      <td className="py-2.5 pr-3 font-mono font-semibold text-brand-accent">
                        {row.roll}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-300">{row.machine}</td>
                      <td className="py-2.5 pr-3 text-slate-200">{row.denier}</td>
                      <td className="py-2.5 pr-3">
                        <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                          {row.tpm}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-white">
                        {row.netWt}
                      </td>
                      <td className="py-2.5 text-right text-slate-300">{row.party}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {view === "inward" ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Party-Wise Yarn Inward &amp; Weight Reconciliation
              </p>
              <span className="font-mono text-[10px] text-slate-400">
                Challan Tracked
              </span>
            </div>
            <div className="space-y-2.5">
              {inwardLots.map((item) => (
                <div
                  key={item.challan}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-mono font-semibold text-brand-accent">
                        {item.challan}
                      </span>
                      <span className="mx-2 text-slate-600">•</span>
                      <span className="font-medium text-white">{item.party}</span>
                      <span className="ml-2 font-mono text-[10px] text-slate-400">
                        ({item.lot})
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-sky-300">
                      Bal: {item.balance}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-400">
                    <span>Inward: {item.inwardWt}</span>
                    <span className="text-emerald-400">Twisted: {item.twistedWt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {view === "reports" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Party-Wise Job Work Summary
              </p>
              <span className="font-mono text-[10px] text-sky-300">
                Dispatch Ledger
              </span>
            </div>
            <div className="grid gap-3">
              {jobWorkReports.map((rep) => (
                <div
                  key={rep.party}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{rep.party}</span>
                    <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                      {rep.status}
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-2.5 text-xs">
                    <div>
                      <span className="block text-[10px] text-slate-500">Lots</span>
                      <span className="font-medium text-slate-200">{rep.orders}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Twist Spec</span>
                      <span className="font-mono text-sky-300">{rep.twist}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">Output Wt</span>
                      <span className="font-mono font-semibold text-white">{rep.dispatched}</span>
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
