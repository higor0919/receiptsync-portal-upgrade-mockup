/**
 * PortalLayout — ReciptSync "Refined Continuity" design
 * Dark navy sidebar (#1a1d2e) + light content area (#f8f9fb)
 * Violet accent (#7c3aed) for active states and badges
 */
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Receipt,
  BarChart2,
  Wallet,
  Settings,
  LogOut,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { id: "receipts", label: "My Receipts", icon: Receipt, href: "/receipts" },
  { id: "insights", label: "Insights", icon: BarChart2, href: "/insights" },
  { id: "budget", label: "Budget", icon: Wallet, href: "/budget" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
];

interface PortalLayoutProps {
  children: React.ReactNode;
  activePage: string;
}

export default function PortalLayout({ children, activePage }: PortalLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#f8f9fb" }}>
      {/* Sidebar */}
      <aside
        className="flex flex-col w-[96px] flex-shrink-0 h-full"
        style={{ background: "#1a1d2e" }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center pt-5 pb-4 px-2">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg mb-1"
            style={{ background: "rgba(124,58,237,0.25)" }}>
            <Receipt className="w-5 h-5" style={{ color: "#a78bfa" }} />
          </div>
          <span className="text-[10px] font-semibold tracking-wide" style={{ color: "#a78bfa" }}>
            ReceiptSync
          </span>
          <span className="text-[9px] mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>
            Personal Portal
          </span>
        </div>

        {/* User avatar */}
        <div className="flex flex-col items-center px-2 pb-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold"
            style={{ background: "rgba(124,58,237,0.4)", color: "#c4b5fd" }}>
            H
          </div>
          <span className="text-[10px] mt-1 font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>
            higor
          </span>
          <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.3)" }}>
            Corporate Plan
          </span>
        </div>

        <div className="h-px mx-3 mb-3" style={{ background: "rgba(255,255,255,0.07)" }} />

        {/* Nav */}
        <nav className="flex-1 flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <Link key={item.id} href={item.href}>
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 px-1 rounded-lg transition-all duration-150 relative",
                    isActive
                      ? "text-white"
                      : "text-white/40 hover:text-white/70"
                  )}
                  style={isActive ? { background: "rgba(124,58,237,0.25)" } : {}}
                >
                  {isActive && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                      style={{ background: "#7c3aed" }}
                    />
                  )}
                  <Icon className="w-4 h-4" />
                  <span className="text-[9px] font-medium text-center leading-tight">
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="flex flex-col items-center gap-1 px-2 pb-4">
          <div className="h-px w-full mb-2" style={{ background: "rgba(255,255,255,0.07)" }} />
          <div className="flex flex-col items-center gap-1 text-[9px] font-medium"
            style={{ color: "rgba(255,255,255,0.3)" }}>
            <Sparkles className="w-3.5 h-3.5 mb-0.5" style={{ color: "#7c3aed" }} />
            Upgraded for
          </div>
          <div className="text-[10px] font-semibold" style={{ color: "#a78bfa" }}>
            ReceiptSync
          </div>
          <button
            className="flex flex-col items-center gap-0.5 mt-2 opacity-40 hover:opacity-70 transition-opacity"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="text-[9px]">Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
