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

export type AdminRole = "admin" | "ventas" | "export" | "calidad";

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  admin: "Admin",
  ventas: "Ventas",
  export: "Exportaciones",
  calidad: "Calidad",
};

export type AdminUser = {
  name: string;
  email: string;
  password: string;
  role: AdminRole;
  createdAt: string;
};

export type AdminSession = {
  email: string;
  name: string;
  role: AdminRole;
  startedAt: string;
};

/**
 * The Business Center ships with a single owner account. Every other account
 * must be created from the admin console (Configuración → Accesos), so the
 * console is never reachable by a retail/B2B customer session.
 */
export const SEED_ADMIN: AdminUser = {
  name: "Dirección · Admin",
  email: "admin@444cafe.com",
  password: "444cafe",
  role: "admin",
  createdAt: "2026-01-05T15:00:00.000Z",
};

const USERS_KEY = "444-admin-users-v1";
const SESSION_KEY = "444-admin-session-v1";

type Result = { ok: true } | { ok: false; error: string };

type AdminAuthContextValue = {
  hydrated: boolean;
  session: AdminSession | null;
  users: AdminUser[];
  signIn: (email: string, password: string) => Result;
  signOut: () => void;
  createUser: (input: { name: string; email: string; password: string; role: AdminRole }) => Result;
  removeUser: (email: string) => Result;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStored(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or quota: keep working in memory.
  }
}

function clearStored(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [users, setUsers] = useState<AdminUser[]>([SEED_ADMIN]);
  const [session, setSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    const stored = readStored<AdminUser[]>(USERS_KEY, []);
    const list = Array.isArray(stored) && stored.length > 0 ? stored : [SEED_ADMIN];
    setUsers(list);

    const storedSession = readStored<AdminSession | null>(SESSION_KEY, null);
    const stillExists =
      storedSession && list.some((user) => user.email === storedSession.email);
    setSession(stillExists ? storedSession : null);
    if (!stillExists) clearStored(SESSION_KEY);

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStored(USERS_KEY, users);
  }, [users, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (session) writeStored(SESSION_KEY, session);
    else clearStored(SESSION_KEY);
  }, [session, hydrated]);

  const signIn = useCallback(
    (email: string, password: string): Result => {
      const normalized = email.trim().toLowerCase();
      const user = users.find((candidate) => candidate.email === normalized);
      if (!user) {
        return { ok: false, error: "Este correo no tiene acceso al Business Center." };
      }
      if (user.password !== password) {
        return { ok: false, error: "La contraseña no es correcta." };
      }
      setSession({
        email: user.email,
        name: user.name,
        role: user.role,
        startedAt: new Date().toISOString(),
      });
      return { ok: true };
    },
    [users],
  );

  const signOut = useCallback(() => setSession(null), []);

  const createUser = useCallback(
    ({ name, email, password, role }: { name: string; email: string; password: string; role: AdminRole }): Result => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();

      if (cleanName.length < 3) return { ok: false, error: "Escribe el nombre completo." };
      if (!EMAIL_PATTERN.test(cleanEmail)) return { ok: false, error: "El correo no tiene un formato válido." };
      if (password.length < 6) return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
      if (users.some((user) => user.email === cleanEmail)) {
        return { ok: false, error: "Ya existe un acceso con ese correo." };
      }

      setUsers((previous) => [
        ...previous,
        { name: cleanName, email: cleanEmail, password, role, createdAt: new Date().toISOString() },
      ]);
      return { ok: true };
    },
    [users],
  );

  const removeUser = useCallback(
    (email: string): Result => {
      const target = users.find((user) => user.email === email);
      if (!target) return { ok: false, error: "Ese acceso ya no existe." };
      if (session?.email === target.email) {
        return { ok: false, error: "No puedes eliminar la sesión que está activa." };
      }
      const admins = users.filter((user) => user.role === "admin");
      if (target.role === "admin" && admins.length <= 1) {
        return { ok: false, error: "Debe quedar al menos un administrador." };
      }
      setUsers((previous) => previous.filter((user) => user.email !== email));
      return { ok: true };
    },
    [users, session],
  );

  const value = useMemo<AdminAuthContextValue>(
    () => ({ hydrated, session, users, signIn, signOut, createUser, removeUser }),
    [hydrated, session, users, signIn, signOut, createUser, removeUser],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth debe usarse dentro de AdminAuthProvider");
  }
  return context;
}
