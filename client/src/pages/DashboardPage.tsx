/**
 * DashboardPage — Enhanced with:
 * - NEW: Smart suggestions card (Tier 3 #recurring detection)
 * - NEW: Budget alerts at 80%/100% (Tier 3 #16)
 * - NEW: Weekly digest preview (Tier 3 #15)
 * - NEW: Upload drop zone shortcut (Tier 1 #3)
 * Design: Refined Continuity
 */
import { useState } from "react";
import {
  TrendingUp, TrendingDown, Receipt, Tag, Upload,
  Bell, Zap, ArrowRight, ChevronRight, AlertTriangle,
  Sparkles, Mail, BarChart2
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const trendData = [
  { month: "Dec", amount: 42000 },
  { month: "Jan", amount: 58000 },
  { month: "Feb", amount: 71000 },
  { month: "Mar", amount: 95000 },
  { month: "Apr", amount: 88000 },
  { month: "May", amount: 34000 },
];

const recentReceipts = [
  { id: 1, merchant: "ファミリーマート", category: "Groceries", amount: "¥1,272", date: "5/20/2026", color: "#16a34a", initial: "F" },
  { id: 2, merchant: "コカラファイン", category: "Shopping", amount: "¥1,848", date: "4/7/2026", color: "#ea580c", initial: "コ" },
  { id: 3, merchant: "COSMO", category: "Convenience", amount: "¥1,350", date: "3/2/2026", color: "#8b5cf6", initial: "C" },
  { id: 4, merchant: "Maruitsu", category: "Groceries", amount: "¥3,210", date: "3/1/2026", color: "#16a34a", initial: "M" },
  { id: 5, merchant: "LAWSON", category: "Convenience", amount: "¥645", date: "1/30/2026", color: "#8b5cf6", initial: "L" },
];

const budgetAlerts = [
  { category: "Dining", spent: 42000, limit: 50000, pct: 84 },
  { category: "Shopping", spent: 31200, limit: 30000, pct: 104 },
];

const suggestions = [
  { icon: "🔁", text: "We noticed ¥31,200/mo in recurring subscriptions across 4 merchants.", action: "View subscriptions" },
  { icon: "📉", text: "Your Dining spend is up 38% vs last month. You may hit your budget by May 28.", action: "Adjust budget" },
];

function CategoryBadge({ category }: { category: string }) {
  const map: Record<string, string> = {
    Shopping: "badge-shopping",
    Groceries: "badge-groceries",
    Transport: "badge-transport",
    Health: "badge-health",
    Convenience: "badge-convenience",
    Dining: "badge-dining",
    Other: "badge-other",
  };
  return (
    <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", map[category] ?? "badge-other")}>
      {category}
    </span>
  );
}

export default function DashboardPage() {
  const [dismissed, setDismissed] = useState<number[]>([]);

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#f8f9fb" }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a1d2e", fontFamily: "'DM Sans', sans-serif" }}>
            Good morning, higor 👋
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "#9ca3af" }}>
            Track your receipt activity at a glance
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* NEW: Upload shortcut */}
          <button
            onClick={() => toast.success("Upload dialog would open here (NEW FEATURE)")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ background: "#7c3aed", color: "white" }}
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Receipt
            <span className="new-tag ml-1">NEW</span>
          </button>
          <button
            onClick={() => toast.info("Notification center — coming soon")}
            className="relative flex items-center justify-center w-9 h-9 rounded-lg border transition-colors hover:bg-white"
            style={{ borderColor: "#e5e7eb", background: "white" }}
          >
            <Bell className="w-4 h-4" style={{ color: "#6b7280" }} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#ef4444" }} />
          </button>
        </div>
      </div>

      {/* User banner */}
      <div className="mx-6 mb-4 rounded-xl px-5 py-3 flex items-center justify-between"
        style={{ background: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm"
            style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>
            H
          </div>
          <div>
            <div className="font-semibold text-sm text-white">higor</div>
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
              ReceiptSync · Owner · Corporate Plan
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-white font-mono">137</div>
            <div className="text-[10px]" style={{ color: "rgba(255,255,255,0.6)" }}>receipts</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white font-mono">¥0</div>
            <div className="text-[10px]" style={{ color: "rgba(255,255,255,0.6)" }}>this month</div>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-4 px-6 mb-4">
        {[
          { label: "Total Receipts", value: "137", sub: "All time", icon: Receipt, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
          { label: "This Month", value: "¥0", sub: "from last ¥0", icon: TrendingUp, color: "#10b981", bg: "rgba(16,185,129,0.1)", badge: "-100%", badgeColor: "#ef4444" },
          { label: "Categories", value: "12", sub: "Active this month", icon: Tag, color: "#7c3aed", bg: "rgba(124,58,237,0.1)" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white rounded-xl p-4 border flex items-start gap-3"
              style={{ borderColor: "#e5e7eb" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: kpi.bg }}>
                <Icon className="w-4 h-4" style={{ color: kpi.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold font-mono" style={{ color: kpi.color }}>
                    {kpi.value}
                  </span>
                  {kpi.badge && (
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{ background: "rgba(239,68,68,0.1)", color: kpi.badgeColor }}>
                      {kpi.badge}
                    </span>
                  )}
                </div>
                <div className="text-xs font-medium mt-0.5" style={{ color: "#374151" }}>{kpi.label}</div>
                <div className="text-xs" style={{ color: "#9ca3af" }}>{kpi.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Smart suggestions — NEW */}
      {suggestions.filter((_, i) => !dismissed.includes(i)).length > 0 && (
        <div className="px-6 mb-4">
          <div className="feature-callout">
            <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#7c3aed" }} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Smart Suggestions</span>
                <span className="new-tag">NEW</span>
              </div>
              <div className="flex flex-col gap-2">
                {suggestions.map((s, i) => (
                  !dismissed.includes(i) && (
                    <div key={i} className="flex items-center justify-between gap-3">
                      <span className="text-sm" style={{ color: "#5b21b6" }}>
                        {s.icon} {s.text}
                      </span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => toast.info(`${s.action} — feature coming soon`)}
                          className="text-xs font-semibold underline underline-offset-2"
                          style={{ color: "#7c3aed" }}
                        >
                          {s.action}
                        </button>
                        <button
                          onClick={() => setDismissed((p) => [...p, i])}
                          className="text-xs opacity-50 hover:opacity-80"
                          style={{ color: "#5b21b6" }}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-4 px-6 pb-6">
        {/* Spending trend chart */}
        <div className="col-span-2 bg-white rounded-xl border p-5" style={{ borderColor: "#e5e7eb" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Spending Trend</h3>
              <p className="text-xs" style={{ color: "#9ca3af" }}>Last 6 months</p>
            </div>
            <span className="text-xs" style={{ color: "#9ca3af" }}>Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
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
                fill="url(#colorAmt)" dot={{ fill: "#7c3aed", r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Budget alerts — NEW */}
          <div className="bg-white rounded-xl border p-4" style={{ borderColor: "#e5e7eb" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Budget Alerts</h3>
                <span className="new-tag">NEW</span>
              </div>
              <button
                onClick={() => toast.info("View all budgets")}
                className="text-xs" style={{ color: "#7c3aed" }}
              >
                View all
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {budgetAlerts.map((b) => (
                <div key={b.category}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-1.5">
                      {b.pct >= 100 && <AlertTriangle className="w-3 h-3" style={{ color: "#ef4444" }} />}
                      <span className="font-medium" style={{ color: "#374151" }}>{b.category}</span>
                    </div>
                    <span className="font-mono font-semibold"
                      style={{ color: b.pct >= 100 ? "#ef4444" : b.pct >= 80 ? "#f59e0b" : "#10b981" }}>
                      {b.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#f3f4f6" }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(b.pct, 100)}%`,
                        background: b.pct >= 100 ? "#ef4444" : b.pct >= 80 ? "#f59e0b" : "#7c3aed",
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] mt-0.5" style={{ color: "#9ca3af" }}>
                    <span>¥{b.spent.toLocaleString()}</span>
                    <span>¥{b.limit.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly digest — NEW */}
          <div className="bg-white rounded-xl border p-4" style={{ borderColor: "#e5e7eb" }}>
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4" style={{ color: "#7c3aed" }} />
              <span className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Weekly Digest</span>
              <span className="new-tag">NEW</span>
            </div>
            <p className="text-xs mb-3" style={{ color: "#6b7280" }}>
              Get a weekly summary of your spending sent to your email every Monday.
            </p>
            <button
              onClick={() => toast.success("Weekly digest enabled!")}
              className="w-full py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-90"
              style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}
            >
              Enable Weekly Digest
            </button>
          </div>
        </div>

        {/* Recent receipts */}
        <div className="col-span-3 bg-white rounded-xl border" style={{ borderColor: "#e5e7eb" }}>
          <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "#f3f4f6" }}>
            <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Recent Receipts</h3>
            <a href="/receipts" className="text-xs font-medium" style={{ color: "#7c3aed" }}>
              View All →
            </a>
          </div>
          <div>
            {recentReceipts.map((r, idx) => (
              <div
                key={r.id}
                className={cn(
                  "flex items-center px-5 py-3 gap-3 hover:bg-gray-50 transition-colors cursor-pointer",
                  idx < recentReceipts.length - 1 ? "border-b" : ""
                )}
                style={{ borderColor: "#f3f4f6" }}
                onClick={() => toast.info(`Receipt detail: ${r.merchant}`)}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${r.color}20`, color: r.color }}
                >
                  {r.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate" style={{ color: "#1a1d2e" }}>{r.merchant}</div>
                  <div className="text-xs" style={{ color: "#9ca3af" }}>{r.date}</div>
                </div>
                <CategoryBadge category={r.category} />
                <div className="font-mono font-semibold text-sm" style={{ color: "#1a1d2e" }}>{r.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
