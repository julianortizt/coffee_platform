"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  FileText,
  Info,
  LayoutDashboard,
  LogOut,
  Package,
  PackageSearch,
  Pause,
  Play,
  ReceiptText,
  Repeat,
  RotateCcw,
  ShieldCheck,
  SkipForward,
  Truck,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Artwork } from "@/components/artwork";
import { BagPack } from "@/components/bag-pack";
import { Emblem } from "@/components/emblem";
import { Price } from "@/components/price";
import { Reveal } from "@/components/reveal";
import { Breadcrumbs, Button, Eyebrow, Tag, TextLink } from "@/components/ui";
import { InputField } from "@/components/commerce/checkout/fields";
import {
  useCommerce,
  type Account,
  type CartItem,
  type Order,
  type QuoteRequest,
  type SubscriptionFrequency,
} from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import { cn, formatDate } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ORDER_STAGES: Array<Order["status"]> = [
  "Confirmado",
  "En preparación",
  "En camino",
  "Entregado",
];

const orderStatusCopy: Record<Order["status"], { es: string; en: string }> = {
  Confirmado: { es: "Confirmado", en: "Confirmed" },
  "En preparación": { es: "En preparación", en: "Preparing" },
  "En camino": { es: "En camino", en: "On the way" },
  Entregado: { es: "Entregado", en: "Delivered" },
};

const subscriptionCopy: Record<SubscriptionFrequency, { es: string; en: string }> = {
  none: { es: "Compra única", en: "One-time purchase" },
  monthly: { es: "Suscripción mensual", en: "Monthly subscription" },
  biweekly: { es: "Suscripción quincenal", en: "Fortnightly subscription" },
};

type TabId = "resumen" | "pedidos" | "suscripciones" | "cotizaciones" | "perfil" | "facturacion";

type ProfileDraft = { name: string; phone: string; company: string };

type SubscriptionRow = {
  key: string;
  item: CartItem;
  orderId: string;
  startedAt: string;
};

type SubscriptionStatus = { paused?: boolean; skipped?: boolean };

function nameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "";
  const words = local.replace(/[._-]+/g, " ").trim();
  if (!words) return "Cliente 444";
  return words
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function dateLocale(locale: "es" | "en") {
  return locale === "en" ? "en-US" : "es-CO";
}

function getNextDelivery(
  isoDate: string,
  frequency: SubscriptionFrequency,
  skipped: boolean,
) {
  const intervalDays = frequency === "biweekly" ? 14 : 30;
  const base = new Date(isoDate).getTime();
  const days = intervalDays * (skipped ? 2 : 1);
  return new Date(base + days * 86400000).toISOString();
}

export function AccountView() {
  const { account, hydrated } = useCommerce();

  if (!hydrated) return <AccountSkeleton />;
  if (!account) return <AuthView />;
  return <AccountPortal account={account} />;
}

