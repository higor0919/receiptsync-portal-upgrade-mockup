/**
 * ReceiptsPage — Enhanced with:
 * - NEW: Bulk multi-select with sticky action bar (Tier 1 #1)
 * - NEW: Upload from portal drag-and-drop (Tier 1 #3)
 * - NEW: Email forwarding inbox address (Tier 1 #4)
 * - NEW: Advanced search: amount range, date range, has-image filter (Tier 1 #5)
 * - NEW: Saved views (Tier 1 #5)
 * Design: Refined Continuity
 */
import { useState, useRef } from "react";
import {
  Search, Filter, Upload, Mail, Download, Trash2, Tag,
  CheckSquare, Square, ChevronDown, X, SlidersHorizontal,
  Image, FileText, Eye, Copy
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const receipts = [
  { id: 1, merchant: "コカラファイン", category: "Shopping", amount: 1848, date: "4/7/2026", hasImage: true, color: "#ea580c", initial: "コ" },
  { id: 2, merchant: "NEW HOUSE REFORM", category: "Other", amount: 380000, date: "3/25/2026", hasImage: false, color: "#6b7280", initial: "N" },
  { id: 3, merchant: "FamilyMart", category: "Groceries", amount: 1272, date: "3/20/2026", hasImage: true, color: "#16a34a", initial: "F" },
  { id: 4, merchant: "COSMO", category: "Transport", amount: 7910, date: "3/1/2026", hasImage: false, color: "#3b82f6", initial: "C" },
  { id: 5, merchant: "コカラファイン", category: "Health", amount: 878, date: "1/7/2026", hasImage: true, color: "#ef4444", initial: "コ" },
  { id: 6, merchant: "板戸証建", category: "Other", amount: 1350206, date: "2/9/2026", hasImage: false, color: "#6b7280", initial: "板" },
  { id: 7, merchant: "maruitsu", category: "Groceries", amount: 2250, date: "2/1/2026", hasImage: true, color: "#16a34a", initial: "M" },
  { id: 8, merchant: "COSMO", category: "Shopping", amount: 1350, date: "3/2/2026", hasImage: false, color: "#ea580c", initial: "C" },
  { id: 9, merchant: "COSMO", category: "Convenience", amount: 1000, date: "3/2/2026", hasImage: true, color: "#8b5cf6", initial: "C" },
  { id: 10, merchant: "LAWSON", category: "Convenience", amount: 645, date: "1/30/2026", hasImage: true, color: "#8b5cf6", initial: "L" },
  { id: 11, merchant: "LAWSON", category: "Convenience", amount: 645, date: "1/30/2026", hasImage: true, color: "#8b5cf6", initial: "L" },
  { id: 12, merchant: "LAWSON", category: "Groceries", amount: 645, date: "1/30/2026", hasImage: false, color: "#16a34a", initial: "L" },
];

const savedViews = [
  { id: "q1", label: "Q1 Deductibles", count: 34 },
  { id: "pending", label: "Pending > 7 days", count: 8 },
  { id: "no-image", label: "Missing Images", count: 12 },
];

const categoryMap: Record<string, string> = {
  Shopping: "badge-shopping",
  Groceries: "badge-groceries",
  Transport: "badge-transport",
  Health: "badge-health",
  Convenience: "badge-convenience",
  Dining: "badge-dining",
  Other: "badge-other",
};

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", categoryMap[category] ?? "badge-other")}>
      {category}
    </span>
  );
}

