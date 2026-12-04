"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Globe2,
  Command,
} from "lucide-react";
import { Logo } from "@/components/emblem";
import { useLocale } from "@/lib/i18n";
import { useMoney, CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { useCommerce } from "@/lib/commerce";
import { products } from "@/data/products";
import { regions } from "@/data/origin";
import { journalPosts } from "@/data/journal";
import { exportProducts } from "@/data/export";
import { cn } from "@/lib/utils";

type NavChild = { label: string; href: string; desc?: string };

export function SiteHeader() {
  const { t, l, locale, setLocale } = useLocale();
  const { currency, setCurrency } = useMoney();
  const { cartCount, setCartOpen } = useCommerce();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openNav, setOpenNav] = useState<string | null>(null);
  const currentHref = useCurrentHref();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setOpenNav(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  const nav: Array<{ label: string; href: string; children?: NavChild[] }> = [
    { label: t("nav.history"), href: "/historia" },
    {
      label: t("nav.coffees"),
      href: "/cafes",
      children: [
        { label: l("Catálogo completo", "Full catalogue"), href: "/cafes", desc: l("Ocho cafés, seis orígenes", "Eight coffees, six origins") },
        { label: l("Ediciones especiales", "Special editions"), href: "/cafes?familia=edicion", desc: l("Microlotes numerados", "Numbered microlots") },
        { label: l("Café molido", "Ground coffee"), href: "/cafes?familia=molido", desc: l("Para tu método de cada día", "For your everyday method") },
        { label: l("Empresas y oficinas", "Business & offices"), href: "/cafes?familia=empresas", desc: l("Suministro recurrente", "Recurring supply") },
      ],
    },
    {
      label: t("nav.origin"),
      href: "/origen",
      children: [
        { label: l("Regiones", "Regions"), href: "/origen", desc: l("Seis territorios cafeteros", "Six coffee territories") },
        { label: l("Productores y fincas", "Producers & farms"), href: "/origen#productores", desc: l("Las personas detrás del café", "The people behind the coffee") },
        { label: t("nav.traceability"), href: "/trazabilidad", desc: l("Consulta un lote por código", "Look up a lot by code") },
      ],
    },
    { label: t("nav.process"), href: "/proceso" },
    { label: t("nav.quality"), href: "/calidad" },
    {
      label: t("nav.trade"),
      href: "/exportacion",
      children: [
        { label: l("Portal internacional", "International portal"), href: "/exportacion", desc: l("Oferta exportable y capacidades", "Export offer and capabilities") },
        { label: l("Catálogo de exportación", "Export catalogue"), href: "/exportacion/catalogo", desc: l("Verde, tostado, microlotes", "Green, roasted, microlots") },
        { label: t("cta.quote"), href: "/exportacion/cotizacion", desc: l("RFQ en cuatro pasos", "RFQ in four steps") },
        { label: l("Calculadora comercial", "Trade calculator"), href: "/exportacion/calculadora", desc: l("Costos y márgenes", "Costs and margins") },
        { label: l("Distribuidores", "Wholesale"), href: "/distribuidores", desc: l("Portal B2B y muestras", "B2B portal and samples") },
      ],
    },
    { label: t("nav.journal"), href: "/journal" },
  ];

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-bronze-500 focus:px-4 focus:py-2 focus:text-espresso-950"
      >
        Saltar al contenido
      </a>

      {/* utility bar */}
      <div className="relative z-40 hidden border-b border-ivory-100/10 bg-espresso-950 text-ivory-300 md:block">
        <div className="container-x flex h-9 items-center justify-between text-[10.5px] uppercase tracking-[0.12em]">
          <p className="flex items-center gap-3 text-ivory-200/85">
            <span className="inline-block h-1 w-1 rounded-full bg-bronze-400" />
            {l("Envíos nacionales · Exportación a 8 mercados objetivo", "National shipping · Exporting to 8 target markets")}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/trazabilidad" className="transition-colors hover:text-bronze-300">
              {t("nav.traceability")}
            </Link>
            <Link href="/admin" className="transition-colors hover:text-bronze-300">
              {t("nav.admin")}
            </Link>
            <span className="h-3 w-px bg-ivory-100/15" />
            <div className="flex items-center gap-2">
              <Globe2 size={11} className="text-bronze-400" />
              <div className="flex items-center gap-1">
                {(["es", "en"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    className={cn(
                      "px-1 transition-colors",
                      locale === code ? "text-bronze-300" : "text-ivory-300/50 hover:text-ivory-100",
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-1.5">
              <span className="sr-only">{t("label.currency")}</span>
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
                className="cursor-pointer appearance-none bg-transparent pr-3 text-[10.5px] uppercase tracking-[0.12em] text-ivory-200/85 outline-none transition-colors hover:text-bronze-300"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code} className="bg-espresso-900 text-ivory-100">
                    {code}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* main header */}
      <header className="sticky top-0 z-50 border-b border-ivory-100/10 bg-espresso-900/95 backdrop-blur-md">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegación principal">
            {nav.map((item) => {
              const isOpen = openNav === item.href;
              return (
                <div
                  key={item.href}
                  className="group relative"
                  onMouseEnter={() => setOpenNav(item.children ? item.href : null)}
                  onMouseLeave={() => setOpenNav(null)}
                >
                  <Link
                    href={item.href}
                    aria-expanded={item.children ? isOpen : undefined}
                    aria-haspopup={item.children ? "menu" : undefined}
                    onClick={() => setOpenNav(null)}
                    className="flex items-center gap-1 py-6 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-ivory-100/90 transition-colors hover:text-bronze-300"
                  >
                    {item.label}
                    {item.children ? (
                      <ChevronDown
                        size={10}
                        className={cn("opacity-50 transition-transform duration-300", isOpen && "rotate-180")}
                      />
                    ) : null}
                  </Link>
                  {item.children ? (
                    <div
                      className={cn(
                        "absolute left-1/2 top-full w-[320px] -translate-x-1/2 border border-ivory-100/10 bg-espresso-900 p-2 shadow-2xl transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                        isOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
                      )}
                    >
                      {item.children.map((child) => {
                        const active = isActiveHref(child.href, currentHref);
                        return (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={() => setOpenNav(null)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "block border-b border-ivory-100/[0.06] px-4 py-3 last:border-0 transition-colors hover:bg-ivory-100/[0.04]",
                              active && "bg-ivory-100/[0.05] shadow-[inset_2px_0_0_0_theme(colors.bronze.400)]",
                            )}
                          >
                            <span
                              className={cn(
                                "flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]",
                                active ? "text-bronze-300" : "text-ivory-100",
                              )}
                            >
                              {child.label}
                              <ArrowRight
                                size={11}
                                className={cn(
                                  "text-bronze-400 transition-opacity",
                                  active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                                )}
                              />
                            </span>
                            {child.desc ? (
                              <span className="mt-1 block text-[12.5px] leading-snug normal-case tracking-normal text-ivory-200/75">
                                {child.desc}
                              </span>
                            ) : null}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t("nav.search")}
              className="flex h-10 w-10 items-center justify-center text-ivory-200/80 transition-colors hover:text-bronze-300"
            >
              <Search size={17} />
            </button>
            <Link
              href="/cuenta"
              aria-label={t("nav.account")}
              className="hidden h-10 w-10 items-center justify-center text-ivory-200/80 transition-colors hover:text-bronze-300 sm:flex"
            >
              <User size={17} />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`${t("nav.cart")} (${cartCount})`}
              className="relative flex h-10 items-center justify-center gap-2 px-2 text-ivory-200/80 transition-colors hover:text-bronze-300"
            >
              <ShoppingBag size={17} />
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] lg:inline">{cartCount}</span>
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze-500 px-1 text-[8px] font-bold text-espresso-950 lg:hidden">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("nav.menu")}
              className="flex h-10 w-10 items-center justify-center text-ivory-200/80 transition-colors hover:text-bronze-300 xl:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} nav={nav} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function MobileMenu({
  open,
  onClose,
  nav,
}: {
  open: boolean;
  onClose: () => void;
  nav: Array<{ label: string; href: string; children?: NavChild[] }>;
}) {
  const { locale, setLocale } = useLocale();
  const { currency, setCurrency } = useMoney();
  const currentHref = useCurrentHref();

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] flex flex-col bg-espresso-950 transition-all duration-300 xl:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div className="container-x flex h-[72px] shrink-0 items-center justify-between border-b border-ivory-100/10">
        <Logo onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="flex h-10 w-10 items-center justify-center text-ivory-200"
        >
          <X size={22} />
        </button>
      </div>
      <div className="container-x flex-1 overflow-y-auto py-8">
        <nav className="space-y-1">
          {nav.map((item) => (
            <div key={item.href} className="border-b border-ivory-100/[0.07] py-2">
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-2 font-serif text-3xl text-ivory-100"
              >
                {item.label}
                <ArrowRight size={16} className="text-bronze-400" />
              </Link>
              {item.children ? (
                <div className="grid gap-1 pb-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href + child.label}
                      href={child.href}
                      onClick={onClose}
                      aria-current={isActiveHref(child.href, currentHref) ? "page" : undefined}
                      className={cn(
                        "block py-1.5 text-[12px] uppercase tracking-[0.12em] transition-colors",
                        isActiveHref(child.href, currentHref)
                          ? "text-bronze-300"
                          : "text-ivory-200/80 hover:text-ivory-100",
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="mt-8 grid gap-4">
          <Link href="/cuenta" onClick={onClose} className="btn-outline-light">
            {locale === "en" ? "My account" : "Mi cuenta"}
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory-100/10 pt-6">
            <div className="flex gap-2">
              {(["es", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    "border px-3 py-1.5 text-[9px] uppercase tracking-[0.16em]",
                    locale === code ? "border-bronze-400 text-bronze-300" : "border-ivory-100/15 text-ivory-300/60",
                  )}
                >
                  {code}
                </button>
              ))}
            </div>
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
              className="field-dark w-auto py-1.5 text-[10px]"
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { l } = useLocale();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) {
      return {
        products: products.slice(0, 3),
        regions: regions.slice(0, 3),
        journal: journalPosts.slice(0, 2),
        trading: [] as typeof exportProducts,
      };
    }
    const match = (text: string) => text.toLowerCase().includes(q);
    return {
      products: products.filter((p) =>
        [p.name, p.familyLabel, p.origin.region, p.origin.farm, ...p.notes].some(match),
      ),
      regions: regions.filter((r) => [r.name, r.tagline, r.description].some(match)),
      journal: journalPosts.filter((p) => [p.title, p.category, p.excerpt].some(match)),
      trading: exportProducts.filter((p) => [p.name, p.type, p.code].some(match)),
    };
  }, [query]);

  const total =
    results.products.length + results.regions.length + results.journal.length + results.trading.length;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90] transition-all duration-200",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Buscador"
    >
      <div className="absolute inset-0 bg-espresso-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="container-x relative pt-24 sm:pt-32">
        <div className="mx-auto max-w-2xl border border-ivory-100/15 bg-espresso-900 shadow-2xl">
          <div className="flex items-center gap-3 border-b border-ivory-100/10 px-5">
            <Search size={18} className="shrink-0 text-bronze-400" />
            <input
              autoFocus={open}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={l("Café, región, artículo…", "Coffee, region, article…")}
              className="w-full bg-transparent py-4 text-sm text-ivory-100 outline-none placeholder:text-ivory-300/35"
            />
            <button type="button" onClick={onClose} aria-label="Cerrar" className="text-ivory-300/50 hover:text-ivory-100">
              <X size={17} />
            </button>
          </div>
          <div className="max-h-[58vh] overflow-y-auto p-3">
            {results.products.length > 0 ? (
              <ResultGroup title={l("Cafés", "Coffees")}>
                {results.products.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/cafes/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 px-3 py-2.5 transition-colors hover:bg-ivory-100/[0.05]"
                  >
                    <span>
                      <span className="block text-[11px] font-medium text-ivory-100">{product.name}</span>
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.12em] text-ivory-300/40">
                        {product.origin.region} · {product.familyLabel}
                      </span>
                    </span>
                    <span className="font-serif text-sm text-bronze-300">{product.score} pts</span>
                  </Link>
                ))}
              </ResultGroup>
            ) : null}
            {results.regions.length > 0 ? (
              <ResultGroup title={l("Orígenes", "Origins")}>
                {results.regions.map((region) => (
                  <Link
                    key={region.slug}
                    href={`/origen/${region.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 px-3 py-2.5 transition-colors hover:bg-ivory-100/[0.05]"
                  >
                    <span className="text-[11px] text-ivory-100">{region.name}</span>
                    <span className="text-[10px] text-ivory-300/40">{region.altitude}</span>
                  </Link>
                ))}
              </ResultGroup>
            ) : null}
            {results.trading.length > 0 ? (
              <ResultGroup title={l("Exportación", "Export")}>
                {results.trading.map((item) => (
                  <Link
                    key={item.code}
                    href="/exportacion/catalogo"
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 px-3 py-2.5 transition-colors hover:bg-ivory-100/[0.05]"
                  >
                    <span className="text-[11px] text-ivory-100">{item.name}</span>
                    <span className="text-[10px] text-ivory-300/40">MOQ {item.moq}</span>
                  </Link>
                ))}
              </ResultGroup>
            ) : null}
            {results.journal.length > 0 ? (
              <ResultGroup title="Journal">
                {results.journal.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/journal/${post.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 px-3 py-2.5 transition-colors hover:bg-ivory-100/[0.05]"
                  >
                    <span className="text-[11px] text-ivory-100">{post.title}</span>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ivory-300/40">{post.category}</span>
                  </Link>
                ))}
              </ResultGroup>
            ) : null}
            {query.length >= 2 && total === 0 ? (
              <p className="px-3 py-10 text-center text-xs text-ivory-300/50">
                {l("Sin resultados. Prueba con «Huila» o «especialidad».", "No results. Try “Huila” or “specialty”.")}
              </p>
            ) : null}
          </div>
          <div className="flex items-center justify-between border-t border-ivory-100/10 px-5 py-3 text-[9px] uppercase tracking-[0.16em] text-ivory-300/35">
            <span className="flex items-center gap-2">
              <Command size={11} /> K
              <span className="normal-case tracking-normal">{l("para buscar en cualquier momento", "to search anytime")}</span>
            </span>
            <span>{total} {l("resultados", "results")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-2">
      <p className="px-3 pb-1 pt-2 text-[8px] font-semibold uppercase tracking-[0.24em] text-bronze-400/70">{title}</p>
      {children}
    </div>
  );
}

function useCurrentHref() {
  const pathname = usePathname();
  const [href, setHref] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname + window.location.search : pathname,
  );

  useEffect(() => {
    const sync = () => setHref(window.location.pathname + window.location.search);
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [pathname]);

  return href;
}

function isActiveHref(href: string, current: string) {
  const [targetPath, targetSearch = ""] = href.split("?");
  const [currentPath, currentSearch = ""] = current.split("?");
  if (targetPath !== currentPath) return false;
  const targetParams = new URLSearchParams(targetSearch);
  const currentParams = new URLSearchParams(currentSearch);

  if ([...targetParams.keys()].length === 0) {
    return [...currentParams.keys()].length === 0;
  }

  return [...targetParams.entries()].every(([key, value]) => currentParams.get(key) === value);
}
