"use client";

import { X } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Reveal } from "@/components/reveal";
import {
  CTABand,
  Eyebrow,
  Ornament,
  PageHero,
  SectionHeading,
} from "@/components/ui";
import { useLocale } from "@/lib/i18n";

const timeline = [
  {
    year: "2019",
    titleEs: "La idea",
    titleEn: "The idea",
    text: "Tres personas, una libreta y una pregunta: ¿por qué la historia del café suele terminar en la finca y reiniciarse en el anaquel? 444 nace en Cali como una casa de origen, no como una cadena.",
    tag: "Cali · Colombia",
  },
  {
    year: "2022",
    titleEs: "Primeros lotes de comercio directo",
    titleEn: "First direct-trade lots",
    text: "Tres fincas del Huila y Nariño firman acuerdos de compra por cosecha. Se establece el código de lote y el expediente que hoy acompaña cada bolsa.",
    tag: "Huila · Nariño",
  },
  {
    year: "2024",
    titleEs: "Laboratorio y trazabilidad",
    titleEn: "Lab and traceability",
    text: "Abrimos mesa de catación y un protocolo interno de análisis físico. Cada lote empieza a registrar humedad, defectos, curva de tostión y perfil sensorial.",
    tag: "Cali · Laboratorio",
  },
  {
    year: "2026",
    titleEs: "Plataforma digital",
    titleEn: "Digital platform",
    text: "La trazabilidad se vuelve consultable: catálogo, tienda, portal de exportación y expediente por lote. La historia deja de ser un relato y se convierte en un sistema.",
    tag: "Plataforma 444",
  },
];

const threeFours = [
  {
    titleEs: "El cuatro del origen",
    titleEn: "The four of origin",
    kickerEs: "Tierra · sombra · mano · tiempo",
    kickerEn: "Land · shade · hand · time",
    textEs:
      "Cuatro condiciones que no se compran ni se aceleran. El origen se construye antes de que el café llegue a la planta de beneficio.",
    textEn:
      "Four conditions that cannot be bought or rushed. Origin is built before the coffee ever reaches the processing station.",
    itemsEs: ["Altitud", "Sombra", "Recolección", "Espera"],
    itemsEn: ["Altitude", "Shade", "Harvest", "Waiting"],
  },
  {
    titleEs: "El cuatro de la transformación",
    titleEn: "The four of transformation",
    kickerEs: "Selección · fermentación · secado · tostión",
    kickerEn: "Selection · fermentation · drying · roasting",
    textEs:
      "Cuatro decisiones técnicas que pueden revelar o esconder un lote. Aquí no hay atajos: hay mediciones y criterio.",
    textEn:
      "Four technical decisions that can reveal or conceal a lot. There are no shortcuts here: only measurements and judgement.",
    itemsEs: ["Selección", "Fermentación", "Secado", "Tostión"],
    itemsEn: ["Selection", "Fermentation", "Drying", "Roasting"],
  },
  {
    titleEs: "El cuatro de la experiencia",
    titleEn: "The four of experience",
    kickerEs: "Aroma · sabor · memoria · encuentro",
    kickerEn: "Aroma · flavour · memory · gathering",
    textEs:
      "Cuatro formas en que el café se completa fuera de la taza. La última etapa no ocurre en la finca: ocurre en una mesa.",
    textEn:
      "Four ways in which coffee is completed beyond the cup. The final stage does not happen on the farm: it happens at a table.",
    itemsEs: ["Aroma", "Sabor", "Memoria", "Encuentro"],
    itemsEn: ["Aroma", "Flavour", "Memory", "Gathering"],
  },
];

const principles = [
  {
    titleEs: "Herencia",
    titleEn: "Heritage",
    textEs:
      "Lo que recibimos. Semillas, prácticas y relaciones que no empezaron con nosotros. Nuestra tarea es no romper la cadena.",
    textEn:
      "What we receive. Seeds, practices and relationships that did not begin with us. Our task is not to break the chain.",
  },
  {
    titleEs: "Permanencia",
    titleEn: "Permanence",
    textEs:
      "Lo que sostenemos. Preferimos relaciones de varias cosechas a un lote espectacular y sin continuidad.",
    textEn:
      "What we sustain. We prefer relationships that last several harvests to a spectacular lot with no continuity.",
  },
  {
    titleEs: "Exclusividad",
    titleEn: "Exclusivity",
    textEs:
      "Lo que elegimos. Producimos poco porque seleccionamos mucho. La escasez no es una estrategia: es una consecuencia.",
    textEn:
      "What we choose. We produce little because we select a great deal. Scarcity is not a strategy: it is a consequence.",
  },
  {
    titleEs: "Misticismo",
    titleEn: "Mysticism",
    textEs:
      "Lo que no se explica del todo. Hay una parte del café —aroma, memoria, mesa— que resiste la tabla de datos y merece respeto.",
    textEn:
      "What is not fully explained. Part of coffee — aroma, memory, table — resists the data sheet and deserves respect.",
  },
];