export default function ReceiptsPage() {
  const [selected, setSelected] = useState<number[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [activeView, setActiveView] = useState<string | null>(null);
  const [showInbox, setShowInbox] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const allSelected = selected.length === receipts.length;

  const toggleAll = () => {
    setSelected(allSelected ? [] : receipts.map((r) => r.id));
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    toast.success("Receipt uploaded! OCR processing started… (NEW FEATURE)");
  };

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: "#f8f9fb" }}>
      {/* Header */}
      <div className="flex items-start justify-between px-6 pt-5 pb-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a1d2e" }}>My Receipts</h1>
          <p className="text-sm mt-0.5" style={{ color: "#9ca3af" }}>137 receipts found</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Email inbox — NEW */}
          <button
            onClick={() => setShowInbox(!showInbox)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors hover:bg-white"
            style={{ borderColor: "#e5e7eb", background: "white", color: "#374151" }}
          >
            <Mail className="w-3.5 h-3.5" style={{ color: "#7c3aed" }} />
            Email Inbox
            <span className="new-tag">NEW</span>
          </button>
          {/* Upload — NEW */}
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#7c3aed", color: "white" }}
          >
            <Upload className="w-3.5 h-3.5" />
            Upload
            <span className="new-tag" style={{ background: "rgba(255,255,255,0.2)", color: "white" }}>NEW</span>
          </button>
          <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden"
            onChange={() => toast.success("Receipt uploaded! OCR processing started…")} />
          {/* Export */}
          <button
            onClick={() => toast.info("Export dialog opens here")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors hover:bg-white"
            style={{ borderColor: "#e5e7eb", background: "white", color: "#374151" }}
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </div>

      {/* Email inbox callout — NEW */}
      {showInbox && (
        <div className="mx-6 mb-3">
          <div className="feature-callout">
            <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#7c3aed" }} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Your Personal Receipt Inbox</span>
                <span className="new-tag">NEW</span>
              </div>
              <p className="text-sm mb-2" style={{ color: "#5b21b6" }}>
                Forward any receipt email to your unique address and we'll parse it automatically — just like Expensify and Dext.
              </p>
              <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background: "rgba(124,58,237,0.1)" }}>
                <code className="text-sm font-mono font-semibold" style={{ color: "#5b21b6" }}>
                  higor@receipts.receiptsync.net
                </code>
                <button
                  onClick={() => { navigator.clipboard.writeText("higor@receipts.receiptsync.net"); toast.success("Copied!"); }}
                  className="ml-auto flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors hover:bg-violet-100"
                  style={{ color: "#7c3aed" }}
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
              </div>
            </div>
            <button onClick={() => setShowInbox(false)} style={{ color: "#9ca3af" }}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Search + filters */}
      <div className="px-6 mb-3">
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border bg-white"
            style={{ borderColor: "#e5e7eb" }}>
            <Search className="w-4 h-4 flex-shrink-0" style={{ color: "#9ca3af" }} />
            <input
              type="text"
              placeholder="Search by merchant name, amount, or category…"
              className="flex-1 text-sm outline-none bg-transparent"
              style={{ color: "#374151" }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            {searchText && (
              <button onClick={() => setSearchText("")}>
                <X className="w-3.5 h-3.5" style={{ color: "#9ca3af" }} />
              </button>
            )}
          </div>
          {/* Advanced filters toggle — NEW */}
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors",
              showAdvanced ? "bg-violet-50 border-violet-200" : "bg-white hover:bg-gray-50"
            )}
            style={{ borderColor: showAdvanced ? "rgba(124,58,237,0.3)" : "#e5e7eb", color: showAdvanced ? "#7c3aed" : "#374151" }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
            {showAdvanced && <span className="new-tag">NEW</span>}
          </button>
          {/* Category filter */}
          <select className="px-3 py-2 rounded-lg text-sm border bg-white outline-none"
            style={{ borderColor: "#e5e7eb", color: "#374151" }}>
            <option value="">All Categories</option>
            <option>Shopping</option>
            <option>Groceries</option>
            <option>Transport</option>
            <option>Health</option>
            <option>Convenience</option>
            <option>Dining</option>
            <option>Other</option>
          </select>
        </div>

        {/* Advanced filters panel — NEW */}
        {showAdvanced && (
          <div className="mt-2 p-4 rounded-xl border bg-white" style={{ borderColor: "rgba(124,58,237,0.2)" }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold" style={{ color: "#374151" }}>Advanced Filters</span>
              <span className="new-tag">NEW</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: "#6b7280" }}>Date From</label>
                <input type="date" className="w-full px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: "#e5e7eb" }} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: "#6b7280" }}>Date To</label>
                <input type="date" className="w-full px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: "#e5e7eb" }} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: "#6b7280" }}>Min Amount (¥)</label>
                <input type="number" placeholder="0" className="w-full px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: "#e5e7eb" }} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: "#6b7280" }}>Max Amount (¥)</label>
                <input type="number" placeholder="∞" className="w-full px-2 py-1.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: "#e5e7eb" }} />
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" />
                <Image className="w-3.5 h-3.5" style={{ color: "#7c3aed" }} />
                <span style={{ color: "#374151" }}>Has image only</span>
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span style={{ color: "#374151" }}>Missing tax info</span>
              </label>
              <button
                onClick={() => toast.success("View saved!")}
                className="ml-auto flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg"
                style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}
              >
                Save as View
              </button>
            </div>
          </div>
        )}

        {/* Saved views — NEW */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>Saved Views:</span>
          {savedViews.map((v) => (
            <button
              key={v.id}
              onClick={() => setActiveView(activeView === v.id ? null : v.id)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
                activeView === v.id
                  ? "text-violet-700"
                  : "text-gray-500 hover:text-gray-700"
              )}
              style={{
                background: activeView === v.id ? "rgba(124,58,237,0.1)" : "#f3f4f6",
                border: activeView === v.id ? "1px solid rgba(124,58,237,0.2)" : "1px solid transparent",
              }}
            >
              {v.label}
              <span className="font-mono" style={{ color: activeView === v.id ? "#7c3aed" : "#9ca3af" }}>
                {v.count}
              </span>
            </button>
          ))}
          <span className="new-tag ml-1">NEW</span>
        </div>
      </div>

      {/* Upload drop zone — NEW */}
      <div
        className={cn(
          "mx-6 mb-3 rounded-xl border-2 border-dashed flex items-center justify-center gap-3 py-3 transition-all cursor-pointer",
          isDragging ? "border-violet-400 bg-violet-50" : "border-gray-200 hover:border-violet-300 hover:bg-violet-50/30"
        )}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
      >
        <Upload className="w-4 h-4" style={{ color: isDragging ? "#7c3aed" : "#9ca3af" }} />
        <span className="text-sm" style={{ color: isDragging ? "#7c3aed" : "#9ca3af" }}>
          Drop a receipt PDF or image here to upload
        </span>
        <span className="new-tag">NEW</span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto mx-6 mb-6 bg-white rounded-xl border" style={{ borderColor: "#e5e7eb" }}>
        {/* Table header */}
        <div className="flex items-center px-4 py-2.5 border-b text-xs font-semibold sticky top-0 bg-white z-10"
          style={{ borderColor: "#f3f4f6", color: "#6b7280" }}>
          <div className="w-8 flex-shrink-0">
            <button onClick={toggleAll}>
              {allSelected
                ? <CheckSquare className="w-4 h-4" style={{ color: "#7c3aed" }} />
                : <Square className="w-4 h-4" style={{ color: "#d1d5db" }} />
              }
            </button>
          </div>
          <div className="flex-1">MERCHANT</div>
          <div className="w-32">CATEGORY</div>
          <div className="w-28 text-right">AMOUNT</div>
          <div className="w-24 text-right">DATE</div>
          <div className="w-16 text-center">IMAGE</div>
        </div>

        {receipts.map((r, idx) => {
          const isSelected = selected.includes(r.id);
          return (
            <div
              key={r.id}
              className={cn(
                "flex items-center px-4 py-3 gap-0 transition-colors cursor-pointer",
                isSelected ? "bg-violet-50" : "hover:bg-gray-50",
                idx < receipts.length - 1 ? "border-b" : ""
              )}
              style={{ borderColor: "#f3f4f6" }}
              onClick={() => toast.info(`Receipt detail: ${r.merchant}`)}
            >
              <div className="w-8 flex-shrink-0" onClick={(e) => { e.stopPropagation(); toggleOne(r.id); }}>
                {isSelected
                  ? <CheckSquare className="w-4 h-4" style={{ color: "#7c3aed" }} />
                  : <Square className="w-4 h-4" style={{ color: "#d1d5db" }} />
                }
              </div>
              <div className="flex-1 flex items-center gap-2.5">
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                  style={{ background: `${r.color}20`, color: r.color }}
                >
                  {r.initial}
                </div>
                <span className="text-sm font-medium" style={{ color: "#1a1d2e" }}>{r.merchant}</span>
              </div>
              <div className="w-32">
                <CategoryBadge category={r.category} />
              </div>
              <div className="w-28 text-right font-mono text-sm font-semibold" style={{ color: "#1a1d2e" }}>
                ¥{r.amount.toLocaleString()}
              </div>
              <div className="w-24 text-right text-xs" style={{ color: "#9ca3af" }}>{r.date}</div>
              <div className="w-16 flex justify-center">
                {r.hasImage
                  ? <Image className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
                  : <span className="text-xs" style={{ color: "#d1d5db" }}>—</span>
                }
              </div>
            </div>
          );
        })}
      </div>

      {/* Bulk action bar — NEW */}
      {selected.length > 0 && (
        <div className="bulk-action-bar">
          <span className="text-sm font-medium text-white/70">
            <span className="font-bold text-white">{selected.length}</span> selected
          </span>
          <div className="w-px h-4 bg-white/20" />
          <button
            onClick={() => { toast.success(`Categorized ${selected.length} receipts`); setSelected([]); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
            style={{ color: "white" }}
          >
            <Tag className="w-3.5 h-3.5" />
            Categorize
          </button>
          <button
            onClick={() => { toast.success(`Exported ${selected.length} receipts`); setSelected([]); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
            style={{ color: "white" }}
          >
            <Download className="w-3.5 h-3.5" />
            Export Selection
          </button>
          <button
            onClick={() => { toast.error(`Deleted ${selected.length} receipts`); setSelected([]); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-red-500/20"
            style={{ color: "#fca5a5" }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete
          </button>
          <button
            onClick={() => setSelected([])}
            className="ml-2 flex items-center justify-center w-6 h-6 rounded-full hover:bg-white/10"
            style={{ color: "white/50" }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <span className="new-tag ml-1" style={{ background: "rgba(124,58,237,0.4)", color: "#c4b5fd" }}>NEW</span>
        </div>
      )}
    </div>
  );
}
