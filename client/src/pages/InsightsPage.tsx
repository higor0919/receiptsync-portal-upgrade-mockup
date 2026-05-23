/**
 * InsightsPage — Enhanced with:
 * - NEW: Custom report builder (Tier 2 #10)
 * - NEW: Scheduled/recurring reports (Tier 2 #7)
 * - NEW: Tax filing presets (Tier 2 #9)
 * - NEW: Accounting software handoff (Tier 2 #8)
 * - NEW: Quarterly estimated tax helper (Tier 2 #9)
 * Design: Refined Continuity
 */
import { useState } from "react";
import {
  BarChart2, Download, Calendar, RefreshCw, FileText,
  Zap, ChevronRight, Clock, CheckCircle2, Settings2
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const monthlyData = [
  { month: "Dec", amount: 42000 },
  { month: "Jan", amount: 58000 },
  { month: "Feb", amount: 71000 },
  { month: "Mar", amount: 95000 },
  { month: "Apr", amount: 88000 },
  { month: "May", amount: 34000 },
];

const categoryData = [
  { name: "Shopping", value: 38000, color: "#ea580c" },
  { name: "Groceries", value: 24000, color: "#16a34a" },
  { name: "Transport", value: 18000, color: "#3b82f6" },
  { name: "Convenience", value: 12000, color: "#8b5cf6" },
  { name: "Dining", value: 9000, color: "#f59e0b" },
  { name: "Other", value: 6000, color: "#6b7280" },
];

const quarterlyData = [
  { quarter: "Q1 (Apr–Jun)", deductions: 42000, tax: 4200 },
  { quarter: "Q2 (Jul–Sep)", deductions: 58000, tax: 5800 },
  { quarter: "Q3 (Oct–Dec)", deductions: 71000, tax: 7100 },
  { quarter: "Q4 (Jan–Mar)", deductions: 95000, tax: 9500 },
];

const exportPresets = [
  { id: "csv", label: "CSV Export", icon: "📊", desc: "Raw data for spreadsheets" },
  { id: "excel", label: "Excel (XLSX)", icon: "📗", desc: "Styled with category breakdown" },
  { id: "pdf-expense", label: "PDF Expense Report", icon: "📄", desc: "Summary + itemized table" },
  { id: "pdf-tax", label: "PDF Tax Report", icon: "🧾", desc: "JP/US/Generic compliance" },
  { id: "turbotax", label: "TurboTax CSV", icon: "🇺🇸", desc: "TurboTax-importable format", isNew: true },
  { id: "schedule-c", label: "Schedule C Summary", icon: "📋", desc: "Single-page IRS aggregate", isNew: true },
  { id: "zip", label: "ZIP + Images", icon: "🗜️", desc: "PDF report + receipt images", isNew: true },
  { id: "qbo", label: "QuickBooks Online", icon: "🔗", desc: "Direct API handoff", isNew: true },
];

const scheduledReports = [
  { id: 1, name: "Monthly Tax Summary", freq: "1st of month", format: "PDF Tax Report", active: true },
  { id: 2, name: "Weekly Spend Digest", freq: "Every Monday", format: "Email Summary", active: true },
];

export default function InsightsPage() {
  const [activeMonth, setActiveMonth] = useState("May");
  const [showScheduler, setShowScheduler] = useState(false);
  const [showCustomBuilder, setShowCustomBuilder] = useState(false);

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#f8f9fb" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a1d2e" }}>Expense Analysis</h1>
          <p className="text-sm mt-0.5" style={{ color: "#9ca3af" }}>Your personal spending breakdown and trends</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Month nav */}
          <div className="flex items-center gap-1 px-3 py-2 rounded-lg border bg-white" style={{ borderColor: "#e5e7eb" }}>
            <button className="text-gray-400 hover:text-gray-600 px-1">‹</button>
            <span className="text-sm font-medium px-2" style={{ color: "#374151" }}>{activeMonth} 2026</span>
            <button className="text-gray-400 hover:text-gray-600 px-1">›</button>
          </div>
          {/* Scheduled reports — NEW */}
          <button
            onClick={() => setShowScheduler(!showScheduler)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors",
              showScheduler ? "bg-violet-50 border-violet-200" : "bg-white hover:bg-gray-50"
            )}
            style={{ borderColor: showScheduler ? "rgba(124,58,237,0.3)" : "#e5e7eb", color: showScheduler ? "#7c3aed" : "#374151" }}
          >
            <Clock className="w-3.5 h-3.5" />
            Scheduled Reports
            <span className="new-tag">NEW</span>
          </button>
        </div>
      </div>

      {/* Scheduled reports panel — NEW */}
      {showScheduler && (
        <div className="mx-6 mb-4">
          <div className="feature-callout">
            <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#7c3aed" }} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Scheduled Reports</span>
                <span className="new-tag">NEW</span>
              </div>
              <div className="flex flex-col gap-2 mb-3">
                {scheduledReports.map((r) => (
                  <div key={r.id} className="flex items-center justify-between p-2.5 rounded-lg"
                    style={{ background: "rgba(124,58,237,0.06)" }}>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
                      <span className="text-sm font-medium" style={{ color: "#374151" }}>{r.name}</span>
                      <span className="text-xs" style={{ color: "#9ca3af" }}>· {r.freq} · {r.format}</span>
                    </div>
                    <button className="text-xs" style={{ color: "#7c3aed" }}
                      onClick={() => toast.info("Edit schedule")}>Edit</button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.success("New scheduled report created!")}
                className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg"
                style={{ background: "#7c3aed", color: "white" }}
              >
                + Add Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI row */}
      <div className="px-6 mb-4">
        <div className="bg-white rounded-xl border p-5 text-center" style={{ borderColor: "#e5e7eb" }}>
          <div className="text-3xl font-bold font-mono mb-1" style={{ color: "#7c3aed" }}>¥388,000</div>
          <div className="text-sm" style={{ color: "#6b7280" }}>Total spent this month</div>
          <div className="flex items-center justify-center gap-6 mt-3">
            {[
              { label: "Receipts", value: "137" },
              { label: "Categories", value: "12" },
              { label: "vs last month", value: "+38%", color: "#ef4444" },
            ].map((k) => (
              <div key={k.label} className="text-center">
                <div className="font-semibold text-base font-mono" style={{ color: k.color ?? "#1a1d2e" }}>{k.value}</div>
                <div className="text-xs" style={{ color: "#9ca3af" }}>{k.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-2 gap-4 px-6 mb-4">
        {/* 6-month trend */}
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
          <h3 className="font-semibold text-sm mb-4" style={{ color: "#1a1d2e" }}>6-Month Trend</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `¥${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: "#1a1d2e", border: "none", borderRadius: 8, color: "white", fontSize: 12 }}
                formatter={(v: number) => [`¥${v.toLocaleString()}`, "Spent"]}
              />
              <Area type="monotone" dataKey="amount" stroke="#7c3aed" strokeWidth={2}
                fill="url(#trendGrad)" dot={{ fill: "#7c3aed", r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Spending by category pie */}
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
          <h3 className="font-semibold text-sm mb-4" style={{ color: "#1a1d2e" }}>Spending by Category</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                  dataKey="value" paddingAngle={2}>
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `¥${v.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1.5 flex-1">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                    <span style={{ color: "#374151" }}>{c.name}</span>
                  </div>
                  <span className="font-mono font-medium" style={{ color: "#1a1d2e" }}>
                    ¥{c.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quarterly tax helper — NEW */}
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Quarterly Tax Helper</h3>
            <span className="new-tag">NEW</span>
          </div>
          <p className="text-xs mb-3" style={{ color: "#6b7280" }}>
            Estimated deductions per quarter to help size your 1040-ES payments (US) or quarterly filings (JP).
          </p>
          <ResponsiveContainer width="100%" height={130}>
            <BarChart data={quarterlyData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="quarter" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                tickFormatter={(v) => v.split(" ")[0]} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `¥${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: "#1a1d2e", border: "none", borderRadius: 8, color: "white", fontSize: 11 }}
                formatter={(v: number) => `¥${v.toLocaleString()}`}
              />
              <Bar dataKey="deductions" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Deductions" />
              <Bar dataKey="tax" fill="#a78bfa" radius={[4, 4, 0, 0]} name="Est. Tax" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Export presets — NEW */}
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Export & Handoff</h3>
            <span className="new-tag">NEW formats</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {exportPresets.map((p) => (
              <button
                key={p.id}
                onClick={() => toast.success(`Exporting as ${p.label}…`)}
                className={cn(
                  "flex items-start gap-2 p-2.5 rounded-lg border text-left transition-all hover:border-violet-300 hover:bg-violet-50/30",
                  p.isNew ? "border-violet-200" : ""
                )}
                style={{ borderColor: p.isNew ? "rgba(124,58,237,0.25)" : "#e5e7eb" }}
              >
                <span className="text-base flex-shrink-0">{p.icon}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold truncate" style={{ color: "#1a1d2e" }}>{p.label}</span>
                    {p.isNew && <span className="new-tag flex-shrink-0">NEW</span>}
                  </div>
                  <span className="text-[10px]" style={{ color: "#9ca3af" }}>{p.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Custom report builder — NEW */}
      <div className="mx-6 mb-6 bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Settings2 className="w-4 h-4" style={{ color: "#7c3aed" }} />
            <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Custom Report Builder</h3>
            <span className="new-tag">NEW</span>
          </div>
          <button
            onClick={() => setShowCustomBuilder(!showCustomBuilder)}
            className="text-xs font-medium" style={{ color: "#7c3aed" }}
          >
            {showCustomBuilder ? "Collapse" : "Expand"}
          </button>
        </div>
        {showCustomBuilder ? (
          <div>
            <p className="text-xs mb-3" style={{ color: "#6b7280" }}>
              Pick columns, apply filters, and save as a reusable template. Powered by your existing export engine.
            </p>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {["Merchant", "Date", "Amount", "Category", "Tax Amount", "Receipt Image", "Notes", "Payment Method"].map((col) => (
                <label key={col} className="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" defaultChecked={["Merchant", "Date", "Amount", "Category"].includes(col)} className="rounded" />
                  <span style={{ color: "#374151" }}>{col}</span>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toast.success("Report template saved!")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ background: "#7c3aed", color: "white" }}
              >
                Save Template
              </button>
              <button
                onClick={() => toast.success("Generating custom report…")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border"
                style={{ borderColor: "#e5e7eb", color: "#374151" }}
              >
                <Download className="w-3 h-3" />
                Export Now
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs" style={{ color: "#9ca3af" }}>
            Pick columns, apply filters, and save as a reusable report template.
          </p>
        )}
      </div>
    </div>
  );
}
