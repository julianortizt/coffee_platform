import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Emblem } from "@/components/emblem";
import { Button, Eyebrow, Ornament, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[60svh] items-center overflow-hidden bg-espresso-950 text-ivory-100">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Artwork variant="beans" className="absolute inset-0 h-full w-full opacity-[0.18]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(184,137,77,0.18),transparent_58%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/70 via-espresso-950/80 to-espresso-950" />
        <div className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-bronze-500/10" />
      </div>

      <div className="container-x relative z-10 py-20 text-center sm:py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <div className="relative flex aspect-square w-40 items-center justify-center sm:w-48">
            <div className="absolute inset-0 animate-slow-spin rounded-full border border-dashed border-bronze-400/35" />
            <div className="absolute inset-[12%] rounded-full border border-ivory-100/10" />
            <div className="relative flex h-[64%] w-[64%] items-center justify-center rounded-full border border-bronze-400/50 bg-espresso-900/80 p-1.5">
              <Emblem className="h-full w-full" ring={false} priority />
            </div>
          </div>

          <p className="mt-10 font-serif text-[5.5rem] leading-none tracking-[0.12em] text-bronze-300/25 sm:text-[7rem]">
            404
          </p>

          <Eyebrow tone="light" className="mt-4 justify-center">
            Error de origen
          </Eyebrow>

          <h1 className="display mt-5 text-4xl text-ivory-50 sm:text-5xl lg:text-6xl">
            Esta cosecha no existe
            <br />
            <span className="display-italic text-bronze-300">(todavía).</span>
          </h1>

          <p className="lead-light mt-6 max-w-lg">
            La página que buscas no está en el mapa de este lote. Puede que el enlace haya
            cambiado de cosecha o que el café aún esté en la ladera.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/" variant="primary" icon={<ArrowRight size={14} />}>
              Volver al inicio
            </Button>
            <Button href="/cafes" variant="outline-light" icon={<ArrowUpRight size={14} />}>
              Explorar los cafés
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <TextLink href="/trazabilidad" tone="light">
              Consultar un lote
            </TextLink>
            <TextLink href="/contacto" tone="light">
              Hablar con el equipo
            </TextLink>
          </div>

          <div className="mt-12 flex items-center justify-center">
            <Ornament tone="light" />
          </div>

          <p className="mt-5 text-[9px] uppercase tracking-[0.28em] text-ivory-300/35">
            444 CAFÉ · Cali, Colombia
          </p>
        </div>
      </div>
    </section>
  );
}
