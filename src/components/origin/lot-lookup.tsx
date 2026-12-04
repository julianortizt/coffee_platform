"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { lots } from "@/data/origin";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LotLookup({
  tone = "light",
  showSamples = true,
  className,
}: {
  tone?: "light" | "dark";
  showSamples?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const { l } = useLocale();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = useId();
  const dark = tone === "dark";

  const samples = lots.slice(0, 3);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = value.trim().toUpperCase().replace(/\s+/g, "");
    if (!normalized) {
      setError(l("Escribe un código de lote para continuar.", "Enter a lot code to continue."));
      return;
    }
    const compact = normalized.replace(/-/g, "");
    const found = lots.find(
      (lot) => lot.code.toUpperCase() === normalized || lot.code.replace(/-/g, "").toUpperCase() === compact,
    );
    if (!found) {
      setError(
        l(
          "No encontramos ese código. Revisa los caracteres o prueba con un lote de ejemplo.",
          "We couldn't find that code. Check the characters or try a sample lot.",
        ),
      );
      return;
    }
    setError(null);
    router.push(`/trazabilidad/${found.code}`);
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor={inputId} className={dark ? "label-dark" : "label"}>
          {l("Código de lote", "Lot code")}
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            id={inputId}
            name="lot"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (error) setError(null);
            }}
            placeholder="444-HUI-2026-001"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(dark ? "field-dark" : "field", "flex-1 font-mono uppercase tracking-[0.08em]")}
          />
          <Button
            type="submit"
            variant={dark ? "light" : "primary"}
            icon={<ArrowRight size={14} />}
            className="shrink-0"
          >
            {l("Ver pasaporte", "View passport")}
          </Button>
        </div>
        {error ? (
          <p
            id={errorId}
            role="alert"
            className={cn(
              "mt-3 flex items-start gap-2 text-xs leading-relaxed",
              dark ? "text-bronze-200" : "text-bronze-700",
            )}
          >
            <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}
      </form>

      {showSamples ? (
        <div className={cn("mt-5 border-t pt-4", dark ? "border-ivory-100/12" : "border-espresso-900/10")}>
          <p
            className={cn(
              "text-[9px] font-semibold uppercase tracking-[0.18em]",
              dark ? "text-ivory-300/45" : "text-espresso-500/55",
            )}
          >
            {l("Lotes de ejemplo", "Sample lots")}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {samples.map((lot) => (
              <Link
                key={lot.code}
                href={`/trazabilidad/${lot.code}`}
                className={cn(
                  "border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.08em] transition-colors duration-300",
                  dark
                    ? "border-ivory-100/18 text-ivory-200 hover:border-bronze-300/60 hover:text-bronze-200"
                    : "border-espresso-900/15 text-espresso-600 hover:border-bronze-500/60 hover:text-bronze-700",
                )}
              >
                {lot.code}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
