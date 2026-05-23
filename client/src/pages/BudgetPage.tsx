/**
 * BudgetPage — Enhanced with:
 * - NEW: Budget alerts at 80%/100% (Tier 3 #16)
 * - NEW: Rollover budgets (Tier 3 #16)
 * - NEW: Projected end-of-month spend (Tier 3 #16)
 * - NEW: Mileage / per-diem entry (Tier 3 #14)
 * - NEW: Approval rules / auto-approve thresholds (Tier 3 #13)
 * Design: Refined Continuity
 */
import { useState } from "react";
import { Plus, AlertTriangle, TrendingUp, Car, ChevronRight, Edit2, Trash2, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const budgets = [
  { id: 1, category: "Dining", spent: 42000, limit: 50000, rollover: 3200, color: "#f59e0b" },
  { id: 2, category: "Shopping", spent: 31200, limit: 30000, rollover: 0, color: "#ea580c" },
  { id: 3, category: "Transport", spent: 12400, limit: 20000, rollover: 1800, color: "#3b82f6" },
  { id: 4, category: "Groceries", spent: 18600, limit: 25000, rollover: 0, color: "#16a34a" },
  { id: 5, category: "Health", spent: 4200, limit: 15000, rollover: 5000, color: "#ef4444" },
  { id: 6, category: "Convenience", spent: 8900, limit: 10000, rollover: 0, color: "#8b5cf6" },
];

const mileageEntries = [
  { id: 1, date: "5/20/2026", purpose: "Client visit — Shinjuku", miles: 24, amount: 3936 },
  { id: 2, date: "5/15/2026", purpose: "Office supply run", miles: 8, amount: 1312 },
];

const approvalRules = [
  { id: 1, rule: "Auto-approve receipts under ¥2,500", active: true },
  { id: 2, rule: "Require image for receipts over ¥10,000", active: true },
  { id: 3, rule: "Flag Dining receipts over ¥8,000 for review", active: false },
];

export default function BudgetPage() {
  const [showMileage, setShowMileage] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [rules, setRules] = useState(approvalRules);

  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const totalCategories = budgets.length;

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#f8f9fb" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a1d2e" }}>Budgets</h1>
          <p className="text-sm mt-0.5" style={{ color: "#9ca3af" }}>Set spending limits per category</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Mileage — NEW */}
          <button
            onClick={() => setShowMileage(!showMileage)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors",
              showMileage ? "bg-violet-50 border-violet-200" : "bg-white hover:bg-gray-50"
            )}
            style={{ borderColor: showMileage ? "rgba(124,58,237,0.3)" : "#e5e7eb", color: showMileage ? "#7c3aed" : "#374151" }}
          >
            <Car className="w-3.5 h-3.5" />
            Mileage
            <span className="new-tag">NEW</span>
          </button>
          {/* Approval rules — NEW */}
          <button
            onClick={() => setShowRules(!showRules)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors",
              showRules ? "bg-violet-50 border-violet-200" : "bg-white hover:bg-gray-50"
            )}
            style={{ borderColor: showRules ? "rgba(124,58,237,0.3)" : "#e5e7eb", color: showRules ? "#7c3aed" : "#374151" }}
          >
            Approval Rules
            <span className="new-tag">NEW</span>
          </button>
          <button
            onClick={() => toast.info("Add budget dialog")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#7c3aed", color: "white" }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Budget
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-4 px-6 mb-4">
        {[
          { label: "Total Budget", value: `¥${totalBudget.toLocaleString()}`, color: "#7c3aed" },
          { label: "Total Spent", value: `¥${totalSpent.toLocaleString()}`, color: "#10b981" },
          { label: "Categories", value: `${totalCategories} active`, color: "#f59e0b" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-xl border p-4" style={{ borderColor: "#e5e7eb" }}>
            <div className="text-2xl font-bold font-mono" style={{ color: k.color }}>{k.value}</div>
            <div className="text-xs mt-1" style={{ color: "#6b7280" }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Mileage panel — NEW */}
      {showMileage && (
        <div className="mx-6 mb-4">
          <div className="feature-callout">
            <Car className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#7c3aed" }} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Mileage & Per-Diem Tracker</span>
                <span className="new-tag">NEW</span>
              </div>
              <p className="text-xs mb-3" style={{ color: "#5b21b6" }}>
                IRS rate: $0.67/mile (2025). Mileage entries flow directly into your Schedule C tax report under Line 9 (Transport).
              </p>
              <div className="flex flex-col gap-2 mb-3">
                {mileageEntries.map((m) => (
                  <div key={m.id} className="flex items-center justify-between p-2.5 rounded-lg"
                    style={{ background: "rgba(124,58,237,0.06)" }}>
                    <div>
                      <div className="text-sm font-medium" style={{ color: "#374151" }}>{m.purpose}</div>
                      <div className="text-xs" style={{ color: "#9ca3af" }}>{m.date} · {m.miles} miles</div>
                    </div>
                    <div className="font-mono font-semibold text-sm" style={{ color: "#7c3aed" }}>
                      ¥{m.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.success("Mileage entry added!")}
                className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg"
                style={{ background: "#7c3aed", color: "white" }}
              >
                <Plus className="w-3.5 h-3.5" />
                Log Mileage
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approval rules panel — NEW */}
      {showRules && (
        <div className="mx-6 mb-4">
          <div className="feature-callout">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Approval Rules</span>
                <span className="new-tag">NEW</span>
              </div>
              <p className="text-xs mb-3" style={{ color: "#5b21b6" }}>
                Auto-approve receipts under a threshold, require images above a limit, or flag specific categories for review.
              </p>
              <div className="flex flex-col gap-2 mb-3">
                {rules.map((r) => (
                  <div key={r.id} className="flex items-center justify-between p-2.5 rounded-lg"
                    style={{ background: "rgba(124,58,237,0.06)" }}>
                    <span className="text-sm" style={{ color: "#374151" }}>{r.rule}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setRules((prev) => prev.map((x) => x.id === r.id ? { ...x, active: !x.active } : x))}
                        className={cn(
                          "w-8 h-4 rounded-full transition-colors relative",
                          r.active ? "bg-violet-500" : "bg-gray-300"
                        )}
                      >
                        <div className={cn(
                          "absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all",
                          r.active ? "left-4" : "left-0.5"
                        )} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.success("New rule added!")}
                className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg"
                style={{ background: "#7c3aed", color: "white" }}
              >
                <Plus className="w-3.5 h-3.5" />
                Add Rule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Budget list */}
      <div className="mx-6 mb-6 bg-white rounded-xl border" style={{ borderColor: "#e5e7eb" }}>
        <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "#f3f4f6" }}>
          <h3 className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>Category Budgets</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "#9ca3af" }}>
              Rollover enabled
              <span className="new-tag ml-1.5">NEW</span>
            </span>
          </div>
        </div>

        {budgets.map((b, idx) => {
          const pct = Math.round((b.spent / b.limit) * 100);
          const projected = Math.round(b.spent * (31 / 23)); // simple projection
          const projectedPct = Math.round((projected / b.limit) * 100);
          const isOver = pct >= 100;
          const isWarning = pct >= 80 && pct < 100;

          return (
            <div
              key={b.id}
              className={cn("px-5 py-4", idx < budgets.length - 1 ? "border-b" : "")}
              style={{ borderColor: "#f3f4f6" }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: b.color }} />
                  <span className="font-medium text-sm" style={{ color: "#1a1d2e" }}>{b.category}</span>
                  {isOver && (
                    <span className="flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
                      <AlertTriangle className="w-3 h-3" />
                      Over budget
                    </span>
                  )}
                  {isWarning && (
                    <span className="flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b" }}>
                      <AlertTriangle className="w-3 h-3" />
                      80% reached
                    </span>
                  )}
                  {/* Rollover — NEW */}
                  {b.rollover > 0 && (
                    <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded"
                      style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>
                      <RefreshCw className="w-2.5 h-2.5" />
                      +¥{b.rollover.toLocaleString()} rollover
                      <span className="new-tag ml-0.5" style={{ fontSize: 9 }}>NEW</span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="font-mono text-sm font-semibold" style={{ color: isOver ? "#ef4444" : "#1a1d2e" }}>
                      ¥{b.spent.toLocaleString()}
                    </span>
                    <span className="text-xs" style={{ color: "#9ca3af" }}>
                      {" "}/ ¥{b.limit.toLocaleString()}
                    </span>
                  </div>
                  <button onClick={() => toast.info("Edit budget")} style={{ color: "#9ca3af" }}>
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => toast.error("Budget deleted")} style={{ color: "#9ca3af" }}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 rounded-full overflow-hidden mb-1.5" style={{ background: "#f3f4f6" }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(pct, 100)}%`,
                    background: isOver ? "#ef4444" : isWarning ? "#f59e0b" : b.color,
                  }}
                />
              </div>

              {/* Projected spend — NEW */}
              <div className="flex items-center justify-between text-[10px]" style={{ color: "#9ca3af" }}>
                <span>{pct}% used</span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-2.5 h-2.5" />
                  Projected end-of-month: ¥{projected.toLocaleString()} ({projectedPct}%)
                  <span className="new-tag" style={{ fontSize: 9 }}>NEW</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
