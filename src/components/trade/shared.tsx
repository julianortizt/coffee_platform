"use client";

import type { ReactNode } from "react";
import { AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export const RFQ_DRAFT_KEY = "444-rfq-draft";

/** USD amounts for the trade module are always formatted outside the retail currency system. */
export function formatUSD(value: number, decimals = 0) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatNumber(value: number, decimals = 0) {
  return new Intl.NumberFormat("es-CO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number.isFinite(value) ? value : 0);
}

/** Parses values such as "1.000 kg" or "500 kg" from the export fixtures. */
export function moqInKg(moq: string) {
  const digits = moq.replace(/[^\d]/g, "");
  return Number(digits) || 0;
}

export function readRfqDraft(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RFQ_DRAFT_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function writeRfqDraft(codes: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(RFQ_DRAFT_KEY, JSON.stringify(codes));
  } catch {
    // Storage can be unavailable in private mode; the in-memory selection still works.
  }
}

export function clearRfqDraft() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(RFQ_DRAFT_KEY);
  } catch {
    // no-op
  }
}

export function DemoNote({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-[11px] leading-relaxed",
        tone === "dark" ? "text-ivory-300/60" : "text-espresso-500/75",
        className,
      )}
    >
      <Info
        size={13}
        aria-hidden="true"
        className={cn("mt-0.5 shrink-0", tone === "dark" ? "text-bronze-300/80" : "text-bronze-600")}
      />
      <span>{children}</span>
    </p>
  );
}

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#8E3B2C]">
      <AlertCircle size={12} aria-hidden="true" className="shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function SectionRule({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return <div className={cn("h-px w-full", tone === "light" ? "bg-ivory-100/15" : "bg-espresso-900/10")} />;
}
