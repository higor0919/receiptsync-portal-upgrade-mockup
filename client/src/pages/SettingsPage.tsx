/**
 * SettingsPage — Enhanced with:
 * - NEW: 2FA / passkeys (Tier 4)
 * - NEW: PWA install prompt (Tier 4)
 * - NEW: Reimbursement tracking toggle (Tier 3 #12)
 * - NEW: Currency conversion in reports (Tier 4)
 * - NEW: Keyboard shortcuts reference (Tier 4)
 * - NEW: Notification digest settings (Tier 3 #15)
 * Design: Refined Continuity
 */
import { useState } from "react";
import {
  User, Lock, Smartphone, Bell, Globe, Moon, HelpCircle,
  Mail, Trash2, ChevronRight, Shield, Keyboard, DollarSign,
  RefreshCw, Zap, Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

function SettingRow({
  icon: Icon,
  label,
  description,
  right,
  isNew,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  description?: string;
  right?: React.ReactNode;
  isNew?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors text-left border-b last:border-b-0"
      style={{ borderColor: "#f3f4f6" }}
      onClick={onClick ?? (() => toast.info(`${label} — coming soon`))}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: "#f3f4f6" }}>
        <Icon className="w-4 h-4" style={{ color: "#6b7280" }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium" style={{ color: "#1a1d2e" }}>{label}</span>
          {isNew && <span className="new-tag">NEW</span>}
        </div>
        {description && (
          <span className="text-xs" style={{ color: "#9ca3af" }}>{description}</span>
        )}
      </div>
      {right ?? <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "#d1d5db" }} />}
    </button>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="px-5 py-2 border-b" style={{ background: "#f8f9fb", borderColor: "#f3f4f6" }}>
      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#9ca3af" }}>
        {title}
      </span>
    </div>
  );
}

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [digestEnabled, setDigestEnabled] = useState(false);
  const [reimbursement, setReimbursement] = useState(false);
  const [fxConversion, setFxConversion] = useState(false);

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#f8f9fb" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: "#1a1d2e" }}>Settings</h1>
          <p className="text-sm mt-0.5" style={{ color: "#9ca3af" }}>Manage your account preferences and integrations</p>
        </div>
        <button
          onClick={() => toast.info("Edit profile")}
          className="px-3 py-2 rounded-lg text-sm font-medium border bg-white hover:bg-gray-50 transition-colors"
          style={{ borderColor: "#e5e7eb", color: "#374151" }}
        >
          Edit Profile
        </button>
      </div>

      {/* Profile card */}
      <div className="mx-6 mb-4 bg-white rounded-xl border p-5 flex items-center gap-4" style={{ borderColor: "#e5e7eb" }}>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg"
          style={{ background: "rgba(124,58,237,0.15)", color: "#7c3aed" }}>
          H
        </div>
        <div className="flex-1">
          <div className="font-semibold" style={{ color: "#1a1d2e" }}>higor</div>
          <div className="text-sm" style={{ color: "#6b7280" }}>higor@receiptsync.net</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}>
              Corporate Plan
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>
              Owner
            </span>
          </div>
        </div>
      </div>

      <div className="mx-6 mb-6 bg-white rounded-xl border overflow-hidden" style={{ borderColor: "#e5e7eb" }}>
        {/* Account */}
        <SectionHeader title="Account" />
        <SettingRow icon={User} label="Profile Information" />
        <SettingRow icon={Lock} label="Change Password" />
        <SettingRow icon={Smartphone} label="Connected Devices" right={
          <span className="text-xs" style={{ color: "#9ca3af" }}>2 devices →</span>
        } />
        {/* NEW: 2FA */}
        <SettingRow
          icon={Shield}
          label="Two-Factor Authentication"
          description="Add passkeys or TOTP for extra security on financial data"
          isNew
          right={
            <span className="text-xs font-semibold px-2 py-0.5 rounded"
              style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
              Not enabled →
            </span>
          }
        />

        {/* Integrations */}
        <SectionHeader title="Integrations" />
        {[
          { name: "Google Sheets", desc: "Auto-sync data to your spreadsheet", connected: true },
          { name: "QuickBooks", desc: "Sync to accounting software", connected: false },
          { name: "Slack", desc: "Get receipt alerts in Slack", connected: false },
        ].map((int) => (
          <button
            key={int.name}
            className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors border-b last:border-b-0"
            style={{ borderColor: "#f3f4f6" }}
            onClick={() => toast.info(`${int.name} integration`)}
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#f3f4f6" }}>
              <Zap className="w-4 h-4" style={{ color: "#6b7280" }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium" style={{ color: "#1a1d2e" }}>{int.name}</div>
              <div className="text-xs" style={{ color: "#9ca3af" }}>{int.desc}</div>
            </div>
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded"
              style={int.connected
                ? { background: "rgba(16,185,129,0.1)", color: "#10b981" }
                : { background: "#f3f4f6", color: "#6b7280" }
              }
            >
              {int.connected ? "Connected" : "Connect"}
            </span>
          </button>
        ))}

        {/* Preferences */}
        <SectionHeader title="Preferences" />
        <SettingRow
          icon={Bell}
          label="Notifications"
          right={
            <button
              onClick={(e) => { e.stopPropagation(); setNotifications(!notifications); }}
              className={cn("w-9 h-5 rounded-full transition-colors relative", notifications ? "bg-violet-500" : "bg-gray-300")}
            >
              <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                notifications ? "left-4" : "left-0.5")} />
            </button>
          }
        />
        {/* NEW: Digest */}
        <SettingRow
          icon={Mail}
          label="Weekly Spending Digest"
          description="Get a 'You spent ¥X this week' email every Monday"
          isNew
          right={
            <button
              onClick={(e) => { e.stopPropagation(); setDigestEnabled(!digestEnabled); toast.success(digestEnabled ? "Digest disabled" : "Weekly digest enabled!"); }}
              className={cn("w-9 h-5 rounded-full transition-colors relative", digestEnabled ? "bg-violet-500" : "bg-gray-300")}
            >
              <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                digestEnabled ? "left-4" : "left-0.5")} />
            </button>
          }
        />
        <SettingRow icon={Globe} label="Currency" right={<span className="text-xs" style={{ color: "#9ca3af" }}>JPY →</span>} />
        <SettingRow icon={Globe} label="Language" right={<span className="text-xs" style={{ color: "#9ca3af" }}>English →</span>} />
        <SettingRow
          icon={Moon}
          label="Dark Mode"
          right={
            <button
              onClick={(e) => { e.stopPropagation(); setDarkMode(!darkMode); toast.info("Dark mode toggle (Tier 4 feature)"); }}
              className={cn("w-9 h-5 rounded-full transition-colors relative", darkMode ? "bg-violet-500" : "bg-gray-300")}
            >
              <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                darkMode ? "left-4" : "left-0.5")} />
            </button>
          }
        />
        {/* NEW: FX conversion */}
        <SettingRow
          icon={DollarSign}
          label="Currency Conversion in Reports"
          description="Convert multi-currency receipts using historical FX rates"
          isNew
          right={
            <button
              onClick={(e) => { e.stopPropagation(); setFxConversion(!fxConversion); toast.success(fxConversion ? "FX conversion disabled" : "FX conversion enabled!"); }}
              className={cn("w-9 h-5 rounded-full transition-colors relative", fxConversion ? "bg-violet-500" : "bg-gray-300")}
            >
              <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                fxConversion ? "left-4" : "left-0.5")} />
            </button>
          }
        />
        {/* NEW: Reimbursement tracking */}
        <SettingRow
          icon={RefreshCw}
          label="Reimbursement Tracking"
          description="Track approved → reimbursed → paid status per receipt"
          isNew
          right={
            <button
              onClick={(e) => { e.stopPropagation(); setReimbursement(!reimbursement); toast.success(reimbursement ? "Disabled" : "Reimbursement tracking enabled!"); }}
              className={cn("w-9 h-5 rounded-full transition-colors relative", reimbursement ? "bg-violet-500" : "bg-gray-300")}
            >
              <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                reimbursement ? "left-4" : "left-0.5")} />
            </button>
          }
        />
        {/* NEW: PWA install */}
        <SettingRow
          icon={Download}
          label="Install as App (PWA)"
          description="Add ReceiptSync to your phone home screen for quick access"
          isNew
          onClick={() => toast.success("PWA install prompt triggered!")}
        />
        {/* NEW: Keyboard shortcuts */}
        <SettingRow
          icon={Keyboard}
          label="Keyboard Shortcuts"
          description="J/K navigate receipts · A approve · R reject · Cmd+K command palette"
          isNew
          onClick={() => toast.info("Keyboard shortcuts reference panel")}
        />

        {/* Support */}
        <SectionHeader title="Support" />
        <SettingRow icon={HelpCircle} label="Help Center" />
        <SettingRow icon={Mail} label="Contact Us" />
        <SettingRow icon={HelpCircle} label="Privacy Policy" />

        {/* Danger zone */}
        <SectionHeader title="Danger Zone" />
        <div className="px-5 py-4 flex items-center gap-3">
          <button
            onClick={() => toast.error("Delete all receipts — confirmation required")}
            className="px-3 py-2 rounded-lg text-sm font-semibold border transition-colors hover:bg-red-50"
            style={{ borderColor: "#fca5a5", color: "#ef4444" }}
          >
            Delete All Receipts
          </button>
          <button
            onClick={() => toast.error("Delete account — confirmation required")}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors hover:opacity-90"
            style={{ background: "#ef4444", color: "white" }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
