"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, ShieldCheck } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Emblem } from "@/components/emblem";
import { useAdminAuth } from "@/components/admin/admin-auth";

export function AdminLoginView() {
  const { hydrated, session, signIn } = useAdminAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [next, setNext] = useState("/admin");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("next");
    if (requested && requested.startsWith("/admin") && !requested.startsWith("/admin/login")) {
      setNext(requested);
    }
  }, []);

  useEffect(() => {
    if (hydrated && session) router.replace(next);
  }, [hydrated, session, next, router]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signIn(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError("");
    router.replace(next);
  };

  return (
    <section className="relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
      <Artwork variant="contour" className="absolute inset-0 opacity-[0.14]" />
      <div className="absolute inset-0 bg-gradient-to-br from-espresso-950 via-espresso-950/92 to-espresso-900/55" />
      <div className="container-x relative z-10 flex min-h-[70svh] items-center justify-center py-14">
        <div className="w-full max-w-md border border-bronze-500/25 bg-espresso-950/75 p-7 backdrop-blur sm:p-9">
          <div className="flex items-center gap-4">
            <Emblem className="h-12 w-12" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.28em] text-bronze-300/85">444 Café</p>
              <p className="font-serif text-2xl leading-tight text-ivory-50">Business Center</p>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ivory-300/50">
            <ShieldCheck size={12} className="text-bronze-300" aria-hidden="true" />
            Acceso restringido · solo administración
          </div>

          <h1 className="display mt-4 text-3xl leading-tight text-ivory-50">Iniciar sesión</h1>
          <p className="mt-2 text-sm leading-relaxed text-ivory-200/70">
            La Casa de Operaciones se abre únicamente con un acceso autorizado por la
            administración de 444 Café.
          </p>

          <form onSubmit={submit} noValidate className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="label text-ivory-200/70">
                Correo corporativo
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                placeholder="nombre@444cafe.com"
                className="field mt-2 border-ivory-100/15 bg-espresso-900/60 text-ivory-100 placeholder:text-ivory-300/30"
                required
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="label text-ivory-200/70">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                placeholder="••••••"
                className="field mt-2 border-ivory-100/15 bg-espresso-900/60 text-ivory-100 placeholder:text-ivory-300/30"
                required
              />
            </div>

            {error ? (
              <p role="alert" className="border border-[#8E3B2C]/40 bg-[#8E3B2C]/12 px-3 py-2.5 text-[12px] text-[#E9B4A6]">
                {error}
              </p>
            ) : null}

            <button type="submit" disabled={!hydrated} className="btn-primary w-full disabled:opacity-60">
              <span>Entrar al Business Center</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-7 flex items-start gap-2.5 border-t border-ivory-100/10 pt-5">
            <KeyRound size={13} className="mt-0.5 shrink-0 text-bronze-300" aria-hidden="true" />
            <p className="text-[10.5px] leading-relaxed text-ivory-300/55">
              ¿Necesitas acceso? Solo la administración puede crear cuentas, desde
              Configuración → Accesos del Business Center.
            </p>
          </div>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-bronze-300 transition-colors hover:text-bronze-200"
          >
            <ArrowLeft size={12} aria-hidden="true" /> Volver al sitio
          </Link>
        </div>
      </div>
    </section>
  );
}
