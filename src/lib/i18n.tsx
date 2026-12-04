"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "es" | "en";

type Dict = Record<string, { es: string; en: string }>;

const dict: Dict = {
  "nav.history": { es: "Historia", en: "History" },
  "nav.coffees": { es: "Nuestros cafés", en: "Our coffees" },
  "nav.shop": { es: "Tienda", en: "Shop" },
  "nav.origin": { es: "Origen", en: "Origin" },
  "nav.process": { es: "Proceso", en: "Process" },
  "nav.quality": { es: "Calidad", en: "Quality" },
  "nav.trade": { es: "Exportación", en: "Export" },
  "nav.wholesale": { es: "Distribuidores", en: "Wholesale" },
  "nav.journal": { es: "Journal", en: "Journal" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.account": { es: "Mi cuenta", en: "My account" },
  "nav.cart": { es: "Carrito", en: "Cart" },
  "nav.traceability": { es: "Trazabilidad", en: "Traceability" },
  "nav.admin": { es: "Business Center", en: "Business Center" },
  "nav.menu": { es: "Menú", en: "Menu" },
  "nav.close": { es: "Cerrar", en: "Close" },
  "nav.search": { es: "Buscar", en: "Search" },
  "cta.explore": { es: "Descubrir nuestros cafés", en: "Explore our coffees" },
  "cta.story": { es: "Conocer nuestra historia", en: "Discover our story" },
  "cta.buy": { es: "Comprar", en: "Buy" },
  "cta.add": { es: "Añadir al carrito", en: "Add to cart" },
  "cta.added": { es: "Añadido", en: "Added" },
  "cta.quote": { es: "Solicitar cotización", en: "Request a quote" },
  "cta.more": { es: "Ver más", en: "View more" },
  "cta.all": { es: "Ver todo", en: "View all" },
  "cta.continue": { es: "Continuar", en: "Continue" },
  "cta.back": { es: "Volver", en: "Back" },
  "cta.checkout": { es: "Finalizar compra", en: "Checkout" },
  "cta.remove": { es: "Eliminar", en: "Remove" },
  "label.from": { es: "Desde", en: "From" },
  "label.quantity": { es: "Cantidad", en: "Quantity" },
  "label.weight": { es: "Presentación", en: "Size" },
  "label.grind": { es: "Molienda", en: "Grind" },
  "label.notes": { es: "Notas de cata", en: "Tasting notes" },
  "label.score": { es: "Puntaje SCA", en: "SCA Score" },
  "label.altitude": { es: "Altitud", en: "Altitude" },
  "label.variety": { es: "Variedad", en: "Variety" },
  "label.process": { es: "Proceso", en: "Process" },
  "label.harvest": { es: "Cosecha", en: "Harvest" },
  "label.roast": { es: "Tostión", en: "Roast" },
  "label.origin": { es: "Origen", en: "Origin" },
  "label.lot": { es: "Lote", en: "Lot" },
  "label.farm": { es: "Finca", en: "Farm" },
  "label.producer": { es: "Productor", en: "Producer" },
  "label.certifications": { es: "Certificaciones", en: "Certifications" },
  "label.availability": { es: "Disponibilidad", en: "Availability" },
  "label.inStock": { es: "Disponible", en: "In stock" },
  "label.subtotal": { es: "Subtotal", en: "Subtotal" },
  "label.shipping": { es: "Envío", en: "Shipping" },
  "label.total": { es: "Total", en: "Total" },
  "label.currency": { es: "Moneda", en: "Currency" },
  "label.language": { es: "Idioma", en: "Language" },
  "label.email": { es: "Correo electrónico", en: "Email" },
  "label.name": { es: "Nombre completo", en: "Full name" },
  "label.phone": { es: "Teléfono", en: "Phone" },
  "label.company": { es: "Empresa", en: "Company" },
  "label.country": { es: "País", en: "Country" },
  "label.city": { es: "Ciudad", en: "City" },
  "label.address": { es: "Dirección", en: "Address" },
  "label.message": { es: "Mensaje", en: "Message" },
  "label.optional": { es: "opcional", en: "optional" },
  "cart.empty": { es: "Tu carrito está vacío.", en: "Your cart is empty." },
  "cart.emptyCta": { es: "Explorar el catálogo", en: "Explore the catalog" },
  "cart.title": { es: "Tu selección", en: "Your selection" },
  "cart.subscription": { es: "Suscripción", en: "Subscription" },
  "search.title": { es: "¿Qué estás buscando?", en: "What are you looking for?" },
  "search.placeholder": { es: "Café, región, artículo…", en: "Coffee, region, article…" },
  "search.empty": { es: "Sin resultados. Prueba con «Huila» o «especialidad».", en: "No results. Try “Huila” or “specialty”." },
  "search.products": { es: "Cafés", en: "Coffees" },
  "search.origins": { es: "Orígenes", en: "Origins" },
  "search.journal": { es: "Journal", en: "Journal" },
  "footer.newsletter": { es: "Historias de origen, cada mes.", en: "Stories of origin, every month." },
  "footer.newsletterCta": { es: "Suscribirme", en: "Subscribe" },
  "footer.rights": { es: "Todos los derechos reservados.", en: "All rights reserved." },
  "footer.explore": { es: "Explorar", en: "Explore" },
  "footer.company": { es: "Compañía", en: "Company" },
  "footer.trade": { es: "Comercio internacional", en: "International trade" },
  "common.cop": { es: "COP", en: "COP" },
  "common.demo": { es: "Demostración", en: "Demo" },
  "common.reference": { es: "Precio de referencia", en: "Reference price" },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  l: (es: string, en: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const saved = window.localStorage.getItem("444-locale") as Locale | null;
    if (saved === "es" || saved === "en") setLocaleState(saved);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("444-locale", next);
    document.documentElement.lang = next;
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key) => dict[key]?.[locale] ?? key,
      l: (es, en) => (locale === "en" ? en : es),
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
