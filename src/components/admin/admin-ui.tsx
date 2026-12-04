"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Boxes,
  CheckCheck,
  FileText,
  FlaskConical,
  Gauge,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Receipt,
  Search,
  Settings,
  ShieldCheck,
  Ship,
  Sparkles,
  Users,
  Warehouse,
  X,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { activityFeed, adminModules } from "@/data/admin";
import { usePersistentState } from "@/lib/use-persistent-state";
import { ADMIN_ROLE_LABELS, useAdminAuth } from "@/components/admin/admin-auth";

const iconMap = {
  gauge: LayoutDashboard,
  package: Package,
  receipt: Receipt,
  qr: Boxes,
  warehouse: Warehouse,
  flask: FlaskConical,
  users: Users,
  ship: Ship,
  finance: Landmark,
  shield: ShieldCheck,
  sparkles: Sparkles,
  file: FileText,
} as const;

export type AdminIconKey = keyof typeof iconMap;

export function getAdminIcon(key: string) {
  return iconMap[key as AdminIconKey] ?? Gauge;
}

const settingsItem = { label: "Configuración", href: "/admin/configuracion", icon: "sparkles" };

const roles = ["Admin", "Ventas", "Exportaciones", "Calidad"];

export function AdminShell({
  title,
  subtitle,
  children,
  actions,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, signOut } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [role, setRole] = usePersistentState("444-admin-role", "Admin");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const searchItems = useMemo(
    () =>
      [...adminModules, settingsItem].filter((mod) =>
        mod.label.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query],
  );

  const goToFirstResult = () => {
    const first = searchItems[0];
    if (!first) return;
    router.push(first.href);
    setQuery("");
    setSearchOpen(false);
  };

  const nav = (
    <div className="flex h-full flex-col">
      <div className="relative border-b border-bronze-500/20 px-5 py-5">
        <span className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-bronze-400/70 to-transparent" aria-hidden="true" />
        <Link href="/admin" className="group flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center border border-bronze-500/45 bg-[radial-gradient(circle_at_30%_20%,rgba(210,176,123,0.24),rgba(184,137,77,0.04))] font-serif text-xl text-bronze-200 transition-colors group-hover:border-bronze-300/70">
            444
          </div>
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-[0.3em] text-bronze-300/85">444 Café</p>
            <p className="truncate font-serif text-xl leading-tight text-ivory-100">Casa de Operaciones</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-3 text-[9px] uppercase tracking-[0.26em] text-ivory-300/40">Operaciones</p>
        <div className="space-y-0.5">
          {adminModules.map((mod) => {
            const Icon = getAdminIcon(mod.icon);
            const active = pathname === mod.href || (mod.href !== "/admin" && pathname.startsWith(mod.href));
            return (
              <Link
                key={mod.href}
                href={mod.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group relative flex items-center gap-3 px-3 py-2.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors",
                  active
                    ? "bg-[linear-gradient(90deg,rgba(184,137,77,0.18),rgba(184,137,77,0.02))] text-bronze-200"
                    : "text-ivory-300/65 hover:bg-ivory-100/[0.04] hover:text-ivory-100",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-1 left-0 w-px transition-colors",
                    active ? "bg-bronze-400" : "bg-transparent group-hover:bg-bronze-500/40",
                  )}
                />
                <Icon size={15} className={cn(active ? "text-bronze-300" : "text-ivory-300/45 group-hover:text-bronze-300")} />
                <span className="flex-1">{mod.label}</span>
                {active ? <span className="h-1 w-1 rounded-full bg-bronze-400" /> : null}
              </Link>
            );
          })}
          <Link
            href={settingsItem.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "group relative flex items-center gap-3 px-3 py-2.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors",
              pathname.startsWith(settingsItem.href)
                ? "bg-[linear-gradient(90deg,rgba(184,137,77,0.18),rgba(184,137,77,0.02))] text-bronze-200"
                : "text-ivory-300/65 hover:bg-ivory-100/[0.04] hover:text-ivory-100",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-1 left-0 w-px",
                pathname.startsWith(settingsItem.href) ? "bg-bronze-400" : "bg-transparent group-hover:bg-bronze-500/40",
              )}
            />
            <Settings size={15} className={pathname.startsWith(settingsItem.href) ? "text-bronze-300" : "text-ivory-300/45 group-hover:text-bronze-300"} />
            <span>Configuración</span>
          </Link>
        </div>
      </nav>

      <div className="border-t border-bronze-500/15 p-4">
        <div className="border border-ivory-100/10 bg-ivory-100/[0.02] p-4">
          <p className="text-[9px] uppercase tracking-[0.22em] text-ivory-300/40">Sesión administrativa</p>
          <p className="mt-2 truncate text-sm text-ivory-100">{session?.name ?? "Dirección · Admin"}</p>
          <p className="mt-1 text-[11px] text-ivory-300/45">
            {ADMIN_ROLE_LABELS[session?.role ?? "admin"]} · acceso restringido
          </p>
          <Link href="/" className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-bronze-300 transition-colors hover:text-bronze-200">
            <ArrowLeft size={12} />
            Ver sitio público
          </Link>
          <button
            type="button"
            onClick={() => {
              signOut();
              router.replace("/admin/login");
            }}
            className="mt-3 flex w-full items-center gap-2 border-t border-ivory-100/10 pt-3 text-left text-[10px] uppercase tracking-[0.16em] text-ivory-300/60 transition-colors hover:text-bronze-200"
          >
            <LogOut size={12} aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-ivory-100 text-espresso-800">
      <div className="flex h-full">
        <aside className="hidden w-[268px] shrink-0 border-r border-bronze-500/15 bg-espresso-950 lg:block">{nav}</aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-[120] lg:hidden">
            <div className="absolute inset-0 bg-espresso-950/70" onClick={() => setMobileOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-[280px] border-r border-bronze-500/20 bg-espresso-950 shadow-2xl">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-4 p-2 text-ivory-300/60 hover:text-ivory-100"
                aria-label="Cerrar menú"
              >
                <X size={18} />
              </button>
              {nav}
            </aside>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="relative z-20 border-b border-bronze-500/20 bg-ivory-50/95 backdrop-blur">
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bronze-500/45 to-transparent" aria-hidden="true" />
            <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-7">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center border border-espresso-900/12 text-espresso-700 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menú"
              >
                <Menu size={18} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] uppercase tracking-[0.26em] text-bronze-700">444 Café · Casa de Operaciones</p>
                <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h1 className="font-serif text-2xl leading-none text-espresso-800 sm:text-3xl">{title}</h1>
                  {subtitle ? <p className="text-[11px] text-espresso-500/75">{subtitle}</p> : null}
                </div>
              </div>

              <div className="hidden items-center gap-2 xl:flex">
                <div className="relative">
                  <div className="flex h-10 w-72 items-center gap-2 border border-espresso-900/12 bg-ivory-100 px-3 text-xs text-espresso-600">
                    <Search size={14} className="shrink-0 text-bronze-600" />
                    <input
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setSearchOpen(true);
                      }}
                      onFocus={() => setSearchOpen(true)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") goToFirstResult();
                        if (event.key === "Escape") setSearchOpen(false);
                      }}
                      placeholder="Buscar módulo…"
                      aria-label="Buscar módulo del panel"
                      className="h-full w-full bg-transparent text-xs text-espresso-800 outline-none placeholder:text-espresso-500/45"
                    />
                  </div>
                  {searchOpen ? (
                    <div className="absolute right-0 top-11 z-30 w-72 border border-bronze-500/25 bg-ivory-50 shadow-[0_24px_48px_-24px_rgba(20,11,6,0.4)]">
                      {searchItems.length > 0 ? (
                        searchItems.map((mod) => {
                          const Icon = getAdminIcon(mod.icon);
                          return (
                            <Link
                              key={mod.href}
                              href={mod.href}
                              onClick={() => {
                                setSearchOpen(false);
                                setQuery("");
                              }}
                              className="flex items-center gap-3 border-b border-espresso-900/8 px-3 py-2.5 text-[11px] uppercase tracking-[0.12em] text-espresso-700 last:border-0 hover:bg-bronze-500/[0.07]"
                            >
                              <Icon size={14} className="text-bronze-600" />
                              {mod.label}
                              <ArrowUpRight size={12} className="ml-auto text-espresso-400" />
                            </Link>
                          );
                        })
                      ) : (
                        <p className="px-3 py-4 text-xs text-espresso-500/60">Sin módulos con ese nombre.</p>
                      )}
                    </div>
                  ) : null}
                </div>

                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className="h-10 border border-espresso-900/12 bg-ivory-100 px-3 text-[10px] uppercase tracking-[0.14em] text-espresso-700 outline-none focus:border-bronze-500"
                  aria-label="Rol de la sesión"
                >
                  {roles.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <div className="flex h-10 items-center border border-espresso-900/12 bg-ivory-100 px-3 text-[10px] uppercase tracking-[0.14em] text-espresso-500/75">
                  02 dic 2026
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen((open) => !open)}
                    className="relative flex h-10 w-10 items-center justify-center border border-espresso-900/12 bg-ivory-100 text-espresso-700 transition-colors hover:border-bronze-500/40"
                    aria-label="Notificaciones"
                    aria-expanded={notificationsOpen}
                  >
                    <Bell size={15} />
                    <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-bronze-500" />
                  </button>
                  {notificationsOpen ? (
                    <>
                      <button
                        type="button"
                        aria-label="Cerrar notificaciones"
                        className="fixed inset-0 z-20 cursor-default"
                        onClick={() => setNotificationsOpen(false)}
                      />
                      <div className="absolute right-0 top-11 z-30 w-80 border border-bronze-500/25 bg-ivory-50 shadow-[0_24px_48px_-24px_rgba(20,11,6,0.4)]">
                        <div className="flex items-center justify-between border-b border-espresso-900/10 px-4 py-3">
                          <p className="text-[9px] uppercase tracking-[0.2em] text-bronze-700">Actividad reciente</p>
                          <CheckCheck size={13} className="text-forest-700" />
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                          {activityFeed.map((item) => (
                            <div key={`${item.time}-${item.tag}`} className="border-b border-espresso-900/8 px-4 py-3 last:border-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[9px] uppercase tracking-[0.16em] text-bronze-700">{item.tag}</span>
                                <span className="text-[10px] text-espresso-500/60">{item.time}</span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-espresso-700">{item.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
            {actions ? <div className="border-t border-espresso-900/8 px-4 py-3 sm:px-6 lg:px-7">{actions}</div> : null}
          </header>

          <main className="min-h-0 flex-1 overflow-y-auto bg-[linear-gradient(180deg,#FBF7EE_0%,#F4EDDD_100%)] px-4 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-6">
            <div className="mx-auto w-full max-w-[1400px] space-y-5">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

export function AdminStat({
  label,
  value,
  detail,
  delta,
  tone = "neutral",
  icon,
}: {
  label: string;
  value: string;
  detail?: string;
  delta?: string;
  tone?: "up" | "down" | "neutral";
  icon?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border border-espresso-900/10 bg-ivory-50 p-4">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-bronze-500/60 via-bronze-500/20 to-transparent" />
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[9px] uppercase tracking-[0.22em] text-espresso-500/70">{label}</p>
          <p className="mt-2.5 font-serif text-3xl leading-none text-espresso-800 sm:text-[2rem]">{value}</p>
        </div>
        {icon ? (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-bronze-500/25 bg-bronze-500/[0.06] text-bronze-700">
            {icon}
          </div>
        ) : null}
      </div>
      {detail || delta ? (
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-espresso-900/8 pt-2.5">
          <p className="text-[11.5px] text-espresso-500/75">{detail}</p>
          {delta ? (
            <span
              className={cn(
                "text-[10px] uppercase tracking-[0.14em]",
                tone === "up" ? "text-forest-700" : tone === "down" ? "text-[#8E3B2C]" : "text-bronze-700",
              )}
            >
              {delta}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function AdminPanel({
  title,
  subtitle,
  action,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border border-espresso-900/10 bg-ivory-50/85", className)}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze-500/50 to-transparent" />
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-espresso-900/8 px-4 py-3.5">
        <div className="min-w-0">
          <h2 className="font-serif text-[1.4rem] leading-none text-espresso-800">{title}</h2>
          {subtitle ? <p className="mt-1.5 text-[11px] leading-relaxed text-espresso-500/75">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone: Record<string, string> = {
    Pendiente: "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
    Preparando: "border-[#8A6B45]/30 bg-[#8A6B45]/10 text-[#7E5930]",
    Enviado: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    Entregado: "border-forest-800/20 bg-forest-800/10 text-forest-800",
    Aprobado: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    "En revisión": "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
    Disponible: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    Reservado: "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
    Agotado: "border-[#8E3B2C]/25 bg-[#8E3B2C]/10 text-[#8E3B2C]",
    Publicado: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    Borrador: "border-espresso-900/15 bg-espresso-900/5 text-espresso-600",
    Listo: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    Nueva: "border-espresso-900/15 bg-espresso-900/5 text-espresso-600",
    Validación: "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
    "Documentado (demo)": "border-forest-700/25 bg-forest-700/10 text-forest-800",
    "Por verificar": "border-bronze-500/30 bg-bronze-500/10 text-bronze-700",
    "No aplica": "border-espresso-900/15 bg-espresso-900/5 text-espresso-600",
    Cotización: "border-[#8A6B45]/30 bg-[#8A6B45]/10 text-[#7E5930]",
    Negociación: "border-forest-700/25 bg-forest-700/10 text-forest-800",
    Ganada: "border-forest-800/20 bg-forest-800/15 text-forest-800",
  };
  return (
    <span className={cn("inline-flex items-center border px-2.5 py-1 text-[9px] uppercase tracking-[0.16em]", tone[status] ?? "border-espresso-900/10 bg-espresso-900/5 text-espresso-600")}>
      {status}
    </span>
  );
}

export function AdminTable({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left">{children}</table>
    </div>
  );
}

export function Th({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th className={cn("border-b border-bronze-500/20 px-3 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-500/75", className)}>
      {children}
    </th>
  );
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cn("border-b border-espresso-900/8 px-3 py-2.5 align-top text-sm text-espresso-700", className)}>{children}</td>;
}

export function FilterChip({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors",
        active
          ? "border-bronze-500/45 bg-bronze-500/10 text-bronze-700"
          : "border-espresso-900/12 text-espresso-500/75 hover:border-bronze-500/35 hover:text-espresso-800",
      )}
    >
      {children}
    </button>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex h-10 items-center gap-2 border border-espresso-900/12 bg-ivory-100 px-3 text-sm focus-within:border-bronze-500/60">
      <Search size={14} className="shrink-0 text-bronze-600" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-espresso-800 outline-none placeholder:text-espresso-500/45"
      />
    </label>
  );
}

export function Drawer({
  open,
  title,
  onClose,
  children,
  wide,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[130]">
      <div className="absolute inset-0 bg-espresso-950/40 backdrop-blur-[1px]" onClick={onClose} />
      <aside className={cn("absolute inset-y-0 right-0 w-full overflow-y-auto border-l border-bronze-500/25 bg-ivory-50 shadow-2xl", wide ? "max-w-2xl" : "max-w-xl")}>
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze-500/70 to-transparent" />
        <div className="flex items-center justify-between border-b border-espresso-900/10 px-5 py-4">
          <h3 className="font-serif text-2xl text-espresso-800">{title}</h3>
          <button type="button" onClick={onClose} className="p-2 text-espresso-500 transition-colors hover:text-espresso-800" aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </aside>
    </div>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="border border-dashed border-bronze-500/30 bg-ivory-100/40 px-6 py-10 text-center">
      <p className="font-serif text-2xl text-espresso-800">{title}</p>
      <p className="mt-2 text-sm text-espresso-500/75">{text}</p>
    </div>
  );
}

export function ProgressBar({ value, max, tone = "bronze" }: { value: number; max: number; tone?: "bronze" | "forest" | "dark" }) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));
  const fill = tone === "forest" ? "bg-forest-700" : tone === "dark" ? "bg-espresso-800" : "bg-[linear-gradient(90deg,var(--gold-deep),var(--gold),var(--gold-bright))]";
  return (
    <div className="h-1.5 w-full bg-espresso-900/8">
      <div className={cn("h-full", fill)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SimpleBars({
  data,
  valueKey = "value",
  labelKey = "label",
  max,
}: {
  data: Array<Record<string, string | number>>;
  valueKey?: string;
  labelKey?: string;
  max?: number;
}) {
  const m = max ?? Math.max(...data.map((d) => Number(d[valueKey] ?? 0)), 1);
  return (
    <div className="space-y-2.5">
      {data.map((d) => {
        const value = Number(d[valueKey] ?? 0);
        const label = String(d[labelKey] ?? "");
        return (
          <div key={label} className="grid grid-cols-[72px_1fr_56px] items-center gap-3 text-xs sm:grid-cols-[90px_1fr_64px]">
            <span className="truncate text-[10px] uppercase tracking-[0.14em] text-espresso-500/75">{label}</span>
            <div className="h-2 bg-espresso-900/8">
              <div className="h-full bg-[linear-gradient(90deg,var(--gold-deep),var(--gold))]" style={{ width: `${(value / m) * 100}%` }} />
            </div>
            <span className="text-right tabular-nums text-espresso-700">{value}</span>
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({
  data,
  size = 180,
  stroke = 28,
}: {
  data: Array<{ label: string; value: number; color: string }>;
  size?: number;
  stroke?: number;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = data.reduce((a, b) => a + b.value, 0) || 1;
  let offset = 0;
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(36,22,15,0.08)" strokeWidth={stroke} />
        {data.map((d) => {
          const dash = (d.value / total) * circumference;
          const circle = (
            <circle
              key={d.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          );
          offset += dash;
          return circle;
        })}
        <text x="50%" y="48%" textAnchor="middle" className="fill-[#24160F] font-serif" fontSize="28">
          444
        </text>
        <text x="50%" y="58%" textAnchor="middle" className="fill-[#7E5930]" fontSize="8" letterSpacing="2">
          MIX
        </text>
      </svg>
      <div className="w-full space-y-2">
        {data.map((d) => (
          <div key={d.label} className="flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5" style={{ background: d.color }} />
              <span className="text-espresso-700">{d.label}</span>
            </div>
            <span className="tabular-nums text-espresso-500/75">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniBars({ values, color = "var(--gold)", height = 120 }: { values: number[]; color?: string; height?: number }) {
  const max = Math.max(...values, 1);
  const w = 100;
  const barW = w / values.length;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-[170px] w-full" preserveAspectRatio="none" role="img" aria-label="Gráfico de barras">
      {values.map((v, i) => {
        const h = (v / max) * (height - 20);
        return <rect key={i} x={i * barW + barW * 0.15} y={height - h - 10} width={barW * 0.7} height={h} fill={color} opacity={0.9} />;
      })}
      <line x1="0" y1={height - 10} x2={w} y2={height - 10} stroke="rgba(36,22,15,0.15)" strokeWidth="1" />
    </svg>
  );
}

export function AdminToolbar({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">{children}</div>;
}
