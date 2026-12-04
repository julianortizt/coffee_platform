"use client";

import { useState, type FormEvent } from "react";
import { Save, Trash2, UserPlus } from "lucide-react";
import { AdminPanel, AdminShell, AdminStat } from "@/components/admin/admin-ui";
import { ADMIN_ROLE_LABELS, useAdminAuth, type AdminRole } from "@/components/admin/admin-auth";
import { resetStoredValue, usePersistentState } from "@/lib/use-persistent-state";
import { formatDate } from "@/lib/utils";

type PermissionKey = "admin" | "ventas" | "export" | "calidad";

type RoleRow = { module: string; admin: boolean; ventas: boolean; export: boolean; calidad: boolean };

const defaultRows: RoleRow[] = [
  { module: "Dashboard", admin: true, ventas: true, export: true, calidad: true },
  { module: "Productos", admin: true, ventas: true, export: false, calidad: true },
  { module: "Pedidos", admin: true, ventas: true, export: false, calidad: false },
  { module: "Exportaciones", admin: true, ventas: false, export: true, calidad: false },
  { module: "Calidad", admin: true, ventas: false, export: false, calidad: true },
  { module: "Configuración", admin: true, ventas: false, export: false, calidad: false },
];

const notifications = [
  "Nuevos pedidos",
  "Alertas de stock bajo",
  "Cambios en expedientes de exportación",
  "Nuevas solicitudes CRM",
];