function AuthView() {
  const { login } = useCommerce();
  const { l } = useLocale();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [b2b, setB2b] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", company: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const benefits: Array<{ icon: LucideIcon; es: string; en: string; dEs: string; dEn: string }> = [
    {
      icon: PackageSearch,
      es: "Pedidos y lotes",
      en: "Orders and lots",
      dEs: "Historial, estado y trazabilidad de cada compra.",
      dEn: "History, status and traceability for every purchase.",
    },
    {
      icon: Repeat,
      es: "Suscripciones flexibles",
      en: "Flexible subscriptions",
      dEs: "Pausa, omite o retoma tu café cuando quieras.",
      dEn: "Pause, skip or resume your coffee whenever you like.",
    },
    {
      icon: FileText,
      es: "Cotizaciones y facturación",
      en: "Quotes and billing",
      dEs: "Documentos y solicitudes B2B en un solo lugar.",
      dEn: "B2B documents and requests in one place.",
    },
    {
      icon: ShieldCheck,
      es: "Datos en tu navegador",
      en: "Data in your browser",
      dEs: "Entorno demo: nada se envía a un servidor.",
      dEn: "Demo environment: nothing is sent to a server.",
    },
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};

    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = l("Escribe un correo electrónico válido.", "Enter a valid email address.");
    }
    if (form.password.length < 6) {
      next.password = l("La contraseña debe tener al menos 6 caracteres.", "Password must be at least 6 characters.");
    }
    if (mode === "register" && form.name.trim().length < 2) {
      next.name = l("Escribe tu nombre.", "Please enter your name.");
    }
    if (b2b && form.company.trim().length < 2) {
      next.company = l("Escribe el nombre de tu empresa.", "Enter your company name.");
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    login({
      name: form.name.trim() || nameFromEmail(form.email),
      email: form.email.trim(),
      type: b2b ? "b2b" : "b2c",
      company: b2b ? form.company.trim() : undefined,
    });
  };

  return (
    <section className="bg-ivory-100">
      <div className="container-x py-10 sm:py-14 lg:py-16">
        <Reveal>
          <div className="grid overflow-hidden border border-espresso-900/10 bg-ivory-50 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative isolate overflow-hidden bg-espresso-900 p-7 text-ivory-100 sm:p-10 lg:p-12">
              <Artwork variant="interior" className="absolute inset-0 opacity-35" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/75 to-espresso-950/35" />
              <div className="relative flex h-full flex-col">
                <Breadcrumbs items={[{ label: l("Mi cuenta", "My account") }]} />
                <div className="flex items-center gap-4">
                  <Emblem className="h-12 w-12" />
                  <div>
                    <p className="eyebrow-light">{l("Cuenta 444", "444 account")}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-ivory-300/45">
                      {l("Café con memoria", "Coffee with memory")}
                    </p>
                  </div>
                </div>
                <h1 className="display mt-7 max-w-md text-4xl sm:text-5xl lg:text-[3.4rem]">
                  {l("Tu café, tu historial, tu origen.", "Your coffee, your history, your origin.")}
                </h1>
                <p className="lead-light mt-5 max-w-md text-sm sm:text-base">
                  {l(
                    "Un solo lugar para seguir tus pedidos, gestionar suscripciones y mantener tus cotizaciones a la mano.",
                    "One place to follow your orders, manage subscriptions and keep your quotes close.",
                  )}
                </p>
                <ul className="mt-8 space-y-4 border-t border-ivory-100/12 pt-7">
                  {benefits.map((benefit) => {
                    const Icon = benefit.icon;
                    return (
                      <li key={benefit.es} className="flex gap-3.5">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-bronze-500/30 text-bronze-300">
                          <Icon size={14} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-100">
                            {l(benefit.es, benefit.en)}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-ivory-300/55">
                            {l(benefit.dEs, benefit.dEn)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto pt-9">
                  <div className="border-t border-ivory-100/12 pt-5">
                    <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-bronze-300">
                      <Building2 size={12} aria-hidden="true" />
                      {l("Programa B2B", "B2B programme")}
                    </p>
                    <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-ivory-300/55">
                      {l(
                        "Compra para tu cafetería, hotel u oficina con precios por volumen y facturación.",
                        "Buy for your café, hotel or office with volume pricing and invoicing.",
                      )}
                    </p>
                    <TextLink href="/distribuidores" tone="light" className="mt-4">
                      {l("Portal de distribuidores", "Wholesale portal")}
                    </TextLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <div className="flex gap-7 border-b border-espresso-900/10">
                {(["login", "register"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setMode(tab);
                      setErrors({});
                    }}
                    className={cn(
                      "relative pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                      mode === tab ? "text-bronze-700" : "text-espresso-500/55 hover:text-espresso-800",
                    )}
                  >
                    {tab === "login" ? l("Ingresar", "Sign in") : l("Crear cuenta", "Create account")}
                    {mode === tab ? <span className="absolute inset-x-0 -bottom-px h-px bg-bronze-500" /> : null}
                  </button>
                ))}
              </div>

              <div className="mt-7">
                <h2 className="font-serif text-3xl leading-tight text-espresso-800">
                  {mode === "login"
                    ? l("Bienvenido de nuevo", "Welcome back")
                    : l("Crea tu cuenta 444", "Create your 444 account")}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-espresso-600/75">
                  {mode === "login"
                    ? l(
                        "Ingresa con cualquier correo y contraseña de demostración para recuperar tu espacio.",
                        "Sign in with any demo email and password to return to your space.",
                      )
                    : l(
                        "Guarda tus pedidos y preferencias en este navegador. Sin correos de verificación.",
                        "Save your orders and preferences in this browser. No verification emails.",
                      )}
                </p>
              </div>

              <form onSubmit={submit} noValidate className="mt-7">
                <div className="grid gap-4">
                  {mode === "register" ? (
                    <InputField
                      id="account-name"
                      label={l("Nombre completo", "Full name")}
                      value={form.name}
                      onChange={(value) => {
                        setForm((previous) => ({ ...previous, name: value }));
                        setErrors((previous) => ({ ...previous, name: "" }));
                      }}
                      error={errors.name}
                      autoComplete="name"
                      placeholder={l("María Fernanda Gómez", "María Fernanda Gómez")}
                      required
                    />
                  ) : null}
                  <InputField
                    id="account-email"
                    label={l("Correo electrónico", "Email address")}
                    type="email"
                    value={form.email}
                    onChange={(value) => {
                      setForm((previous) => ({ ...previous, email: value }));
                      setErrors((previous) => ({ ...previous, email: "" }));
                    }}
                    error={errors.email}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="nombre@correo.com"
                    required
                  />
                  <InputField
                    id="account-password"
                    label={l("Contraseña", "Password")}
                    type="password"
                    value={form.password}
                    onChange={(value) => {
                      setForm((previous) => ({ ...previous, password: value }));
                      setErrors((previous) => ({ ...previous, password: "" }));
                    }}
                    error={errors.password}
                    hint={l("Demo: mínimo 6 caracteres. No se valida ninguna credencial.", "Demo: 6 characters minimum. No credential is validated.")}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder="••••••"
                    required
                  />
                </div>

                <label className="mt-5 flex cursor-pointer items-start gap-3 border border-espresso-900/10 bg-ivory-100/50 p-4">
                  <input
                    type="checkbox"
                    checked={b2b}
                    onChange={(event) => {
                      setB2b(event.target.checked);
                      setErrors((previous) => ({ ...previous, company: "" }));
                    }}
                    className="checkbox mt-0.5"
                  />
                  <span>
                    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-800">
                      <Building2 size={12} className="text-bronze-600" aria-hidden="true" />
                      {l("Soy comprador B2B", "I am a B2B buyer")}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-espresso-500/70">
                      {l(
                        "Activa el perfil de empresa para precios por volumen, facturación y cotizaciones.",
                        "Enable a company profile for volume pricing, invoicing and quotes.",
                      )}
                    </span>
                  </span>
                </label>

                {b2b ? (
                  <InputField
                    id="account-company"
                    label={l("Empresa", "Company")}
                    value={form.company}
                    onChange={(value) => {
                      setForm((previous) => ({ ...previous, company: value }));
                      setErrors((previous) => ({ ...previous, company: "" }));
                    }}
                    error={errors.company}
                    autoComplete="organization"
                    placeholder={l("Nombre de tu empresa", "Your company name")}
                    required
                    className="mt-4"
                  />
                ) : null}

                <button type="submit" className="btn-primary mt-6 w-full">
                  <span>
                    {mode === "login" ? l("Ingresar a mi cuenta", "Sign in to my account") : l("Crear mi cuenta", "Create my account")}
                  </span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </form>

              <div className="mt-6 flex items-start gap-2.5 border-t border-espresso-900/10 pt-5">
                <Info size={13} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                <p className="text-[10px] leading-relaxed text-espresso-500/60">
                  {l(
                    "Demostración: no hay autenticación real. Tu cuenta se guarda solo en este navegador y puedes borrarla cerrando sesión.",
                    "Demo: there is no real authentication. Your account is stored only in this browser and you can clear it by signing out.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AccountPortal({ account }: { account: Account }) {
  const { orders, quotes, logout, login } = useCommerce();
  const { l } = useLocale();
  const [activeTab, setActiveTab] = useState<TabId>("resumen");
  const [subscriptionState, setSubscriptionState] = useState<Record<string, SubscriptionStatus>>({});
  const [profile, setProfile] = useState<ProfileDraft>({
    name: account.name,
    phone: account.phone ?? "",
    company: account.company ?? "",
  });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 3200);
    return () => window.clearTimeout(timer);
  }, [saved]);

  const subscriptions = useMemo<SubscriptionRow[]>(() => {
    const map = new Map<string, SubscriptionRow>();
    orders.forEach((order) => {
      order.items.forEach((item) => {
        if (item.subscription === "none") return;
        if (!map.has(item.key)) {
          map.set(item.key, {
            key: item.key,
            item,
            orderId: order.id,
            startedAt: order.createdAt,
          });
        }
      });
    });
    return Array.from(map.values());
  }, [orders]);

  const savingsCOP = Math.round(
    orders.reduce(
      (orderSum, order) =>
        orderSum +
        order.items
          .filter((item) => item.subscription !== "none")
          .reduce((itemSum, item) => itemSum + item.unitPriceCOP * item.qty, 0),
      0,
    ) * 0.1,
  );

  const firstName = account.name.trim().split(/\s+/)[0] || account.name;

  const tabs: Array<{ id: TabId; es: string; en: string; icon: LucideIcon; count?: number }> = [
    { id: "resumen", es: "Resumen", en: "Overview", icon: LayoutDashboard },
    { id: "pedidos", es: "Pedidos", en: "Orders", icon: Package, count: orders.length },
    { id: "suscripciones", es: "Suscripciones", en: "Subscriptions", icon: Repeat, count: subscriptions.length },
    { id: "cotizaciones", es: "Cotizaciones", en: "Quotes", icon: FileText, count: quotes.length },
    { id: "perfil", es: "Perfil", en: "Profile", icon: UserRound },
    { id: "facturacion", es: "Facturación", en: "Billing", icon: ReceiptText },
  ];

  const updateProfile = (field: keyof ProfileDraft, value: string) => {
    setProfile((previous) => ({ ...previous, [field]: value }));
    setProfileErrors((previous) => ({ ...previous, [field]: "" }));
  };

  const submitProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};

    if (profile.name.trim().length < 2) {
      next.name = l("Escribe tu nombre completo.", "Please enter your full name.");
    }
    if (profile.phone.trim() && profile.phone.replace(/\D/g, "").length < 7) {
      next.phone = l("Escribe un teléfono válido.", "Enter a valid phone number.");
    }
    if (account.type === "b2b" && profile.company.trim().length < 2) {
      next.company = l("Escribe el nombre de tu empresa.", "Enter your company name.");
    }

    setProfileErrors(next);
    if (Object.keys(next).length > 0) return;

    login({
      ...account,
      name: profile.name.trim(),
      phone: profile.phone.trim() || undefined,
      company: account.type === "b2b" ? profile.company.trim() : account.company,
    });
    setSaved(true);
  };

  const toggleSubscription = (key: string, field: "paused" | "skipped") => {
    setSubscriptionState((previous) => {
      const current = previous[key] ?? {};
      return { ...previous, [key]: { ...current, [field]: !current[field] } };
    });
  };

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
        <Artwork variant="cupping" className="absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/90 to-espresso-950/40" />
        <div className="container-x relative z-10 py-10 sm:py-14">
          <Breadcrumbs items={[{ label: l("Mi cuenta", "My account") }]} />
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow tone="light">{l("Mi cuenta", "My account")}</Eyebrow>
              <h1 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">
                {l(`Hola, ${firstName}`, `Hello, ${firstName}`)}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Tag tone="light">
                  <Building2 size={11} aria-hidden="true" />
                  {account.type === "b2b" ? l("Comprador B2B", "B2B buyer") : l("Cliente 444", "444 customer")}
                </Tag>
                <span className="text-[11px] text-ivory-300/60">{account.email}</span>
              </div>
            </div>
            <button type="button" onClick={logout} className="btn-outline-light btn-sm self-start md:self-auto">
              <LogOut size={13} aria-hidden="true" />
              {l("Cerrar sesión", "Sign out")}
            </button>
          </div>
        </div>
      </section>

      <section className="container-x py-9 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12">
          <aside className="h-fit lg:sticky lg:top-24">
            <nav
              aria-label={l("Secciones de la cuenta", "Account sections")}
              className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex shrink-0 items-center gap-3 border-b-2 px-4 py-3 text-left transition-colors lg:border-b-0 lg:border-l-2",
                      active
                        ? "border-bronze-500 bg-ivory-50 text-espresso-800"
                        : "border-transparent text-espresso-500/65 hover:bg-ivory-50/60 hover:text-espresso-800",
                    )}
                  >
                    <Icon size={15} className={active ? "text-bronze-700" : "text-espresso-500/45"} aria-hidden="true" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                      {l(tab.es, tab.en)}
                    </span>
                    {tab.count ? (
                      <span
                        className={cn(
                          "ml-auto min-w-5 border px-1.5 py-0.5 text-center text-[8px] tabular-nums",
                          active ? "border-bronze-500/40 text-bronze-700" : "border-espresso-900/10 text-espresso-500/50",
                        )}
                      >
                        {tab.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 hidden space-y-4 lg:block">
              <DemoNotice />
              {account.type === "b2c" ? <B2BUpsellCard /> : null}
            </div>
          </aside>

          <div className="min-w-0">
            {activeTab === "resumen" ? (
              <SummaryPanel
                account={account}
                orders={orders}
                quotes={quotes}
                subscriptions={subscriptions}
                subscriptionState={subscriptionState}
                savingsCOP={savingsCOP}
                onNavigate={setActiveTab}
              />
            ) : null}
            {activeTab === "pedidos" ? <OrdersPanel orders={orders} /> : null}
            {activeTab === "suscripciones" ? (
              <SubscriptionsPanel
                subscriptions={subscriptions}
                subscriptionState={subscriptionState}
                onToggle={toggleSubscription}
              />
            ) : null}
            {activeTab === "cotizaciones" ? <QuotesPanel quotes={quotes} /> : null}
            {activeTab === "perfil" ? (
              <ProfilePanel
                account={account}
                profile={profile}
                errors={profileErrors}
                saved={saved}
                onChange={updateProfile}
                onSubmit={submitProfile}
              />
            ) : null}
            {activeTab === "facturacion" ? <BillingPanel orders={orders} account={account} /> : null}

            <div className="mt-8 space-y-4 lg:hidden">
              {account.type === "b2c" ? <B2BUpsellCard /> : null}
              <DemoNotice />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SummaryPanel({
  account,
  orders,
  quotes,
  subscriptions,
  subscriptionState,
  savingsCOP,
  onNavigate,
}: {
  account: Account;
  orders: Order[];
  quotes: QuoteRequest[];
  subscriptions: SubscriptionRow[];
  subscriptionState: Record<string, SubscriptionStatus>;
  savingsCOP: number;
  onNavigate: (tab: TabId) => void;
}) {
  const { l, locale } = useLocale();
  const latestOrder = orders[0];
  const nextSubscription = subscriptions[0];
  const nextStatus = nextSubscription ? subscriptionState[nextSubscription.key] : undefined;
  const nextDelivery = nextSubscription
    ? getNextDelivery(
        nextSubscription.startedAt,
        nextSubscription.item.subscription,
        Boolean(nextStatus?.skipped),
      )
    : null;

  const stats: Array<{ tab: TabId; value: string; es: string; en: string; icon: LucideIcon }> = [
    { tab: "pedidos", value: String(orders.length).padStart(2, "0"), es: "Pedidos", en: "Orders", icon: Package },
    {
      tab: "suscripciones",
      value: String(subscriptions.length).padStart(2, "0"),
      es: "Suscripciones",
      en: "Subscriptions",
      icon: Repeat,
    },
    { tab: "cotizaciones", value: String(quotes.length).padStart(2, "0"), es: "Cotizaciones", en: "Quotes", icon: FileText },
  ];

  return (
    <div>
      <PanelHeading
        eyebrow={l("Resumen", "Overview")}
        title={l("Tu cuenta, de un vistazo", "Your account at a glance")}
        intro={l(
          "Pedidos, entregas y documentos en un solo lugar. Todo se guarda en este navegador.",
          "Orders, deliveries and documents in one place. Everything is stored in this browser.",
        )}
        badge={account.type === "b2b" ? l("B2B", "B2B") : l("B2C", "B2C")}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.tab}
              type="button"
              onClick={() => onNavigate(stat.tab)}
              className="card group p-5 text-left transition-colors hover:border-bronze-500/40"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center border border-espresso-900/10 text-bronze-700">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-espresso-500/25 transition-colors group-hover:text-bronze-600"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 font-serif text-3xl leading-none text-espresso-800">{stat.value}</p>
              <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
                {l(stat.es, stat.en)}
              </p>
            </button>
          );
        })}
        <div className="card p-5">
          <span className="flex h-9 w-9 items-center justify-center border border-espresso-900/10 text-bronze-700">
            <Wallet size={15} aria-hidden="true" />
          </span>
          <Price amountCOP={savingsCOP} className="mt-4 block font-serif text-2xl leading-none text-espresso-800" />
          <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
            {l("Ahorro estimado", "Estimated savings")}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-espresso-500/50">
        {l(
          "Ahorro ilustrativo: 10 % sobre las líneas de suscripción de tus pedidos demo.",
          "Illustrative saving: 10% on subscription lines from your demo orders.",
        )}
      </p>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="card p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-espresso-900/10 pb-4">
            <div>
              <p className="eyebrow">{l("Último pedido", "Latest order")}</p>
              {latestOrder ? (
                <h3 className="mt-2 font-serif text-2xl leading-none text-espresso-800">{latestOrder.id}</h3>
              ) : (
                <h3 className="mt-2 font-serif text-2xl leading-none text-espresso-800">
                  {l("Todavía sin pedidos", "No orders yet")}
                </h3>
              )}
            </div>
            {latestOrder ? <Tag>{l(orderStatusCopy[latestOrder.status].es, orderStatusCopy[latestOrder.status].en)}</Tag> : null}
          </div>

          {latestOrder ? (
            <>
              <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">
                {formatDate(latestOrder.createdAt, dateLocale(locale))}
              </p>
              <ul className="mt-4 space-y-2">
                {latestOrder.items.slice(0, 3).map((item) => (
                  <li key={item.key} className="flex items-start justify-between gap-4 text-xs">
                    <span className="min-w-0 text-espresso-600/85">
                      <Link href={`/cafes/${item.slug}`} className="transition-colors hover:text-bronze-700">
                        {item.name}
                      </Link>
                      <span className="text-espresso-500/50"> · ×{item.qty}</span>
                    </span>
                    <Price amountCOP={item.unitPriceCOP * item.qty} className="shrink-0 text-espresso-700" />
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-end justify-between gap-4 border-t border-espresso-900/10 pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate("pedidos")}
                  className="link-underline"
                >
                  {l("Ver todos los pedidos", "View all orders")}
                </button>
                <div className="text-right">
                  <p className="text-[8px] uppercase tracking-[0.16em] text-espresso-500/50">{l("Total", "Total")}</p>
                  <Price amountCOP={latestOrder.totalCOP} className="font-serif text-xl text-espresso-800" />
                </div>
              </div>
            </>
          ) : (
            <div className="pt-5">
              <p className="max-w-md text-sm leading-relaxed text-espresso-600/75">
                {l(
                  "Cuando hagas tu primer pedido verás aquí su estado, sus cafés y el enlace a trazabilidad.",
                  "When you place your first order, you will see its status, coffees and traceability link here.",
                )}
              </p>
              <Button href="/cafes" variant="primary" size="sm" className="mt-5" icon={<ArrowRight size={13} />}>
                {l("Elegir mi primer café", "Choose my first coffee")}
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="card p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="eyebrow">{l("Próxima entrega", "Next delivery")}</p>
              <Truck size={15} className="text-bronze-600" aria-hidden="true" />
            </div>
            {nextSubscription && nextDelivery ? (
              <>
                <p className="mt-3 font-serif text-xl leading-tight text-espresso-800">
                  {nextStatus?.paused
                    ? l("Suscripción en pausa", "Subscription paused")
                    : formatDate(nextDelivery, dateLocale(locale))}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-espresso-500/55">
                  {l(
                    subscriptionCopy[nextSubscription.item.subscription].es,
                    subscriptionCopy[nextSubscription.item.subscription].en,
                  )}{" "}
                  · {nextSubscription.item.name}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("suscripciones")}
                  className="link-underline mt-5"
                >
                  {l("Gestionar suscripciones", "Manage subscriptions")}
                </button>
              </>
            ) : (
              <>
                <p className="mt-3 font-serif text-xl leading-tight text-espresso-800">
                  {l("Sin suscripciones activas", "No active subscriptions")}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-espresso-500/70">
                  {l(
                    "Elige un café y activa la entrega mensual o quincenal desde el carrito.",
                    "Choose a coffee and enable monthly or fortnightly delivery from the cart.",
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("suscripciones")}
                  className="link-underline mt-4"
                >
                  {l("Ver planes", "View plans")}
                </button>
              </>
            )}
          </div>

          <div className="card p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="eyebrow">{l("Perfil", "Profile")}</p>
              <UserRound size={15} className="text-bronze-600" aria-hidden="true" />
            </div>
            <p className="mt-3 font-serif text-xl leading-tight text-espresso-800">{account.name}</p>
            <p className="mt-1 text-[11px] text-espresso-500/65">{account.email}</p>
            {account.company ? (
              <p className="mt-1 text-[11px] text-espresso-500/65">{account.company}</p>
            ) : null}
            <button
              type="button"
              onClick={() => onNavigate("perfil")}
              className="link-underline mt-5"
            >
              {l("Editar perfil", "Edit profile")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrdersPanel({ orders }: { orders: Order[] }) {
  const { l } = useLocale();

  return (
    <div>
      <PanelHeading
        eyebrow={l("Pedidos", "Orders")}
        title={l("Tus pedidos", "Your orders")}
        intro={l(
          "Cada pedido conserva sus cafés, totales y el enlace para consultar la trazabilidad del lote.",
          "Every order keeps its coffees, totals and the link to check lot traceability.",
        )}
        badge={String(orders.length).padStart(2, "0")}
      />
      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyPanel
            icon={Package}
            title={l("Aún no hay pedidos", "No orders yet")}
            text={l(
              "Tu primer pedido aparecerá aquí con su estado y sus lotes. Mientras tanto, explora el catálogo.",
              "Your first order will appear here with its status and lots. In the meantime, explore the catalogue.",
            )}
            action={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const { l, locale } = useLocale();
  const currentStage = ORDER_STAGES.indexOf(order.status);

  return (
    <article className="card overflow-hidden">
      <div className="border-b border-espresso-900/10 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{l("Pedido", "Order")}</p>
            <h3 className="mt-1.5 font-serif text-2xl leading-none text-espresso-800">{order.id}</h3>
            <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">
              {formatDate(order.createdAt, dateLocale(locale))}
            </p>
          </div>
          <Tag>{l(orderStatusCopy[order.status].es, orderStatusCopy[order.status].en)}</Tag>
        </div>

        <ol className="mt-6 grid grid-cols-4 gap-2">
          {ORDER_STAGES.map((stage, index) => {
            const reached = index <= currentStage;
            return (
              <li key={stage} className="relative">
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border text-[8px] font-semibold",
                    reached
                      ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                      : "border-espresso-900/15 text-espresso-500/45",
                  )}
                >
                  {index < currentStage ? <Check size={11} aria-hidden="true" /> : index + 1}
                </span>
                {index < ORDER_STAGES.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-6 top-3 h-px w-[calc(100%-1.5rem)]",
                      index < currentStage ? "bg-bronze-500/60" : "bg-espresso-900/10",
                    )}
                  />
                ) : null}
                <span
                  className={cn(
                    "mt-2 block pr-1 text-[7px] uppercase leading-tight tracking-[0.1em] sm:text-[8px]",
                    reached ? "text-espresso-700" : "text-espresso-500/40",
                  )}
                >
                  {l(orderStatusCopy[stage].es, orderStatusCopy[stage].en)}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="p-5 sm:p-6">
        <ul className="divide-y divide-espresso-900/10">
          {order.items.map((item) => (
            <li key={item.key} className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0">
              <div className="min-w-0">
                <p className="text-xs text-espresso-700">
                  <Link href={`/cafes/${item.slug}`} className="transition-colors hover:text-bronze-700">
                    {item.name}
                  </Link>
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-espresso-500/55">
                  {item.weight} · {item.grind} · ×{item.qty}
                  {item.subscription !== "none"
                    ? ` · ${l(subscriptionCopy[item.subscription].es, subscriptionCopy[item.subscription].en)}`
                    : null}
                </p>
              </div>
              <Price amountCOP={item.unitPriceCOP * item.qty} className="text-xs text-espresso-700" />
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 border-t border-espresso-900/10 pt-4 sm:grid-cols-2">
          <div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
              {l("Entrega", "Delivery")}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-600/80">{order.customer.address}</p>
            <p className="text-[11px] text-espresso-500/65">{order.customer.city}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-espresso-500/50">
              {order.shippingMethod} · {order.payment}
            </p>
          </div>
          <dl className="space-y-1.5 text-xs sm:text-right">
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <dt className="text-espresso-500/60">{l("Subtotal", "Subtotal")}</dt>
              <dd>
                <Price amountCOP={order.subtotalCOP} className="text-espresso-700" />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <dt className="text-espresso-500/60">{l("Envío", "Shipping")}</dt>
              <dd>
                {order.shippingCOP === 0 ? (
                  <span className="text-[10px] uppercase tracking-[0.12em] text-forest-700">{l("Gratis", "Free")}</span>
                ) : (
                  <Price amountCOP={order.shippingCOP} className="text-espresso-700" />
                )}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-2 sm:justify-end">
              <dt className="text-[9px] uppercase tracking-[0.16em] text-espresso-600">{l("Total", "Total")}</dt>
              <dd>
                <Price amountCOP={order.totalCOP} className="font-serif text-lg text-espresso-800" />
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-espresso-900/10 pt-4">
          <TextLink href="/trazabilidad">{l("Ver trazabilidad del lote", "View lot traceability")}</TextLink>
          <Link
            href={`/cuenta?pedido=${order.id}`}
            className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/55 transition-colors hover:text-bronze-700"
          >
            {l("Referencia", "Reference")}: {order.id}
          </Link>
        </div>
      </div>
    </article>
  );
}

function SubscriptionsPanel({
  subscriptions,
  subscriptionState,
  onToggle,
}: {
  subscriptions: SubscriptionRow[];
  subscriptionState: Record<string, SubscriptionStatus>;
  onToggle: (key: string, field: "paused" | "skipped") => void;
}) {
  const { l, locale } = useLocale();

  return (
    <div>
      <PanelHeading
        eyebrow={l("Suscripciones", "Subscriptions")}
        title={l("Tu café, sin pensarlo", "Your coffee, on autopilot")}
        intro={l(
          "Pausa, omite o retoma entregas en esta demostración. Los cambios son locales y no generan cobros.",
          "Pause, skip or resume deliveries in this demo. Changes are local and do not create charges.",
        )}
        badge={String(subscriptions.length).padStart(2, "0")}
      />

      {subscriptions.length === 0 ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card p-7 sm:p-9">
            <p className="eyebrow">{l("Plan 444", "444 plan")}</p>
            <h3 className="display mt-3 text-3xl leading-tight text-espresso-800 sm:text-4xl">
              {l("Una entrega menos en tu lista.", "One less delivery on your list.")}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Elige tu café favorito y recíbelo cada mes o cada quince días. Puedes pausar, omitir o cambiar la frecuencia sin compromiso.",
                "Choose your favourite coffee and receive it monthly or fortnightly. Pause, skip or change frequency with no commitment.",
              )}
            </p>
            <ul className="mt-6 space-y-2.5 text-xs text-espresso-600/80">
              {[
                l("Frecuencia mensual o quincenal", "Monthly or fortnightly frequency"),
                l("Pausa y omisión cuando lo necesites", "Pause and skip whenever you need"),
                l("Mismo lote y fecha de tostión en cada envío", "Same lot and roast date in every delivery"),
                l("Seguimiento de cada entrega en tu cuenta", "Track every delivery in your account"),
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <Check size={13} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
            <Button href="/cafes" variant="primary" className="mt-7" icon={<ArrowRight size={14} />}>
              {l("Elegir mi café", "Choose my coffee")}
            </Button>
          </div>
          <div className="relative isolate min-h-[280px] overflow-hidden bg-espresso-900 text-ivory-100">
            <Artwork variant="beans" className="absolute inset-0 opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/55 to-espresso-950/15" />
            <div className="relative flex h-full flex-col justify-between p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-bronze-500/40 text-bronze-300">
                <Repeat size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow-light">{l("Próxima entrega", "Next delivery")}</p>
                <p className="mt-2 font-serif text-3xl leading-tight">
                  {l("El café llega antes de que se acabe.", "Coffee arrives before you run out.")}
                </p>
                <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-ivory-300/55">
                  {l(
                    "Activa la suscripción desde el carrito al elegir tu café.",
                    "Enable the subscription from the cart when choosing your coffee.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {subscriptions.map((row) => {
            const status = subscriptionState[row.key] ?? {};
            const nextDelivery = getNextDelivery(
              row.startedAt,
              row.item.subscription,
              Boolean(status.skipped),
            );
            return (
              <article key={row.key} className="card p-5 sm:p-6">
                <div className="flex gap-4 sm:gap-5">
                  <Link
                    href={`/cafes/${row.item.slug}`}
                    aria-label={row.item.name}
                    className="w-16 shrink-0 self-start bg-ivory-200/60 p-1.5 sm:w-20"
                  >
                    <BagPack
                      tone={row.item.tone}
                      name={row.item.name}
                      meta="Suscripción 444"
                      weight={row.item.weight}
                      size="sm"
                      className="[&>div:last-child]:hidden"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] uppercase tracking-[0.16em] text-bronze-700">
                          {l(
                            subscriptionCopy[row.item.subscription].es,
                            subscriptionCopy[row.item.subscription].en,
                          )}
                        </p>
                        <h3 className="mt-1 font-serif text-xl leading-tight text-espresso-800">
                          <Link href={`/cafes/${row.item.slug}`} className="transition-colors hover:text-bronze-700">
                            {row.item.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-espresso-500/55">
                          {row.item.weight} · {row.item.grind}
                        </p>
                      </div>
                      <Tag>
                        {status.paused
                          ? l("Pausada", "Paused")
                          : status.skipped
                            ? l("Próximo omitido", "Next skipped")
                            : l("Activa", "Active")}
                      </Tag>
                    </div>

                    <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-espresso-900/10 pt-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
                          {l("Próxima entrega", "Next delivery")}
                        </p>
                        <p className="mt-1 text-sm text-espresso-800">
                          {status.paused
                            ? l("En pausa hasta que la reanudes", "Paused until you resume")
                            : formatDate(nextDelivery, dateLocale(locale))}
                        </p>
                        <p className="mt-1 text-[10px] text-espresso-500/50">
                          {l("Pedido de origen", "Source order")}: {row.orderId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/50">
                          {l("Por entrega", "Per delivery")}
                        </p>
                        <Price amountCOP={row.item.unitPriceCOP} className="font-serif text-xl text-espresso-800" />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onToggle(row.key, "paused")}
                        className="btn-outline btn-sm"
                      >
                        {status.paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                        {status.paused ? l("Reanudar", "Resume") : l("Pausar", "Pause")}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggle(row.key, "skipped")}
                        className="btn-outline btn-sm"
                      >
                        {status.skipped ? (
                          <RotateCcw size={12} aria-hidden="true" />
                        ) : (
                          <SkipForward size={12} aria-hidden="true" />
                        )}
                        {status.skipped ? l("Deshacer omisión", "Undo skip") : l("Omitir próximo", "Skip next")}
                      </button>
                    </div>
                    <p className="mt-3 text-[10px] leading-relaxed text-espresso-500/50">
                      {l(
                        "Demostración: los cambios de suscripción no generan cobros ni envíos reales.",
                        "Demo: subscription changes do not create charges or real shipments.",
                      )}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function QuotesPanel({ quotes }: { quotes: QuoteRequest[] }) {
  const { l, locale } = useLocale();

  return (
    <div>
      <PanelHeading
        eyebrow={l("Cotizaciones", "Quotes")}
        title={l("Solicitudes y cotizaciones", "Requests and quotes")}
        intro={l(
          "Las solicitudes B2B enviadas desde el portal quedan registradas aquí con su referencia.",
          "B2B requests sent from the portal are recorded here with their reference.",
        )}
        badge={String(quotes.length).padStart(2, "0")}
      />

      {quotes.length === 0 ? (
        <div className="mt-6">
          <EmptyPanel
            icon={FileText}
            title={l("Sin cotizaciones todavía", "No quotes yet")}
            text={l(
              "Si compras por volumen para tu negocio, solicita una cotización B2B y aparecerá aquí con su referencia.",
              "If you buy in volume for your business, request a B2B quote and it will appear here with its reference.",
            )}
            action={{ href: "/exportacion", label: l("Ver oferta de exportación", "View the export offer") }}
            secondary={{ href: "/distribuidores", label: l("Portal de distribuidores", "Wholesale portal") }}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {quotes.map((quote) => (
            <article key={quote.id} className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-espresso-900/10 pb-4">
                <div>
                  <p className="eyebrow">{l("Cotización", "Quote")}</p>
                  <h3 className="mt-1.5 font-serif text-2xl leading-none text-espresso-800">{quote.id}</h3>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-espresso-500/55">
                    {formatDate(quote.createdAt, dateLocale(locale))}
                  </p>
                </div>
                <Tag>{quote.status}</Tag>
              </div>
              <dl className="mt-4 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
                    {l("Empresa", "Company")}
                  </dt>
                  <dd className="mt-1 text-espresso-700">{quote.company}</dd>
                  <dd className="text-espresso-500/65">{quote.contact}</dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
                    {l("Producto", "Product")}
                  </dt>
                  <dd className="mt-1 text-espresso-700">{quote.product}</dd>
                  <dd className="text-espresso-500/65">{quote.volume}</dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
                    {l("Logística", "Logistics")}
                  </dt>
                  <dd className="mt-1 text-espresso-700">
                    {quote.incoterm} · {quote.port}
                  </dd>
                  <dd className="text-espresso-500/65">{quote.country}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-espresso-900/10 pt-4">
                <TextLink href="/exportacion">{l("Ver oferta de exportación", "View the export offer")}</TextLink>
                <span className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/45">{quote.email}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfilePanel({
  account,
  profile,
  errors,
  saved,
  onChange,
  onSubmit,
}: {
  account: Account;
  profile: ProfileDraft;
  errors: Record<string, string>;
  saved: boolean;
  onChange: (field: keyof ProfileDraft, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const { l } = useLocale();

  return (
    <div>
      <PanelHeading
        eyebrow={l("Perfil", "Profile")}
        title={l("Tus datos", "Your details")}
        intro={l(
          "Actualiza la información de contacto de tu cuenta demo. Los cambios se guardan en este navegador.",
          "Update your demo account contact information. Changes are saved in this browser.",
        )}
        badge={account.type === "b2b" ? l("B2B", "B2B") : l("B2C", "B2C")}
      />

      <form onSubmit={onSubmit} noValidate className="card mt-6 p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            id="profile-name"
            label={l("Nombre completo", "Full name")}
            value={profile.name}
            onChange={(value) => onChange("name", value)}
            error={errors.name}
            autoComplete="name"
            required
          />
          <div>
            <p className="label">{l("Correo electrónico", "Email address")}</p>
            <div className="field bg-ivory-100/70 text-espresso-500/75">{account.email}</div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-500/60">
              {l("El correo no se puede editar en esta demostración.", "Email cannot be edited in this demo.")}
            </p>
          </div>
          <InputField
            id="profile-phone"
            label={l("Teléfono", "Phone")}
            type="tel"
            value={profile.phone}
            onChange={(value) => onChange("phone", value)}
            error={errors.phone}
            autoComplete="tel"
            inputMode="tel"
            placeholder="+57 300 000 0000"
            hint={l("Opcional, para coordinar entregas.", "Optional, to coordinate deliveries.")}
          />
          {account.type === "b2b" ? (
            <InputField
              id="profile-company"
              label={l("Empresa", "Company")}
              value={profile.company}
              onChange={(value) => onChange("company", value)}
              error={errors.company}
              autoComplete="organization"
              required
            />
          ) : (
            <div>
              <p className="label">{l("Tipo de cuenta", "Account type")}</p>
              <div className="field flex items-center gap-2 bg-ivory-100/70 text-espresso-500/75">
                <UserRound size={13} aria-hidden="true" />
                {l("Cliente 444 (B2C)", "444 customer (B2C)")}
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-500/60">
                {l(
                  "Activa el perfil B2B desde el portal de distribuidores.",
                  "Enable a B2B profile from the wholesale portal.",
                )}
              </p>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-espresso-900/10 pt-5">
          <button type="submit" className="btn-primary">
            <span>{l("Guardar cambios", "Save changes")}</span>
            <Check size={14} aria-hidden="true" />
          </button>
          {saved ? (
            <span
              role="status"
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-forest-700"
            >
              <CheckCircle2 size={13} aria-hidden="true" />
              {l("Guardado", "Saved")}
            </span>
          ) : (
            <span className="text-[10px] leading-relaxed text-espresso-500/55">
              {l("Los cambios se guardan solo en este navegador.", "Changes are saved only in this browser.")}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

function BillingPanel({ orders, account }: { orders: Order[]; account: Account }) {
  const { l, locale } = useLocale();
  const latest = orders[0];

  return (
    <div>
      <PanelHeading
        eyebrow={l("Facturación", "Billing")}
        title={l("Documentos y facturas", "Documents and invoices")}
        intro={l(
          "Historial ilustrativo de documentos emitidos por tus pedidos demo. No tienen validez fiscal.",
          "Illustrative history of documents issued for your demo orders. They have no tax validity.",
        )}
        badge={String(orders.length).padStart(2, "0")}
      />

      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyPanel
            icon={ReceiptText}
            title={l("Sin documentos todavía", "No documents yet")}
            text={l(
              "Cuando confirmes un pedido, aparecerá aquí un documento de demostración con su referencia.",
              "When you confirm an order, a demo document with its reference will appear here.",
            )}
            action={{ href: "/cafes", label: l("Explorar cafés", "Explore coffees") }}
          />
        </div>
      ) : (
        <>
          <div className="card mt-6 overflow-hidden">
            <div className="hidden grid-cols-[1.1fr_0.9fr_auto_auto] gap-4 border-b border-espresso-900/10 bg-ivory-100/50 px-6 py-3 text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/60 sm:grid">
              <span>{l("Documento", "Document")}</span>
              <span>{l("Fecha", "Date")}</span>
              <span className="text-right">{l("Total", "Total")}</span>
              <span className="text-right">{l("Estado", "Status")}</span>
            </div>
            <ul className="divide-y divide-espresso-900/10">
              {orders.map((order) => {
                const invoiceId = `FV-${order.id.replace(/^444-/, "")}`;
                return (
                  <li
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:grid sm:grid-cols-[1.1fr_0.9fr_auto_auto] sm:gap-4 sm:px-6"
                  >
                    <div>
                      <p className="font-serif text-base leading-none text-espresso-800">{invoiceId}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-espresso-500/50">
                        {l("Pedido", "Order")} {order.id}
                      </p>
                    </div>
                    <p className="text-[11px] text-espresso-500/70">{formatDate(order.createdAt, dateLocale(locale))}</p>
                    <Price amountCOP={order.totalCOP} className="text-xs text-espresso-700 sm:text-right" />
                    <div className="sm:text-right">
                      <Tag>{l("Pagada", "Paid")}</Tag>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="card mt-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-espresso-900/10 pb-4">
              <div>
                <p className="eyebrow">{l("Datos de facturación", "Billing details")}</p>
                <p className="mt-2 text-sm text-espresso-800">{account.name}</p>
                {account.company ? <p className="text-xs text-espresso-500/70">{account.company}</p> : null}
                <p className="text-xs text-espresso-500/70">{account.email}</p>
                {latest ? <p className="mt-1 text-xs text-espresso-500/70">{latest.customer.city}</p> : null}
              </div>
              <Tag>{l("Demo", "Demo")}</Tag>
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-espresso-500/65">
              <Info size={13} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
              {l(
                "Los documentos son ilustrativos y no constituyen una factura electrónica válida ante la DIAN. En una compra real recibirías la factura por correo.",
                "Documents are illustrative and do not constitute a valid electronic invoice before DIAN. In a real purchase you would receive the invoice by email.",
              )}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function PanelHeading({
  eyebrow,
  title,
  intro,
  badge,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  badge?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-espresso-900/10 pb-5">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-espresso-800 sm:text-4xl">{title}</h2>
        {intro ? <p className="mt-2 text-sm leading-relaxed text-espresso-600/75">{intro}</p> : null}
      </div>
      {badge ? <Tag>{badge}</Tag> : null}
    </div>
  );
}

function EmptyPanel({
  icon: Icon,
  title,
  text,
  action,
  secondary,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <div className="card flex flex-col items-center p-8 text-center sm:p-10">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-bronze-500/30 text-bronze-600">
        <Icon size={21} aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-serif text-2xl text-espresso-800">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-espresso-600/75">{text}</p>
      {action || secondary ? (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {action ? (
            <Button href={action.href} variant="primary" icon={<ArrowRight size={13} />}>
              {action.label}
            </Button>
          ) : null}
          {secondary ? (
            <Button href={secondary.href} variant="outline">
              {secondary.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function DemoNotice({ className }: { className?: string }) {
  const { l } = useLocale();
  return (
    <div className={cn("flex gap-3 border border-bronze-500/25 bg-bronze-500/[0.06] p-4", className)}>
      <Info size={14} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
      <p className="text-[10px] leading-relaxed text-espresso-600/70">
        {l(
          "Entorno de demostración: tu cuenta, pedidos y cotizaciones se guardan solo en este navegador. No se procesan pagos reales.",
          "Demo environment: your account, orders and quotes are stored only in this browser. No real payments are processed.",
        )}
      </p>
    </div>
  );
}

function B2BUpsellCard({ className }: { className?: string }) {
  const { l } = useLocale();
  return (
    <div className={cn("relative isolate overflow-hidden bg-espresso-800 text-ivory-100", className)}>
      <Artwork variant="warehouse" className="absolute inset-0 opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-br from-espresso-950/95 via-espresso-950/80 to-espresso-950/55" />
      <div className="relative p-5">
        <p className="eyebrow-light">{l("Programa B2B", "B2B programme")}</p>
        <p className="mt-2 font-serif text-2xl leading-tight">
          {l("¿Compras para tu negocio?", "Buying for your business?")}
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-ivory-300/65">
          {l(
            "Precios por volumen, facturación y entregas programadas para cafeterías, hoteles y oficinas.",
            "Volume pricing, invoicing and scheduled deliveries for cafés, hotels and offices.",
          )}
        </p>
        <TextLink href="/distribuidores" tone="light" className="mt-4">
          {l("Conocer el programa", "Explore the programme")}
        </TextLink>
      </div>
    </div>
  );
}

function AccountSkeleton() {
  const { l } = useLocale();
  return (
    <section
      className="container-x py-10 sm:py-14"
      aria-busy="true"
      aria-label={l("Cargando cuenta", "Loading account")}
    >
      <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
        <div className="hidden space-y-2 lg:block">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="h-11 bg-espresso-900/[0.07]" />
          ))}
        </div>
        <div>
          <div className="h-3 w-24 bg-espresso-900/10" />
          <div className="mt-4 h-9 w-2/3 bg-espresso-900/10" />
          <div className="mt-3 h-3 w-1/2 bg-espresso-900/[0.07]" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((card) => (
              <div key={card} className="h-32 border border-espresso-900/10 bg-ivory-50" />
            ))}
          </div>
          <div className="mt-6 h-56 border border-espresso-900/10 bg-ivory-50" />
        </div>
      </div>
    </section>
  );
}
