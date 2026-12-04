"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CurrencyCode = "COP" | "USD" | "EUR" | "GBP";

/**
 * Reference exchange rates against COP.
 * These are illustrative rates for the demo storefront, not contractual rates.
 */
export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; label: string; symbol: string; perCOP: number; locale: string }
> = {
  COP: { code: "COP", label: "Peso colombiano", symbol: "$", perCOP: 1, locale: "es-CO" },
  USD: { code: "USD", label: "US Dollar", symbol: "$", perCOP: 1 / 4000, locale: "en-US" },
  EUR: { code: "EUR", label: "Euro", symbol: "€", perCOP: 1 / 4350, locale: "de-DE" },
  GBP: { code: "GBP", label: "British Pound", symbol: "£", perCOP: 1 / 5100, locale: "en-GB" },
};

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  /** Formats an amount expressed in COP into the active currency. */
  format: (amountCOP: number) => string;
  /** Converts an amount expressed in COP to the active currency value. */
  convert: (amountCOP: number) => number;
  /** Formats an amount already expressed in the given source currency. */
  formatFrom: (amount: number, source: CurrencyCode) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("COP");

  useEffect(() => {
    const saved = window.localStorage.getItem("444-currency") as CurrencyCode | null;
    if (saved && CURRENCIES[saved]) setCurrencyState(saved);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    window.localStorage.setItem("444-currency", code);
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const conf = CURRENCIES[currency];
    const convert = (amountCOP: number) => amountCOP * conf.perCOP;
    const format = (amountCOP: number) =>
      new Intl.NumberFormat(conf.locale, {
        style: "currency",
        currency: conf.code,
        maximumFractionDigits: conf.code === "COP" ? 0 : 2,
        minimumFractionDigits: conf.code === "COP" ? 0 : 2,
      }).format(convert(amountCOP));
    const formatFrom = (amount: number, source: CurrencyCode) => {
      const amountCOP = amount / CURRENCIES[source].perCOP;
      return format(amountCOP);
    };
    return { currency, setCurrency, format, convert, formatFrom };
  }, [currency, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useMoney() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useMoney must be used inside CurrencyProvider");
  return ctx;
}