export function AdminSettingsView() {
  const [rows, setRows] = usePersistentState<RoleRow[]>("444-admin-roles", defaultRows);
  const [notificationsState, setNotificationsState] = usePersistentState<string[]>(
    "444-admin-notifications",
    notifications,
  );
  const [baseCurrency, setBaseCurrency] = usePersistentState<string>("444-admin-currency-base", "COP");
  const [exportCurrency, setExportCurrency] = usePersistentState<string>("444-admin-currency-export", "USD / kg");
  const [timezone, setTimezone] = usePersistentState<string>("444-admin-timezone", "America/Bogota");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const { users, session, createUser, removeUser } = useAdminAuth();
  const [draft, setDraft] = useState<{ name: string; email: string; password: string; role: AdminRole }>({
    name: "",
    email: "",
    password: "",
    role: "ventas",
  });
  const [feedback, setFeedback] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const submitUser = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = createUser(draft);
    if (!result.ok) {
      setFeedback({ tone: "error", text: result.error });
      return;
    }
    setFeedback({ tone: "ok", text: `Acceso creado para ${draft.email.trim().toLowerCase()}.` });
    setDraft({ name: "", email: "", password: "", role: "ventas" });
  };

  const remove = (email: string) => {
    const result = removeUser(email);
    setFeedback(
      result.ok ? { tone: "ok", text: "Acceso eliminado." } : { tone: "error", text: result.error },
    );
  };

  const toggleRole = (module: string, key: PermissionKey, enabled: boolean) => {
    setRows((prev) =>
      prev.map((row) => (row.module === module ? { ...row, [key]: enabled } : row)),
    );
  };

  const toggleNotification = (name: string) => {
    setNotificationsState((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  return (
    <AdminShell
      title="Configuración"
      subtitle="Roles, monedas, preferencias y canales internos editables."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Usuarios" value={String(users.length)} detail="Accesos autorizados al Business Center" />
        <AdminStat label="Roles" value="4" detail="Admin, Ventas, Exportaciones, Calidad" />
        <AdminStat label="Monedas" value="COP / USD" detail="Referencia de plataforma" />
        <AdminStat label="Entorno" value="Demo" detail="Sin backend conectado" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <AdminPanel title="Roles y permisos" subtitle="Activa o desactiva el acceso de cada rol a cada módulo" className="xl:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead>
                <tr className="border-b border-bronze-500/20 text-[9px] uppercase tracking-[0.18em] text-espresso-500/75">
                  <th className="px-3 py-2.5">Módulo</th>
                  <th className="px-3 py-2.5">Admin</th>
                  <th className="px-3 py-2.5">Ventas</th>
                  <th className="px-3 py-2.5">Export.</th>
                  <th className="px-3 py-2.5">Calidad</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.module} className="border-b border-espresso-900/8 text-sm">
                    <td className="px-3 py-2.5 text-espresso-800">{row.module}</td>
                    {(["admin", "ventas", "export", "calidad"] as PermissionKey[]).map((key) => (
                      <td key={key} className="px-3 py-2.5">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={row[key]}
                          aria-label={`${row.module} · ${key}`}
                          onClick={() =>
                            toggleRole(
                              row.module,
                              key,
                              !row[key],
                            )
                          }
                          className={`relative h-5 w-9 border transition-colors ${
                            row[key]
                              ? "border-bronze-500/50 bg-bronze-500/90"
                              : "border-espresso-900/15 bg-espresso-900/5"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 h-4 w-4 transition-all ${
                              row[key] ? "left-4 bg-ivory-50" : "left-0.5 bg-espresso-500/50"
                            }`}
                          />
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminPanel>

        <div className="space-y-5 xl:col-span-5">
          <AdminPanel title="Monedas y formato" subtitle="Preferencias operativas activas">
            <div className="space-y-3 text-sm">
              <label className="flex items-center justify-between gap-3 border border-espresso-900/10 bg-ivory-100/40 px-4 py-3">
                <span className="text-espresso-700">Moneda base retail</span>
                <select
                  value={baseCurrency}
                  onChange={(event) => setBaseCurrency(event.target.value)}
                  className="field w-auto border-0 bg-transparent px-0 py-0 text-sm text-bronze-700"
                >
                  <option>COP</option>
                  <option>USD</option>
                </select>
              </label>
              <label className="flex items-center justify-between gap-3 border border-espresso-900/10 bg-ivory-100/40 px-4 py-3">
                <span className="text-espresso-700">Moneda exportación</span>
                <select
                  value={exportCurrency}
                  onChange={(event) => setExportCurrency(event.target.value)}
                  className="field w-auto border-0 bg-transparent px-0 py-0 text-sm text-bronze-700"
                >
                  <option>USD / kg</option>
                  <option>USD / contenedor</option>
                </select>
              </label>
              <label className="flex items-center justify-between gap-3 border border-espresso-900/10 bg-ivory-100/40 px-4 py-3">
                <span className="text-espresso-700">Zona horaria</span>
                <select
                  value={timezone}
                  onChange={(event) => setTimezone(event.target.value)}
                  className="field w-auto border-0 bg-transparent px-0 py-0 text-sm text-bronze-700"
                >
                  <option>America/Bogota</option>
                  <option>America/Caracas</option>
                  <option>America/New_York</option>
                  <option>Europe/Berlin</option>
                </select>
              </label>
            </div>
          </AdminPanel>

          <AdminPanel title="Notificaciones internas" subtitle="Canales activos del equipo">
            <div className="space-y-2 text-sm text-espresso-700">
              {notifications.map((name) => {
                const enabled = notificationsState.includes(name);
                return (
                  <label
                    key={name}
                    className="flex cursor-pointer items-center gap-3 border border-espresso-900/8 px-3 py-2.5"
                  >
                    <input type="checkbox" checked={enabled} onChange={() => toggleNotification(name)} className="checkbox" />
                    <span>{name}</span>
                  </label>
                );
              })}
            </div>
          </AdminPanel>
        </div>
      </div>

      <AdminPanel
        title="Accesos del Business Center"
        subtitle="Solo estas cuentas pueden entrar; el acceso lo crea la administración"
      >
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left">
              <thead>
                <tr className="border-b border-bronze-500/20 text-[9px] uppercase tracking-[0.18em] text-espresso-500/75">
                  <th className="px-3 py-2.5">Cuenta</th>
                  <th className="px-3 py-2.5">Rol</th>
                  <th className="px-3 py-2.5">Creada</th>
                  <th className="px-3 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.email} className="border-b border-espresso-900/8 text-sm">
                    <td className="px-3 py-3">
                      <p className="text-espresso-800">{user.name}</p>
                      <p className="text-[11px] text-espresso-500/70">{user.email}</p>
                    </td>
                    <td className="px-3 py-3 text-espresso-700">{ADMIN_ROLE_LABELS[user.role]}</td>
                    <td className="px-3 py-3 text-[11px] text-espresso-500/70">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => remove(user.email)}
                        disabled={session?.email === user.email}
                        title={
                          session?.email === user.email
                            ? "No puedes quitar la sesión activa"
                            : "Quitar acceso"
                        }
                        className="inline-flex items-center gap-1.5 border border-espresso-900/12 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:border-[#8E3B2C]/40 hover:text-[#8E3B2C] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Trash2 size={12} aria-hidden="true" /> Quitar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form onSubmit={submitUser} className="space-y-3 border border-espresso-900/10 bg-ivory-100/40 p-4">
            <p className="text-[9px] uppercase tracking-[0.2em] text-espresso-500/75">Nuevo acceso</p>
            <div>
              <label htmlFor="access-name" className="label">
                Nombre
              </label>
              <input
                id="access-name"
                value={draft.name}
                onChange={(event) => {
                  setDraft((previous) => ({ ...previous, name: event.target.value }));
                  setFeedback(null);
                }}
                className="field mt-1.5"
                placeholder="María Fernanda Gómez"
                required
              />
            </div>
            <div>
              <label htmlFor="access-email" className="label">
                Correo
              </label>
              <input
                id="access-email"
                type="email"
                value={draft.email}
                onChange={(event) => {
                  setDraft((previous) => ({ ...previous, email: event.target.value }));
                  setFeedback(null);
                }}
                className="field mt-1.5"
                placeholder="nombre@444cafe.com"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="access-password" className="label">
                  Contraseña
                </label>
                <input
                  id="access-password"
                  type="password"
                  value={draft.password}
                  onChange={(event) => {
                    setDraft((previous) => ({ ...previous, password: event.target.value }));
                    setFeedback(null);
                  }}
                  className="field mt-1.5"
                  placeholder="Mínimo 6"
                  required
                />
              </div>
              <div>
                <label htmlFor="access-role" className="label">
                  Rol
                </label>
                <select
                  id="access-role"
                  value={draft.role}
                  onChange={(event) => setDraft((previous) => ({ ...previous, role: event.target.value as AdminRole }))}
                  className="field mt-1.5"
                >
                  {(Object.keys(ADMIN_ROLE_LABELS) as AdminRole[]).map((roleKey) => (
                    <option key={roleKey} value={roleKey}>
                      {ADMIN_ROLE_LABELS[roleKey]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn-primary btn-sm w-full">
              <UserPlus size={13} aria-hidden="true" /> Crear acceso
            </button>
            {feedback ? (
              <p
                role="status"
                className={`text-[11px] leading-relaxed ${
                  feedback.tone === "ok" ? "text-forest-700" : "text-[#8E3B2C]"
                }`}
              >
                {feedback.text}
              </p>
            ) : null}
          </form>
        </div>
      </AdminPanel>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSavedAt(new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }))}
          className="btn-primary btn-sm"
        >
          <Save size={13} /> Guardar preferencias
        </button>
        <button
          type="button"
          onClick={() => {
            resetStoredValue("444-admin-roles");
            resetStoredValue("444-admin-notifications");
            resetStoredValue("444-admin-currency-base");
            resetStoredValue("444-admin-currency-export");
            resetStoredValue("444-admin-timezone");
          }}
          className="btn-outline btn-sm"
        >
          Restablecer preferencias
        </button>
        {savedAt ? <span className="text-[11px] uppercase tracking-[0.14em] text-forest-700">Guardado · {savedAt}</span> : null}
      </div>
    </AdminShell>
  );
}
