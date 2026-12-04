"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Emblem } from "@/components/emblem";
import { AdminAuthProvider, useAdminAuth } from "@/components/admin/admin-auth";

function Gate({ message }: { message: string }) {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-4 bg-espresso-950 text-ivory-200">
      <Emblem className="h-12 w-12 opacity-70" />
      <p className="text-[10px] uppercase tracking-[0.24em] text-bronze-300/80">{message}</p>
    </div>
  );
}

function AdminGuard({ children }: { children: ReactNode }) {
  const { hydrated, session } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isLoginRoute = pathname?.startsWith("/admin/login") ?? false;

  useEffect(() => {
    if (!hydrated || session || isLoginRoute) return;
    const target = pathname && pathname.startsWith("/admin") ? pathname : "/admin";
    router.replace(`/admin/login?next=${encodeURIComponent(target)}`);
  }, [hydrated, session, isLoginRoute, pathname, router]);

  if (isLoginRoute) return <>{children}</>;
  if (!hydrated) return <Gate message="Verificando acceso" />;
  if (!session) return <Gate message="Acceso restringido · redirigiendo" />;
  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminGuard>{children}</AdminGuard>
    </AdminAuthProvider>
  );
}
