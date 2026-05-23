/**
 * LandingOverview — The main entry point for this mockup.
 * Shows all 17 upgrade features organized by tier with links to live mockup pages.
 * Design: Refined Continuity — dark sidebar + light content, violet accent
 */
import { Link } from "wouter";
import {
  Receipt, LayoutDashboard, BarChart2, Wallet, Settings,
  CheckSquare, Upload, Mail, Search, Download, Clock,
  Zap, FileText, Settings2, MessageSquare, RefreshCw,
  Shield, Car, Bell, TrendingUp, Sparkles, ArrowRight,
  ChevronRight, Star, AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    id: 1,
    label: "Tier 1",
    title: "Gaps users will immediately notice",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.2)",
    badge: "Critical",
    features: [
      {
        icon: CheckSquare,
        title: "Bulk Actions on Receipt List",
        desc: "Multi-select rows → approve / categorize / delete / export selection. Sticky action bar slides up from bottom.",
        page: "/receipts",
        pageLabel: "My Receipts",
      },
      {
        icon: Download,
        title: "ZIP Export with Receipt Images",
        desc: "Tax PDF + a folder of receipt JPGs named by date/merchant. Requires moving export server-side.",
        page: "/insights",
        pageLabel: "Insights",
      },
      {
        icon: Upload,
        title: "Upload from Portal",
        desc: "Drag-and-drop PDF or image directly into the web portal. OCR runs automatically — no phone needed.",
        page: "/receipts",
        pageLabel: "My Receipts",
      },
      {
        icon: Mail,
        title: "Email-Forwarding Inbox",
        desc: "Each user gets a unique address (higor@receipts.receiptsync.net). Forward Uber/Amazon receipts and they parse automatically.",
        page: "/receipts",
        pageLabel: "My Receipts",
      },
      {
        icon: Search,
        title: "Advanced Search & Saved Views",
        desc: "Amount range, date range, has-image filter, missing tax info. Saved views like 'My Q1 Deductibles'.",
        page: "/receipts",
        pageLabel: "My Receipts",
      },
    ],
  },
  {
    id: 2,
    label: "Tier 2",
    title: "Export & report sophistication",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
    badge: "High Impact",
    features: [
      {
        icon: Zap,
        title: "Server-Side Export Engine",
        desc: "Move heavy exports off the browser. Enables ZIPs, scheduled emails, audit logs, and bulk exports of 5,000+ receipts.",
        page: "/insights",
        pageLabel: "Insights",
      },
      {
        icon: Clock,
        title: "Scheduled / Recurring Reports",
        desc: "\"Send me a category breakdown PDF every Monday.\" Massive engagement driver, cheap with existing email infra.",
        page: "/insights",
        pageLabel: "Insights",
      },
      {
        icon: Zap,
        title: "Accounting Software Handoff",
        desc: "Direct export to QuickBooks Online, Xero, FreshBooks. QBO/Xero-compatible CSV preset unblocks an entire user segment.",
        page: "/insights",
        pageLabel: "Insights",
      },
      {
        icon: FileText,
        title: "Tax Filing Presets",
        desc: "TurboTax-importable CSV, Schedule C single-page summary, quarterly 1040-ES helper, JP インボイス qualified-invoice filter.",
        page: "/insights",
        pageLabel: "Insights",
      },
      {
        icon: Settings2,
        title: "Custom Report Builder",
        desc: "Pick columns, apply filters, save as a template. xlsx-js-style already does column control — just add a small DB table.",
        page: "/insights",
        pageLabel: "Insights",
      },
    ],
  },
  {
    id: 3,
    label: "Tier 3",
    title: "Workflow & polish",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.08)",
    border: "rgba(124,58,237,0.2)",
    badge: "Retention",
    features: [
      {
        icon: MessageSquare,
        title: "Activity Feed & Comments",
        desc: "Per-receipt comment thread for org accounts. Admins can ask 'what was this for?' without leaving the app.",
        page: "/receipts",
        pageLabel: "My Receipts",
      },
      {
        icon: RefreshCw,
        title: "Reimbursement Tracking",
        desc: "Track approved → reimbursed → paid status with dates. 'Mark as Reimbursed' toggle closes a key workflow gap.",
        page: "/settings",
        pageLabel: "Settings",
      },
      {
        icon: Shield,
        title: "Approval Rules / Auto-Approve",
        desc: "Auto-approve under ¥2,500, require receipt over ¥10,000, Travel needs manager sign-off. Powerful for larger orgs.",
        page: "/budget",
        pageLabel: "Budget",
      },
      {
        icon: Car,
        title: "Mileage & Per-Diem",
        desc: "Add mileage entries with IRS rate ($0.67/mi for 2025) baked into the Schedule C tax report under Line 9.",
        page: "/budget",
        pageLabel: "Budget",
      },
      {
        icon: Bell,
        title: "Weekly Spending Digest",
        desc: "\"You spent ¥X this week, ¥Y over budget on Dining\" email every Monday. Re-engages dormant users.",
        page: "/dashboard",
        pageLabel: "Dashboard",
      },
      {
        icon: TrendingUp,
        title: "Enhanced Budget UX",
        desc: "Rollover budgets, projected end-of-month spend, budget alerts at 80% and 100%.",
        page: "/budget",
        pageLabel: "Budget",
      },
      {
        icon: Sparkles,
        title: "Onboarding Wizard",
        desc: "3-step wizard: Add receipt → Set budget → Pick tax country. With progress checkmarks instead of an empty dashboard.",
        page: "/onboarding",
        pageLabel: "Onboarding",
      },
    ],
  },
  {
    id: 4,
    label: "Tier 4",
    title: "Small polish that adds up",
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.2)",
    badge: "Delight",
    features: [
      { icon: Settings, title: "Keyboard Shortcuts", desc: "J/K navigate receipts, A approve, R reject, Cmd+K command palette.", page: "/settings", pageLabel: "Settings" },
      { icon: Settings, title: "Light/Dark Mode Toggle", desc: "Table stakes in 2026. Toggle in Settings.", page: "/settings", pageLabel: "Settings" },
      { icon: Download, title: "PWA Install", desc: "Portal lives on phone home screen. Add to home screen prompt.", page: "/settings", pageLabel: "Settings" },
      { icon: Shield, title: "2FA / Passkeys", desc: "Beyond OTP — for finance admins handling org data.", page: "/settings", pageLabel: "Settings" },
      { icon: Zap, title: "Currency Conversion in Reports", desc: "Multi-currency receipts converted using historical FX rates.", page: "/settings", pageLabel: "Settings" },
      { icon: Sparkles, title: "Recurring Subscription Detection", desc: "\"We noticed ¥31,200/mo in subscriptions\" — surprisingly delightful.", page: "/dashboard", pageLabel: "Dashboard" },
    ],
  },
];