const roles = [
  {
    roleEs: "Dirección de origen",
    roleEn: "Origin direction",
    textEs:
      "Selección de lotes, relación con productores y acuerdos de compra. Viaja cada cosecha y responde por la coherencia del portafolio.",
    textEn:
      "Lot selection, producer relationships and purchasing agreements. Travels every harvest and is accountable for the coherence of the portfolio.",
    base: "Cali · Huila · Nariño",
  },
  {
    roleEs: "Calidad y catación",
    roleEn: "Quality & cupping",
    textEs:
      "Protocolo de catación, análisis físico, calibración del panel y aprobación de cada lote antes de tostar o exportar.",
    textEn:
      "Cupping protocol, physical analysis, panel calibration and approval of every lot before roasting or export.",
    base: "Cali · Laboratorio",
  },
  {
    roleEs: "Exportaciones",
    roleEn: "Export",
    textEs:
      "Documentación, Incoterms, cumplimiento por destino y coordinación logística con agentes de carga.",
    textEn:
      "Documentation, Incoterms, destination compliance and logistics coordination with freight agents.",
    base: "Cali · Puertos",
  },
  {
    roleEs: "Experiencia y marca",
    roleEn: "Experience & brand",
    textEs:
      "Editorial, diseño, tienda nacional y comunicación. Traduce el trabajo de origen en una experiencia legible.",
    textEn:
      "Editorial, design, national shop and communication. Translates the work of origin into a legible experience.",
    base: "Cali · Digital",
  },
];

