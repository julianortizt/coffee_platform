"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "@/lib/i18n";
import { CurrencyProvider } from "@/lib/currency";
import { CommerceProvider } from "@/lib/commerce";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <CurrencyProvider>
        <CommerceProvider>{children}</CommerceProvider>
      </CurrencyProvider>
    </LocaleProvider>
  );
}