const pageLinks = [
  { href: "/onboarding", label: "Onboarding Wizard", icon: Sparkles, color: "#7c3aed", desc: "NEW 3-step setup flow" },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, color: "#f59e0b", desc: "Smart suggestions + budget alerts" },
  { href: "/receipts", label: "My Receipts", icon: Receipt, color: "#ea580c", desc: "Bulk actions + upload + email inbox" },
  { href: "/insights", label: "Insights", icon: BarChart2, color: "#3b82f6", desc: "Scheduled reports + tax presets" },
  { href: "/budget", label: "Budget", icon: Wallet, color: "#10b981", desc: "Rollover + mileage + approval rules" },
  { href: "/settings", label: "Settings", icon: Settings, color: "#6b7280", desc: "2FA + PWA + digest + FX conversion" },
];

export default function LandingOverview() {
  return (
    <div className="min-h-screen" style={{ background: "#f8f9fb" }}>
      {/* Top nav */}
      <div className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur-sm" style={{ borderColor: "#e5e7eb" }}>
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{ background: "rgba(124,58,237,0.15)" }}>
              <Receipt className="w-4 h-4" style={{ color: "#7c3aed" }} />
            </div>
            <div>
              <span className="font-bold text-sm" style={{ color: "#1a1d2e" }}>ReceiptSync</span>
              <span className="text-xs ml-2" style={{ color: "#9ca3af" }}>Portal Upgrade Mockup</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}>
              17 features across 4 tiers
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}>
            <Star className="w-3 h-3" />
            Developer Audit → Visual Upgrade Plan
          </div>
          <h1 className="text-4xl font-bold mb-3 leading-tight" style={{ color: "#1a1d2e", fontFamily: "'DM Sans', sans-serif" }}>
            ReceiptSync Portal<br />
            <span style={{ color: "#7c3aed" }}>Upgrade Roadmap</span>
          </h1>
          <p className="text-base max-w-2xl" style={{ color: "#6b7280" }}>
            Your developer identified 17 features that competitors have and your portal currently lacks.
            This interactive mockup shows exactly how each one would look and feel — all designed to match
            your existing portal's visual language.
          </p>
        </div>

        {/* Quick navigation */}
        <div className="mb-10">
          <h2 className="text-sm font-semibold mb-3 uppercase tracking-wider" style={{ color: "#9ca3af" }}>
            Explore Upgraded Screens
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {pageLinks.map((p) => {
              const Icon = p.icon;
              return (
                <Link key={p.href} href={p.href}>
                  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 group"
                    style={{ borderColor: "#e5e7eb" }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${p.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: p.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>{p.label}</div>
                      <div className="text-xs truncate" style={{ color: "#9ca3af" }}>{p.desc}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#7c3aed" }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Dev's top 3 picks */}
        <div className="mb-10 p-5 rounded-xl border" style={{ background: "rgba(124,58,237,0.04)", borderColor: "rgba(124,58,237,0.2)" }}>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-4 h-4" style={{ color: "#7c3aed" }} />
            <h2 className="font-semibold text-sm" style={{ color: "#5b21b6" }}>Developer's Top 3 Highest-Leverage Picks</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: "1", title: "Bulk Actions + Saved Views", sprint: "1 sprint", impact: "Huge UX bump", href: "/receipts" },
              { n: "2", title: "Server-Side Export + ZIP Images + Scheduled Emails", sprint: "2–3 sprints", impact: "Biggest 'real product' jump", href: "/insights" },
              { n: "3", title: "Email-Forwarding Receipt Inbox", sprint: "1–2 sprints", impact: "Retention multiplier", href: "/receipts" },
            ].map((p) => (
              <Link key={p.n} href={p.href}>
                <div className="flex gap-3 p-3 rounded-lg cursor-pointer hover:bg-violet-50 transition-colors">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: "#7c3aed", color: "white" }}>
                    {p.n}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "#374151" }}>{p.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "#9ca3af" }}>{p.sprint} · {p.impact}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Feature tiers */}
        {tiers.map((tier) => (
          <div key={tier.id} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: tier.bg, color: tier.color, border: `1px solid ${tier.border}` }}>
                  {tier.label}
                </span>
                <h2 className="font-bold text-base" style={{ color: "#1a1d2e" }}>{tier.title}</h2>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded"
                style={{ background: tier.bg, color: tier.color }}>
                {tier.badge}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {tier.features.map((f, idx) => {
                const Icon = f.icon;
                return (
                  <Link key={idx} href={f.page}>
                    <div className="flex items-start gap-4 p-4 bg-white rounded-xl border cursor-pointer transition-all hover:shadow-sm hover:border-violet-200 group"
                      style={{ borderColor: "#e5e7eb" }}>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: tier.bg }}>
                        <Icon className="w-4 h-4" style={{ color: tier.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold text-sm" style={{ color: "#1a1d2e" }}>{f.title}</span>
                          <span className="new-tag">NEW</span>
                        </div>
                        <p className="text-xs" style={{ color: "#6b7280" }}>{f.desc}</p>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-medium" style={{ color: "#7c3aed" }}>See in {f.pageLabel}</span>
                        <ChevronRight className="w-3.5 h-3.5" style={{ color: "#7c3aed" }} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Footer note */}
        <div className="mt-8 p-4 rounded-xl text-center" style={{ background: "#f3f4f6" }}>
          <p className="text-xs" style={{ color: "#9ca3af" }}>
            This is an interactive mockup built to match your existing portal's design language (dark navy sidebar, violet accent, white content area).
            All <span className="font-semibold" style={{ color: "#7c3aed" }}>NEW</span> badges indicate features not currently in your portal.
            Click any screen to explore the interactive mockup.
          </p>
        </div>
      </div>
    </div>
  );
}
