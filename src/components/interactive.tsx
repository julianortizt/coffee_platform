"use client";

import { useId, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  items,
  tone = "light",
  defaultOpen = 0,
}: {
  items: Array<{ title: string; subtitle?: string; content: ReactNode }>;
  tone?: "light" | "dark";
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className={cn("divide-y", tone === "dark" ? "divide-ivory-100/12" : "divide-espresso-900/10")}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`${id}-${index}`}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span>
                <span
                  className={cn(
                    "block text-[11px] font-semibold uppercase tracking-[0.18em]",
                    tone === "dark" ? "text-ivory-100" : "text-espresso-800",
                  )}
                >
                  {item.title}
                </span>
                {item.subtitle ? (
                  <span
                    className={cn(
                      "mt-1 block text-xs",
                      tone === "dark" ? "text-ivory-300/55" : "text-espresso-500/60",
                    )}
                  >
                    {item.subtitle}
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                  tone === "dark"
                    ? "border-ivory-100/20 text-bronze-300"
                    : "border-espresso-900/15 text-bronze-600",
                )}
              >
                {isOpen ? <Minus size={13} /> : <Plus size={13} />}
              </span>
            </button>
            <div
              id={`${id}-${index}`}
              className={cn(
                "grid transition-all duration-500",
                isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    "max-w-2xl text-sm leading-relaxed",
                    tone === "dark" ? "text-ivory-300/75" : "text-espresso-600/85",
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Tabs({
  tabs,
  tone = "light",
  className,
}: {
  tabs: Array<{ label: string; content: ReactNode }>;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className={className}>
      <div
        className={cn(
          "no-scrollbar flex gap-6 overflow-x-auto border-b",
          tone === "dark" ? "border-ivory-100/15" : "border-espresso-900/10",
        )}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "relative shrink-0 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
              active === index
                ? tone === "dark"
                  ? "text-bronze-300"
                  : "text-bronze-700"
                : tone === "dark"
                  ? "text-ivory-300/45 hover:text-ivory-200"
                  : "text-espresso-500/60 hover:text-espresso-800",
            )}
          >
            {tab.label}
            {active === index ? (
              <span className="absolute inset-x-0 -bottom-px h-px bg-bronze-500" />
            ) : null}
          </button>
        ))}
      </div>
      <div className="pt-6">{tabs[active]?.content}</div>
    </div>
  );
}
