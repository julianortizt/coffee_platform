"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useLocale } from "@/lib/i18n";

export function NewsletterForm() {
  const { l } = useLocale();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-bronze-600">
        <Check size={14} />
        {l("Gracias. Te escribiremos pronto.", "Thank you. We'll be in touch soon.")}
      </p>
    );
  }

  return (
    <form
      className="flex w-full max-w-md items-center border-b border-ivory-100/25 pb-2"
      onSubmit={(event) => {
        event.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={l("Tu correo electrónico", "Your email address")}
        className="w-full bg-transparent py-2 text-sm text-ivory-100 outline-none placeholder:text-ivory-300/35"
      />
      <button
        type="submit"
        aria-label={l("Suscribirme", "Subscribe")}
        className="flex shrink-0 items-center gap-2 pl-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-300 transition-colors hover:text-bronze-200"
      >
        {l("Suscribirme", "Subscribe")} <ArrowRight size={13} />
      </button>
    </form>
  );
}
