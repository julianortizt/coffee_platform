"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { Emblem } from "@/components/emblem";
import { Price } from "@/components/price";
import { getProduct } from "@/data/products";
import { useLocale } from "@/lib/i18n";
import { contactChannels } from "@/lib/site";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: ReactNode;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function ProductSuggestion({ slug, reason }: { slug: string; reason: string }) {
  const product = getProduct(slug);
  if (!product) return null;
  return (
    <div className="mt-2 border border-espresso-900/10 bg-ivory-50 p-3">
      <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-bronze-600">
        {reason}
      </p>
      <p className="mt-1 font-serif text-base leading-tight text-espresso-800">{product.name}</p>
      <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/75">
        {product.notes.slice(0, 3).join(" · ")} · {product.score} pts
      </p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <Price amountCOP={product.weights[0].price} className="text-sm font-medium text-espresso-800" />
        <Link
          href={`/cafes/${product.slug}`}
          className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-bronze-700 hover:text-bronze-600"
        >
          Ver ficha <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
}

export function Assistant() {
  const { l } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hidden = pathname?.startsWith("/admin") || pathname?.startsWith("/checkout");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  if (hidden) return null;

  const quickPrompts = [
    l("Recomiéndame un café", "Recommend a coffee"),
    l("¿Cómo funciona la suscripción?", "How do subscriptions work?"),
    l("Quiero exportar café", "I want to export coffee"),
    l("¿Cómo consulto mi lote?", "How do I look up my lot?"),
    l("¿Cuánto cuesta el envío?", "How much is shipping?"),
  ];

  const recommend = (slug: string, reason: string): ReactNode => <ProductSuggestion slug={slug} reason={reason} />;

  const answer = (raw: string): ReactNode => {
    const q = normalize(raw);

    if (/(export|exportar|import|importar|mayorist|wholesale|distribuidor|incoterm|rfq|cotiz|contenedor|muestra)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>
            {l(
              "Manejamos dos rutas profesionales: distribución nacional/mayorista y exportación internacional con expediente digital, Incoterms y documentación por operación.",
              "We run two professional routes: national wholesale distribution and international export with a digital file, Incoterms and per-shipment documentation.",
            )}
          </p>
          <p className="text-[11px] text-espresso-500/75">
            {l(
              "Toda cotización es indicativa hasta validar inventario, lote, destino y requisitos. No es una oferta vinculante.",
              "Every quote is indicative until inventory, lot, destination and requirements are validated. It is not a binding offer.",
            )}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/exportacion" className="btn btn-sm btn-dark">
              {l("Portal de exportación", "Export portal")}
            </Link>
            <Link href="/exportacion/cotizacion" className="btn btn-sm btn-outline">
              {l("Solicitar cotización", "Request a quote")}
            </Link>
            <Link href="/distribuidores" className="btn btn-sm btn-outline">
              {l("Mayoristas", "Wholesale")}
            </Link>
          </div>
        </div>
      );
    }

    if (/(traz|rastre|lote|qr|pasaporte|trace)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>
            {l(
              "Cada bolsa lleva un código de lote. Al consultarlo ves el pasaporte digital: finca, productor, proceso, catación, documentos públicos y eventos del lote.",
              "Every bag carries a lot code. Looking it up opens the digital passport: farm, producer, process, cupping, public documents and lot events.",
            )}
          </p>
          <p className="text-[11px] text-espresso-500/75">
            {l("Prueba con el código", "Try the code")}{" "}
            <span className="font-mono text-espresso-700">444-HUI-2026-001</span>.
          </p>
          <Link href="/trazabilidad" className="btn btn-sm btn-dark mt-1">
            {l("Abrir trazabilidad", "Open traceability")}
          </Link>
        </div>
      );
    }

    if (/(envio|entrega|domicilio|shipping|despacho)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>
            {l(
              "En Colombia entregamos en 2–4 días hábiles. El envío estándar cuesta $12.000 COP y es gratis desde $250.000 COP. También hay express y recogida en Cali.",
              "In Colombia we deliver in 2–4 business days. Standard shipping is $12,000 COP and free from $250,000 COP. Express and pickup in Cali are also available.",
            )}
          </p>
          <Link href="/tienda" className="btn btn-sm btn-dark mt-1">
            {l("Ver condiciones de tienda", "See shop details")}
          </Link>
        </div>
      );
    }

    if (/(suscrip|mensual|quincenal|recurrente|subscription)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>
            {l(
              "Las suscripciones entregan café fresco cada mes o cada quince días, con 10 % de descuento. Puedes pausar, saltar una entrega o cambiar la molienda.",
              "Subscriptions deliver fresh coffee monthly or fortnightly with 10% off. You can pause, skip a delivery or change the grind.",
            )}
          </p>
          <Link href="/cafes" className="btn btn-sm btn-dark mt-1">
            {l("Ver cafés suscribibles", "See subscribable coffees")}
          </Link>
        </div>
      );
    }

    if (/(precio|moneda|cop|usd|euro|libra|cambio|currency)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>
            {l(
              "Puedes cambiar entre COP, USD, EUR y GBP en la barra superior. Son tasas de referencia para la demostración, no precios contractuales.",
              "You can switch between COP, USD, EUR and GBP in the top bar. These are reference rates for the demo, not contractual prices.",
            )}
          </p>
          <p className="text-[11px] text-espresso-500/75">
            {l(
              "Las cotizaciones B2B se emiten en la moneda acordada con el comprador.",
              "B2B quotes are issued in the currency agreed with the buyer.",
            )}
          </p>
        </div>
      );
    }

    if (/(contacto|correo|email|telefono|whatsapp|escribir|hablar)/.test(q)) {
      return (
        <div className="space-y-2">
          <p>{l("Estos son los canales del equipo:", "These are the team channels:")}</p>
          <ul className="space-y-1.5">
            {contactChannels.map((channel) => (
              <li key={channel.email} className="text-[11px]">
                <span className="font-semibold text-espresso-700">{channel.label}: </span>
                <a href={`mailto:${channel.email}`} className="underline underline-offset-2 hover:text-bronze-700">
                  {channel.email}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/contacto" className="btn btn-sm btn-dark mt-1">
            {l("Ir a contacto", "Go to contact")}
          </Link>
        </div>
      );
    }

    if (/(regalo|gift|coleccion|discovery|degustacion)/.test(q)) {
      return (
        <div>
          <p>
            {l(
              "Para regalar, la caja Discovery reúne cuatro orígenes de 100 g con guía de cata. Es la forma más directa de recorrer el mapa 444.",
              "For gifting, the Discovery box brings four 100 g origins with a tasting guide. The most direct way to travel the 444 map.",
            )}
          </p>
          {recommend("444-collection-discovery", l("Ideal para regalar", "Ideal for gifting"))}
        </div>
      );
    }

    if (/(espresso|fuerte|intens|oscuro|leche|latte)/.test(q)) {
      return (
        <div>
          <p>
            {l(
              "Para espresso y bebidas con leche busca cuerpo y dulzor. Te sugiero este perfil:",
              "For espresso and milk drinks look for body and sweetness. I suggest this profile:",
            )}
          </p>
          {recommend("444-business-supply", l("Cuerpo y consistencia", "Body and consistency"))}
        </div>
      );
    }

    if (/(suave|floral|delicad|geisha|filtro|v60|chemex|aroma)/.test(q)) {
      return (
        <div>
          <p>
            {l(
              "Si prefieres tazas florales y delicadas, este microlote es la referencia de la casa:",
              "If you prefer floral, delicate cups, this microlot is the house reference:",
            )}
          </p>
          {recommend("444-reserve-tolima", l("Microlote floral", "Floral microlot"))}
        </div>
      );
    }

    if (/(diario|cotidiano|molido|goteo|rutina|facil)/.test(q)) {
      return (
        <div>
          <p>
            {l(
              "Para la rutina diaria, molido y consistente, esta es la opción más práctica:",
              "For the daily routine, ground and consistent, this is the most practical option:",
            )}
          </p>
          {recommend("444-ground-daily", l("Café de cada día", "Everyday coffee"))}
        </div>
      );
    }

    if (/(cafe|recom|mejor|comprar|producto|origen|huila|narino|cauca|sierra)/.test(q)) {
      return (
        <div className="space-y-1">
          <p>
            {l(
              "Depende de lo que busques. Tres puntos de partida claros:",
              "It depends on what you are after. Three clear starting points:",
            )}
          </p>
          {recommend("444-origin-huila", l("Balance y dulzor clásico", "Classic balance and sweetness"))}
          {recommend("444-reserve-sierra-nevada", l("Perfil tropical y cuerpo", "Tropical profile and body"))}
          {recommend("444-origin-narino", l("Altura extrema y florales", "High altitude and florals"))}
          <Link href="/cafes" className="inline-flex items-center gap-1 pt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-bronze-700">
            {l("Ver todo el catálogo", "See the full catalogue")} <ArrowRight size={11} />
          </Link>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <p>
          {l(
            "Puedo ayudarte con cafés, suscripciones, envíos, trazabilidad por lote, compras mayoristas y exportación. ¿Sobre qué quieres saber?",
            "I can help with coffees, subscriptions, shipping, lot traceability, wholesale and export. What would you like to know?",
          )}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link href="/cafes" className="btn btn-sm btn-dark">
            {l("Catálogo", "Catalogue")}
          </Link>
          <Link href="/trazabilidad" className="btn btn-sm btn-outline">
            {l("Trazabilidad", "Traceability")}
          </Link>
          <Link href="/exportacion" className="btn btn-sm btn-outline">
            {l("Exportación", "Export")}
          </Link>
        </div>
      </div>
    );
  };

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    const stamp = Date.now().toString(36);
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: "user", content: value },
      { id: `a-${stamp}`, role: "assistant", content: answer(value) },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={l("Abrir asistente 444", "Open the 444 assistant")}
        aria-expanded={open}
        className={cn(
          "fixed bottom-5 right-4 z-[85] flex h-14 w-14 items-center justify-center rounded-full bg-espresso-900 text-bronze-300 shadow-[0_18px_40px_-12px_rgba(20,11,6,0.6)] ring-1 ring-bronze-500/45 transition-all duration-300 hover:scale-[1.04] hover:bg-espresso-800 sm:right-6",
          open && "scale-0 opacity-0",
        )}
      >
        <MessageCircle size={21} />
      </button>

      <div
        className={cn(
          "fixed bottom-4 right-3 z-[86] w-[min(94vw,392px)] origin-bottom-right border border-espresso-900/15 bg-ivory-50 shadow-[0_30px_80px_-30px_rgba(20,11,6,0.55)] transition-all duration-300 sm:bottom-6 sm:right-6",
          open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0",
        )}
        role="dialog"
        aria-label={l("Asistente 444", "444 assistant")}
        aria-hidden={!open}
      >
        <header className="relative flex items-center gap-3 bg-espresso-900 px-4 py-3.5 text-ivory-100">
          <Emblem className="h-9 w-9" ring={false} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 font-serif text-lg leading-none">
              {l("Asistente 444", "444 assistant")}
              <span className="rounded-full border border-bronze-400/40 px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-[0.18em] text-bronze-300">
                Demo
              </span>
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ivory-300/45">
              {l("Respuestas basadas en el catálogo", "Answers based on the catalogue")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={l("Cerrar asistente", "Close assistant")}
            className="flex h-8 w-8 items-center justify-center text-ivory-300/70 transition-colors hover:text-ivory-100"
          >
            <X size={16} />
          </button>
        </header>

        <div ref={scrollRef} className="max-h-[54vh] min-h-[220px] space-y-3 overflow-y-auto px-4 py-4">
          <div className="flex gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bronze-500/15 text-bronze-700">
              <Sparkles size={13} />
            </span>
            <div className="border border-espresso-900/10 bg-ivory-100 px-3 py-2.5 text-[12px] leading-relaxed text-espresso-700">
              {l(
                "Hola. Soy el asistente de 444. Puedo orientarte sobre cafés, suscripciones, envíos, trazabilidad y exportación. ¿Qué necesitas?",
                "Hello. I am the 444 assistant. I can guide you through coffees, subscriptions, shipping, traceability and export. What do you need?",
              )}
            </div>
          </div>

          {messages.map((message) => (
            <div key={message.id} className={cn("flex gap-2.5", message.role === "user" && "justify-end")}>
              {message.role === "assistant" ? (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bronze-500/15 text-bronze-700">
                  <Sparkles size={13} />
                </span>
              ) : null}
              <div
                className={cn(
                  "max-w-[85%] px-3 py-2.5 text-[12px] leading-relaxed",
                  message.role === "user"
                    ? "bg-espresso-800 text-ivory-100"
                    : "border border-espresso-900/10 bg-ivory-100 text-espresso-700",
                )}
              >
                {message.content}
              </div>
            </div>
          ))}

          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => send(prompt)}
                  className="border border-espresso-900/15 bg-ivory-50 px-2.5 py-1.5 text-[10px] text-espresso-600 transition-colors hover:border-bronze-500 hover:text-bronze-700"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-espresso-900/10 bg-ivory-100 px-3 py-2.5"
        >
          <label htmlFor="assistant-input" className="sr-only">
            {l("Escribe tu pregunta", "Type your question")}
          </label>
          <input
            id="assistant-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={l("Escribe tu pregunta…", "Type your question…")}
            className="w-full bg-transparent px-1 py-1.5 text-[12px] text-espresso-800 outline-none placeholder:text-espresso-500/45"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label={l("Enviar", "Send")}
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-espresso-800 text-ivory-100 transition-colors hover:bg-espresso-700 disabled:opacity-40"
          >
            <Send size={13} />
          </button>
        </form>

        <p className="border-t border-espresso-900/[0.07] bg-ivory-100 px-3 py-2 text-[8px] leading-relaxed text-espresso-500/55">
          {l(
            "Asistente de demostración. Respuestas basadas en datos ilustrativos; no sustituye asesoría comercial, aduanera ni legal.",
            "Demo assistant. Answers based on illustrative data; not a substitute for commercial, customs or legal advice.",
          )}
        </p>
      </div>
    </>
  );
}