export function HistoriaView() {
  const { l } = useLocale();

  return (
    <>
      <PageHero
        eyebrow={l("Historia · 2019 — 2026", "History · 2019 — 2026")}
        title={
          <>
            {l("Un nombre que se explica", "A name explained")}
            <br />
            <span className="display-italic text-bronze-300">
              {l("trabajando.", "by working.")}
            </span>
          </>
        }
        intro={l(
          "444 nació en Cali con una obsesión poco comercial: que la historia de un café no se pierda entre la finca y la taza. Esto es lo que hemos construido desde entonces.",
          "444 began in Cali with a rather uncommercial obsession: that a coffee's story should not be lost between farm and cup. This is what we have built since.",
        )}
        art="portrait"
        size="lg"
        breadcrumbs={[{ label: l("Historia", "History") }]}
      />

      {/* Narrative */}
      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{l("El comienzo", "The beginning")}</Eyebrow>
            <h2 className="display mt-4 text-3xl leading-tight text-espresso-800 sm:text-4xl">
              {l(
                "Una libreta, tres socios y una pregunta incómoda.",
                "One notebook, three partners and an uncomfortable question.",
              )}
            </h2>
            <p className="mt-5 text-[11px] uppercase leading-relaxed tracking-[0.16em] text-espresso-500/55">
              {l("Cali, Valle del Cauca", "Cali, Valle del Cauca")}
              <br />
              {l("2019 — hoy", "2019 — today")}
            </p>
          </div>

          <Reveal className="prose-444 max-w-2xl">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.78] first-letter:text-bronze-600">
              {l(
                "444 CAFÉ nació en Cali en 2019, en una mesa con tres carpetas: una de café, una de diseño y una de comercio exterior. La pregunta era sencilla y algo incómoda: ¿por qué la historia de un café de especialidad suele contarse con detalle en la finca y desaparecer cuando llega al anaquel?",
                "444 CAFÉ began in Cali in 2019, at a table with three folders: one for coffee, one for design and one for foreign trade. The question was simple and somewhat uncomfortable: why is a specialty coffee's story told in detail at the farm and then allowed to vanish when it reaches the shelf?",
              )}
            </p>
            <p>
              {l(
                "La respuesta que encontramos no era romántica. Faltaba infraestructura narrativa: códigos, fichas, fechas, decisiones registradas. Faltaba tratar el café como un producto con memoria, no como una mercancía con puntaje. 444 se construyó alrededor de esa idea.",
                "The answer we found was not romantic. Narrative infrastructure was missing: codes, spec sheets, dates, recorded decisions. Coffee needed to be treated as a product with memory, not as a commodity with a score. 444 was built around that idea.",
              )}
            </p>
            <blockquote>
              {l(
                "«No queríamos inventar una tradición. Queríamos documentar la que ya estaba ocurriendo en las laderas.»",
                "“We did not want to invent a tradition. We wanted to document the one already happening on the slopes.”",
              )}
            </blockquote>
            <p>
              {l(
                "Durante los primeros años trabajamos con pocas fincas y muchos cuadernos. Aprendimos catación, a leer una curva de secado y a negociar sin prometer lo que no podíamos cumplir. La marca creció al ritmo de los lotes, no al revés.",
                "In the early years we worked with few farms and many notebooks. We learned cupping, how to read a drying curve and how to negotiate without promising what we could not deliver. The brand grew at the pace of the lots, not the other way around.",
              )}
            </p>
            <p>
              {l(
                "Hoy 444 opera una plataforma que conecta consumidor, tienda, origen y exportación. La ambición sigue siendo la misma: que cualquier persona pueda seguir el hilo de un café desde la cereza hasta la taza, sin mitología y sin letra pequeña.",
                "Today 444 runs a platform connecting consumer, shop, origin and export. The ambition remains the same: that anyone can follow the thread of a coffee from cherry to cup, without mythology and without fine print.",
              )}
            </p>
          </Reveal>
        </div>
      </section>

      {/* The name 444 */}
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100 section-y">
        <div className="absolute inset-0 opacity-[0.13]" aria-hidden="true">
          <Artwork variant="contour" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/85 via-espresso-950/70 to-espresso-950/90" />
        <div className="container-x relative z-10">
          <SectionHeading
            tone="light"
            eyebrow={l("El nombre", "The name")}
            title={
              <>
                {l("Tres cuatros.", "Three fours.")}
                <br />
                <span className="display-italic text-bronze-300">
                  {l("Ninguna herencia oculta.", "No hidden heritage.")}
                </span>
              </>
            }
            intro={l(
              "El nombre no explica el café por sí solo. Lo hace la estructura que le pusimos detrás: tres bloques de cuatro decisiones y un límite claro entre el mito y el trabajo.",
              "The name does not explain the coffee by itself. The structure behind it does: three blocks of four decisions and a clear boundary between myth and work.",
            )}
          />

          <div className="mt-14 grid gap-px bg-ivory-100/10 md:grid-cols-3">
            {threeFours.map((item, index) => (
              <Reveal key={item.titleEs} delay={index * 90} className="bg-espresso-900 p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-serif text-[5rem] leading-[0.75] text-bronze-400/35">4</span>
                  <span className="eyebrow-light pt-1">0{index + 1}</span>
                </div>
                <h3 className="display mt-8 text-3xl text-ivory-100">
                  {l(item.titleEs, item.titleEn)}
                </h3>
                <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-bronze-300/75">
                  {l(item.kickerEs, item.kickerEn)}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-px bg-ivory-100/10">
                  {l(item.itemsEs.join(" · "), item.itemsEn.join(" · "))
                    .split(" · ")
                    .map((word) => (
                      <li
                        key={word}
                        className="bg-espresso-900 py-2.5 pr-2 text-[10px] uppercase tracking-[0.14em] text-ivory-200/75"
                      >
                        {word}
                      </li>
                    ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-ivory-300/60">
                  {l(item.textEs, item.textEn)}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border-t border-ivory-100/10 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <p className="max-w-2xl text-[11px] leading-relaxed text-ivory-300/45">
              {l(
                "Nota editorial: no atribuimos al número 444 un origen histórico, celta ni esotérico. Es una filosofía de marca original, construida para ordenar el trabajo y recordar que ninguna etapa se puede saltar.",
                "Editorial note: we do not attribute a historical, Celtic or esoteric origin to the number 444. It is an original brand philosophy, built to order the work and to remember that no stage can be skipped.",
              )}
            </p>
            <p className="font-serif text-xl italic leading-snug text-bronze-300/80 lg:text-right">
              {l(
                "«No somos antiguos por el número. Somos constantes por la forma en que lo usamos.»",
                "“We are not ancient because of the number. We are consistent in how we use it.”",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Principios", "Principles")}
            title={
              <>
                {l("Herencia, permanencia,", "Heritage, permanence,")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("exclusividad, misticismo.", "exclusivity, mysticism.")}
                </span>
              </>
            }
            intro={l(
              "Cuatro palabras que usamos con cuidado. No son eslóganes: son criterios para decidir qué lotes compramos, qué historias contamos y qué promesas evitamos.",
              "Four words we use carefully. They are not slogans: they are criteria for deciding which lots we buy, which stories we tell and which promises we avoid.",
            )}
          />

          <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <Reveal key={principle.titleEs} delay={index * 70} className="bg-ivory-100 p-7">
                <span className="font-serif text-sm text-bronze-600">0{index + 1}</span>
                <h3 className="display mt-5 text-3xl text-espresso-800">
                  {l(principle.titleEs, principle.titleEn)}
                </h3>
                <div className="mt-4 h-px w-10 bg-bronze-500/50" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-espresso-600/85">
                  {l(principle.textEs, principle.textEn)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Cronología", "Timeline")}
            title={
              <>
                {l("Cuatro fechas,", "Four dates,")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("una dirección.", "one direction.")}
                </span>
              </>
            }
            intro={l(
              "No crecimos por número de referencias, sino por profundidad de lo que podíamos explicar.",
              "We did not grow by number of references, but by the depth of what we could explain.",
            )}
          />

          <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((item, index) => (
              <li key={item.year} className="relative border-t border-espresso-900/15 pt-6">
                <span
                  className="absolute -top-[5px] left-0 flex h-[9px] w-[9px] items-center justify-center rounded-full border border-bronze-500 bg-ivory-50"
                  aria-hidden="true"
                >
                  <span className="h-[3px] w-[3px] rounded-full bg-bronze-500" />
                </span>
                <p className="font-serif text-4xl leading-none text-bronze-600">{item.year}</p>
                <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.2em] text-espresso-500/50">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl leading-snug text-espresso-800">
                  {l(item.titleEs, item.titleEn)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-espresso-600/75">{item.text}</p>
                <p className="mt-4 text-[8px] uppercase tracking-[0.18em] text-espresso-500/45">{item.tag}</p>
              </li>
            ))}
          </ol>

          <p className="mt-10 border-l border-bronze-500/40 pl-4 text-[10px] leading-relaxed text-espresso-500/55">
            {l(
              "Cronología ilustrativa de la marca. Fechas y hitos se presentan como parte de la narrativa de demostración de la plataforma.",
              "Illustrative brand timeline. Dates and milestones are presented as part of the platform's demo narrative.",
            )}
          </p>
        </div>
      </section>

      {/* Team roles */}
      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <SectionHeading
            eyebrow={l("Equipo", "Team")}
            title={
              <>
                {l("Un equipo pequeño,", "A small team,")}
                <br />
                <span className="display-italic text-bronze-700">
                  {l("con responsabilidades claras.", "with clear responsibilities.")}
                </span>
              </>
            }
            intro={l(
              "No publicamos retratos ni nombres de celebridades. Publicamos lo que cada área responde y dónde ocurre el trabajo.",
              "We do not publish portraits or celebrity names. We publish what each area is accountable for and where the work happens.",
            )}
          />

          <div className="mt-12 grid gap-px border-y border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-2">
            {roles.map((role, index) => (
              <Reveal key={role.roleEs} delay={index * 60} className="bg-ivory-100 p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display text-2xl text-espresso-800 sm:text-3xl">
                    {l(role.roleEs, role.roleEn)}
                  </h3>
                  <span className="font-serif text-sm text-bronze-600">0{index + 1}</span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso-600/85">
                  {l(role.textEs, role.textEn)}
                </p>
                <p className="mt-5 border-t border-espresso-900/10 pt-3 text-[8px] uppercase tracking-[0.18em] text-espresso-500/50">
                  {role.base}
                </p>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-espresso-500/55">
            {l(
              "Esta plataforma de demostración no publica datos personales del equipo. Las presentaciones formales y los contactos directos se comparten en procesos de compra y prensa.",
              "This demo platform does not publish personal team data. Formal introductions and direct contacts are shared during purchasing and press processes.",
            )}
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="grain relative isolate overflow-hidden bg-espresso-950 text-ivory-100 section-y">
        <div className="absolute inset-0 opacity-[0.14]" aria-hidden="true">
          <Artwork variant="beans" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/80 via-espresso-950/75 to-espresso-950/90" />
        <div className="container-x relative z-10 max-w-4xl text-center">
          <div className="flex justify-center">
            <Ornament tone="light" />
          </div>
          <blockquote className="display-italic mt-8 text-3xl leading-[1.15] text-ivory-50 sm:text-4xl lg:text-5xl">
            {l(
              "«Un café puede venderse una vez por su puntaje. Se vuelve a comprar por su historia.»",
              "“A coffee can be sold once for its score. It is bought again for its story.”",
            )}
          </blockquote>
          <p className="mt-8 text-[10px] uppercase tracking-[0.26em] text-bronze-300/65">
            {l("Equipo 444 · Cali, Colombia", "444 Team · Cali, Colombia")}
          </p>
        </div>
      </section>

      {/* What we are not */}
      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          <div>
            <Eyebrow>{l("Límites", "Boundaries")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Lo que", "What we")}
              <br />
              <span className="display-italic text-bronze-700">{l("no somos.", "are not.")}</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Una marca se define tanto por lo que afirma como por lo que se niega a afirmar. Estos son nuestros límites editoriales y comerciales.",
                "A brand is defined as much by what it claims as by what it refuses to claim. These are our editorial and commercial boundaries.",
              )}
            </p>
          </div>

          <div className="divide-y divide-espresso-900/10 border-y border-espresso-900/10">
            {[
              {
                title: l("No somos una marca genérica de café.", "We are not a generic coffee brand."),
                text: l(
                  "No vendemos «café colombiano» sin apellido. Cada bolsa tiene región, finca, lote, proceso y fecha de tostión.",
                  "We do not sell “Colombian coffee” without a surname. Every bag has a region, farm, lot, process and roast date.",
                ),
              },
              {
                title: l("No inventamos certificaciones.", "We do not invent certifications."),
                text: l(
                  "Solo declaramos sellos que existan y puedan verificarse. Lo que está en evaluación o no aplica se muestra con esa palabra, no con un logo prestado.",
                  "We only declare seals that exist and can be verified. What is under evaluation or not applicable is shown with that word, not with a borrowed logo.",
                ),
              },
              {
                title: l(
                  "No atribuimos al 444 un origen histórico o celta.",
                  "We do not attribute a historical or Celtic origin to 444.",
                ),
                text: l(
                  "El número es una estructura contemporánea de marca. No necesitamos una genealogía antigua para darle sentido.",
                  "The number is a contemporary brand structure. We do not need an ancient genealogy to give it meaning.",
                ),
              },
              {
                title: l(
                  "No prometemos aprobaciones regulatorias.",
                  "We do not promise regulatory approvals.",
                ),
                text: l(
                  "Cada destino tiene requisitos propios. En exportación hablamos de verificación, documentación y cumplimiento, nunca de una aprobación garantizada.",
                  "Every destination has its own requirements. In export we speak of verification, documentation and compliance, never of guaranteed approval.",
                ),
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="flex gap-5 py-6">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-espresso-900/15 text-bronze-600">
                  <X size={12} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl leading-snug text-espresso-800">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso-600/80">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Continuar", "Continue")}
        title={
          <>
            {l("La historia sigue", "The story continues")}
            <br />
            {l("en cada lote.", "in every lot.")}
          </>
        }
        text={l(
          "Si quieres conocer el café antes que el relato, empieza por el catálogo. Si prefieres conversar sobre un mercado o una colaboración, escríbenos.",
          "If you would rather meet the coffee before the story, start with the catalogue. If you prefer to discuss a market or a collaboration, write to us.",
        )}
        primary={{ href: "/cafes", label: l("Explorar los cafés", "Explore the coffees") }}
        secondary={{ href: "/contacto", label: l("Hablar con el equipo", "Talk to the team") }}
        art="mountains"
      />
    </>
  );
}
