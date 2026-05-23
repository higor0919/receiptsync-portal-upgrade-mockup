/**
 * OnboardingPage — NEW FEATURE: 3-step onboarding wizard
 * Tier 3 item #17: "Brand-new user lands on /portal — what do they see?"
 * Design: Refined Continuity — dark sidebar + light content, violet accent
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { Receipt, Wallet, Globe, CheckCircle2, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    icon: Receipt,
    title: "Add your first receipt",
    description: "Upload a photo, drag a PDF, or forward an email to your personal inbox. We'll extract the details automatically.",
    cta: "Upload a Receipt",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.1)",
  },
  {
    id: 2,
    icon: Wallet,
    title: "Set a spending budget",
    description: "Define monthly limits per category — Dining, Transport, Shopping, and more. We'll alert you at 80% and 100%.",
    cta: "Set My Budget",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
  },
  {
    id: 3,
    icon: Globe,
    title: "Pick your tax country",
    description: "We auto-detect JP or US compliance mode, but you can override it here. This powers your tax-ready export reports.",
    cta: "Set Tax Country",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
  },
];

export default function OnboardingPage() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [, setLocation] = useLocation();

  const handleComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps((prev) => [...prev, stepId]);
    }
  };

  const allDone = completedSteps.length === 3;

  return (
    <div className="min-h-screen flex" style={{ background: "#f8f9fb" }}>
      {/* Left sidebar — same as portal */}
      <aside
        className="flex flex-col w-[96px] flex-shrink-0 h-screen sticky top-0"
        style={{ background: "#1a1d2e" }}
      >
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
        <div className="flex-1" />
        <div className="flex flex-col items-center gap-1 px-2 pb-6">
          <div className="text-[9px] font-medium" style={{ color: "rgba(255,255,255,0.3)" }}>
            Getting started
          </div>
          <div className="flex gap-1 mt-1">
            {steps.map((s) => (
              <div
                key={s.id}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background: completedSteps.includes(s.id)
                    ? "#7c3aed"
                    : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        {/* Header */}
        <div className="w-full max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed" }}>
            <span>✨</span> New Feature: Onboarding Wizard
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a1d2e", fontFamily: "'DM Sans', sans-serif" }}>
            Welcome to ReceiptSync, higor 👋
          </h1>
          <p className="text-base" style={{ color: "#6b7280" }}>
            Complete these 3 quick steps to get the most out of your portal. You can always change these later in Settings.
          </p>
        </div>

        {/* Steps */}
        <div className="w-full max-w-2xl flex flex-col gap-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isDone = completedSteps.includes(step.id);
            const isNext = !isDone && completedSteps.length === idx;

            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-start gap-4 p-5 rounded-xl border transition-all duration-200",
                  isNext
                    ? "border-violet-200 shadow-sm"
                    : isDone
                    ? "opacity-70"
                    : "opacity-50"
                )}
                style={{
                  background: isDone ? "rgba(124,58,237,0.04)" : "white",
                  borderColor: isNext ? "rgba(124,58,237,0.3)" : isDone ? "rgba(124,58,237,0.15)" : "#e5e7eb",
                }}
              >
                {/* Step number / check */}
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 mt-0.5"
                  style={{ background: isDone ? "rgba(16,185,129,0.12)" : step.bg }}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5" style={{ color: "#10b981" }} />
                  ) : (
                    <Icon className="w-5 h-5" style={{ color: step.color }} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>
                      Step {step.id} of 3
                    </span>
                    {isDone && (
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}>
                        Done
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-base mb-1" style={{ color: "#1a1d2e" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm" style={{ color: "#6b7280" }}>
                    {step.description}
                  </p>
                </div>

                {/* CTA */}
                {!isDone && isNext && (
                  <button
                    onClick={() => handleComplete(step.id)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold flex-shrink-0 transition-all duration-150 hover:opacity-90 active:scale-95"
                    style={{ background: step.color, color: "white" }}
                  >
                    {step.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {isDone && (
                  <ChevronRight className="w-4 h-4 flex-shrink-0 mt-3" style={{ color: "#d1d5db" }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Go to dashboard */}
        <div className="w-full max-w-2xl mt-8 flex items-center justify-between">
          <button
            className="text-sm underline underline-offset-2"
            style={{ color: "#9ca3af" }}
            onClick={() => setLocation("/dashboard")}
          >
            Skip for now
          </button>
          <Button
            onClick={() => setLocation("/dashboard")}
            disabled={!allDone}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all",
              allDone ? "opacity-100" : "opacity-40 cursor-not-allowed"
            )}
            style={{ background: "#7c3aed", color: "white" }}
          >
            Go to Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="w-full max-w-2xl mt-6">
          <div className="flex items-center justify-between text-xs mb-2" style={{ color: "#9ca3af" }}>
            <span>{completedSteps.length} of 3 steps completed</span>
            <span>{Math.round((completedSteps.length / 3) * 100)}%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#e5e7eb" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(completedSteps.length / 3) * 100}%`,
                background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
