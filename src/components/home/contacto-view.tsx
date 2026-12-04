"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Accordion } from "@/components/interactive";
import { Reveal } from "@/components/reveal";
import { Button, CTABand, Eyebrow, PageHero, TextLink } from "@/components/ui";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type FormState = {
  nombre: string;
  email: string;
  empresa: string;
  motivo: string;
  mensaje: string;
};

const emptyForm: FormState = {
  nombre: "",
  email: "",
  empresa: "",
  motivo: "",
  mensaje: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const channels = [
  {
    icon: Mail,
    labelEs: "Ventas nacionales",
    labelEn: "National sales",
    value: "hola@444cafe.com",
    href: "mailto:hola@444cafe.com",
    detailEs: "Pedidos, suscripciones y tienda.",
    detailEn: "Orders, subscriptions and shop.",
  },
  {
    icon: Mail,
    labelEs: "Exportaciones",
    labelEn: "Export",
    value: "export@444cafe.com",
    href: "mailto:export@444cafe.com",
    detailEs: "RFQ, muestras y operaciones internacionales.",
    detailEn: "RFQs, samples and international operations.",
  },
  {
    icon: Phone,
    labelEs: "Teléfono",
    labelEn: "Phone",
    value: "+57 (602) 444 4444",
    href: "tel:+576024444444",
    detailEs: "Lunes a viernes, horario de Cali.",
    detailEn: "Monday to Friday, Cali time.",
  },
  {
    icon: MapPin,
    labelEs: "Casa de origen",
    labelEn: "Origin house",
    value: "Cali, Colombia",
    href: "https://maps.google.com/?q=Cali+Colombia",
    detailEs: "Visitas con cita previa · Barrio Granada.",
    detailEn: "Visits by appointment · Granada district.",
  },
];

const faqs = [
  {
    qEs: "¿Cuánto tarda un envío nacional?",
    qEn: "How long does national shipping take?",
    aEs: "Los despachos desde Cali salen en un plazo de 1 a 2 días hábiles. Las ciudades principales reciben entre 2 y 4 días hábiles; zonas rurales pueden tomar hasta 6 días. Cada bolsa lleva impresa la fecha de tostión y enviamos café con menos de 10 días de tueste.",
    aEn: "Shipments from Cali leave within 1–2 business days. Main cities receive in 2–4 business days; rural areas can take up to 6 days. Every bag is printed with its roast date and we ship coffee roasted less than 10 days earlier.",
  },
  {
    qEs: "¿Puedo pedir una muestra antes de comprar al por mayor?",
    qEn: "Can I request a sample before buying wholesale?",
    aEs: "Sí. Para exportación enviamos muestras de 100 g o 250 g según el destino y el tipo de café (verde o tostado). Las muestras se coordinan por export@444cafe.com e incluyen la ficha del lote y el informe de catación.",
    aEn: "Yes. For export we send 100 g or 250 g samples depending on destination and coffee type (green or roasted). Samples are arranged through export@444cafe.com and include the lot sheet and cupping report.",
  },
  {
    qEs: "¿Cuál es el pedido mínimo de exportación?",
    qEn: "What is the export minimum order?",
    aEs: "El MOQ depende del producto: desde 120 kg en microlotes tostados y desde 300 kg en cafés verdes de especialidad. Los cafés verdes convencionales se despachan desde 1.000 kg. Cada operación define Incoterm y empaque.",
    aEn: "MOQ depends on the product: from 120 kg for roasted microlots and from 300 kg for specialty green coffees. Conventional green coffees ship from 1,000 kg. Each operation defines its Incoterm and packaging.",
  },
  {
    qEs: "¿Las certificaciones que muestran están vigentes?",
    qEn: "Are the certifications you display current?",
    aEs: "Publicamos los sellos con su estado real. Trazabilidad 444 y análisis sensorial interno son protocolos propios, no certificaciones de terceros. Fairtrade, Rainforest Alliance y orgánicos aparecen como «en evaluación» o «no aplica» hasta contar con un documento verificable.",
    aEn: "We publish every claim with its real status. 444 Traceability and internal sensory analysis are our own protocols, not third-party certifications. Fairtrade, Rainforest Alliance and organic claims appear as “under evaluation” or “not applicable” until a verifiable document exists.",
  },
  {
    qEs: "¿Cómo funciona la suscripción mensual?",
    qEn: "How does the monthly subscription work?",
    aEs: "Eliges perfil, molienda y frecuencia. Enviamos el café en la fecha que prefieras y puedes pausar o cambiar el origen antes de cada despacho. No hay permanencia mínima ni cobros sorpresa.",
    aEn: "You choose profile, grind and frequency. We ship on your preferred date and you can pause or change the origin before each dispatch. There is no minimum term and no surprise charges.",
  },
  {
    qEs: "¿Atienden visitas a la casa de origen?",
    qEn: "Do you host visits at the origin house?",
    aEs: "Recibimos compradores, tostadores y prensa con cita previa. La visita incluye mesa de catación, recorrido por el área de empaque y conversación sobre el portafolio. Escríbenos con al menos una semana de anticipación.",
    aEn: "We host buyers, roasters and press by appointment. The visit includes a cupping table, a walk through the packing area and a conversation about the portfolio. Write to us at least one week in advance.",
  },
];

const reasons = [
  { value: "compra", es: "Compra nacional", en: "National purchase" },
  { value: "suscripcion", es: "Suscripción mensual", en: "Monthly subscription" },
  { value: "exportacion", es: "Exportación / RFQ", en: "Export / RFQ" },
  { value: "distribucion", es: "Distribución y mayoristas", en: "Distribution & wholesale" },
  { value: "prensa", es: "Prensa y alianzas", en: "Press & partnerships" },
  { value: "otro", es: "Otro motivo", en: "Other reason" },
];

export function ContactoView() {
  const { l } = useLocale();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.nombre.trim().length < 2) {
      nextErrors.nombre = l("Escribe tu nombre completo.", "Please enter your full name.");
    }
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = l("Ingresa un correo válido.", "Enter a valid email address.");
    }
    if (!form.motivo) {
      nextErrors.motivo = l("Selecciona un motivo de contacto.", "Select a reason for contacting us.");
    }
    if (form.mensaje.trim().length < 20) {
      nextErrors.mensaje = l(
        "Cuéntanos un poco más (mínimo 20 caracteres).",
        "Tell us a little more (at least 20 characters).",
      );
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow={l("Contacto · Cali, Colombia", "Contact · Cali, Colombia")}
        title={
          <>
            {l("Hablemos", "Let's talk")}
            <br />
            <span className="display-italic text-bronze-300">{l("de café.", "coffee.")}</span>
          </>
        }
        intro={l(
          "Una consulta sobre una bolsa, una muestra para tu mercado o una visita a la casa de origen. Escribimos con nombres, fechas y fichas técnicas, no con respuestas automáticas.",
          "A question about a bag, a sample for your market or a visit to the origin house. We reply with names, dates and spec sheets, not automated responses.",
        )}
        art="interior"
        size="lg"
        breadcrumbs={[{ label: l("Contacto", "Contact") }]}
      />

      {/* Form + channels */}
      <section className="section-y bg-ivory-100">
        <div className="container-x grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{l("Escríbenos", "Write to us")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Cuéntanos qué", "Tell us what")}
              <br />
              <span className="display-italic text-bronze-700">{l("necesitas.", "you need.")}</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Completa el formulario y te responderemos en un plazo de 1 a 2 días hábiles. Los campos marcados con asterisco son obligatorios.",
                "Fill in the form and we will reply within 1–2 business days. Fields marked with an asterisk are required.",
              )}
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-9 border border-forest-700/25 bg-forest-700/[0.06] p-7 sm:p-9"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-700/35 text-forest-700">
                  <Check size={18} aria-hidden="true" />
                </span>
                <h3 className="display mt-5 text-3xl text-espresso-800">
                  {l("Mensaje recibido.", "Message received.")}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso-600/80">
                  {l(
                    "Gracias por escribir. Hemos registrado tu consulta en este entorno de demostración; no se ha enviado ningún correo real. Para una respuesta inmediata, usa los canales directos de la columna derecha.",
                    "Thank you for writing. Your enquiry has been recorded in this demo environment; no real email has been sent. For an immediate response, use the direct channels in the right-hand column.",
                  )}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    variant="dark"
                    size="sm"
                    onClick={() => {
                      setForm(emptyForm);
                      setSubmitted(false);
                    }}
                  >
                    {l("Enviar otra consulta", "Send another enquiry")}
                  </Button>
                  <TextLink href="/cafes">{l("Explorar cafés", "Explore coffees")}</TextLink>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-nombre" className="label">
                      {l("Nombre completo", "Full name")} *
                    </label>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      value={form.nombre}
                      onChange={(event) => update("nombre", event.target.value)}
                      aria-invalid={Boolean(errors.nombre)}
                      aria-describedby={errors.nombre ? "contact-nombre-error" : undefined}
                      className={cn("field", errors.nombre && "border-bronze-700")}
                      placeholder={l("Tu nombre", "Your name")}
                    />
                    {errors.nombre ? (
                      <p id="contact-nombre-error" className="mt-1.5 text-[10px] text-bronze-700">
                        {errors.nombre}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="label">
                      {l("Correo electrónico", "Email address")} *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={cn("field", errors.email && "border-bronze-700")}
                      placeholder="nombre@empresa.com"
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="mt-1.5 text-[10px] text-bronze-700">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-empresa" className="label">
                      {l("Empresa", "Company")}{" "}
                      <span className="normal-case tracking-normal text-espresso-500/50">
                        ({l("opcional", "optional")})
                      </span>
                    </label>
                    <input
                      id="contact-empresa"
                      name="empresa"
                      type="text"
                      autoComplete="organization"
                      value={form.empresa}
                      onChange={(event) => update("empresa", event.target.value)}
                      className="field"
                      placeholder={l("Nombre de la empresa", "Company name")}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-motivo" className="label">
                      {l("Motivo", "Reason")} *
                    </label>
                    <select
                      id="contact-motivo"
                      name="motivo"
                      value={form.motivo}
                      onChange={(event) => update("motivo", event.target.value)}
                      aria-invalid={Boolean(errors.motivo)}
                      aria-describedby={errors.motivo ? "contact-motivo-error" : undefined}
                      className={cn("field", errors.motivo && "border-bronze-700")}
                    >
                      <option value="">{l("Selecciona una opción", "Select an option")}</option>
                      {reasons.map((reason) => (
                        <option key={reason.value} value={reason.value}>
                          {l(reason.es, reason.en)}
                        </option>
                      ))}
                    </select>
                    {errors.motivo ? (
                      <p id="contact-motivo-error" className="mt-1.5 text-[10px] text-bronze-700">
                        {errors.motivo}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-mensaje" className="label">
                    {l("Mensaje", "Message")} *
                  </label>
                  <textarea
                    id="contact-mensaje"
                    name="mensaje"
                    rows={6}
                    value={form.mensaje}
                    onChange={(event) => update("mensaje", event.target.value)}
                    aria-invalid={Boolean(errors.mensaje)}
                    aria-describedby={errors.mensaje ? "contact-mensaje-error" : "contact-mensaje-hint"}
                    className={cn("field resize-y", errors.mensaje && "border-bronze-700")}
                    placeholder={l(
                      "Cuéntanos qué café buscas, el destino o la cantidad estimada.",
                      "Tell us which coffee you are looking for, the destination or the estimated volume.",
                    )}
                  />
                  {errors.mensaje ? (
                    <p id="contact-mensaje-error" className="mt-1.5 text-[10px] text-bronze-700">
                      {errors.mensaje}
                    </p>
                  ) : (
                    <p id="contact-mensaje-hint" className="mt-1.5 text-[10px] text-espresso-500/55">
                      {l(
                        "Si es una consulta de exportación, incluye país y volumen estimado.",
                        "If this is an export enquiry, include country and estimated volume.",
                      )}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Button type="submit" variant="primary" icon={<Send size={14} />}>
                    {l("Enviar mensaje", "Send message")}
                  </Button>
                  <span className="text-[10px] leading-relaxed text-espresso-500/55">
                    {l(
                      "Demostración: el formulario valida en el navegador y no envía correos.",
                      "Demo: the form validates in the browser and does not send emails.",
                    )}
                  </span>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={120} className="space-y-6">
            <div className="relative overflow-hidden">
              <Artwork variant="warehouse" className="aspect-[4/3] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="eyebrow-light">{l("Casa de origen", "Origin house")}</p>
                <p className="mt-2 font-serif text-2xl text-ivory-100">Cali, Valle del Cauca</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-ivory-300/55">
                  {l("Colombia · GMT-5", "Colombia · GMT-5")}
                </p>
              </div>
            </div>

            <div className="border border-espresso-900/10 bg-ivory-50">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const external = channel.href.startsWith("http");
                return (
                  <a
                    key={channel.labelEs}
                    href={channel.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group flex items-start gap-4 border-b border-espresso-900/10 p-5 transition-colors last:border-b-0 hover:bg-ivory-100"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-espresso-900/15 text-bronze-600">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-espresso-500/55">
                        {l(channel.labelEs, channel.labelEn)}
                      </span>
                      <span className="mt-1 block font-serif text-lg leading-snug text-espresso-800 transition-colors group-hover:text-bronze-700">
                        {channel.value}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-espresso-600/65">
                        {l(channel.detailEs, channel.detailEn)}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 text-espresso-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze-600"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="border border-espresso-900/10 bg-ivory-50 p-5">
              <div className="flex items-center gap-3">
                <Clock size={15} className="text-bronze-600" aria-hidden="true" />
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso-700">
                  {l("Horario de atención", "Opening hours")}
                </p>
              </div>
              <dl className="mt-4 space-y-2 text-[11px] text-espresso-600/75">
                <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-2">
                  <dt>{l("Lunes a jueves", "Monday to Thursday")}</dt>
                  <dd className="font-medium text-espresso-800">8:00 – 17:00</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-2">
                  <dt>{l("Viernes", "Friday")}</dt>
                  <dd className="font-medium text-espresso-800">8:00 – 15:00</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-2">
                  <dt>{l("Sábado", "Saturday")}</dt>
                  <dd className="font-medium text-espresso-800">
                    {l("Con cita previa", "By appointment")}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-espresso-900/10 pt-2">
                  <dt>{l("Domingo y festivos", "Sunday & holidays")}</dt>
                  <dd className="font-medium text-espresso-500/60">{l("Cerrado", "Closed")}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[9px] uppercase tracking-[0.14em] text-espresso-500/45">
                {l("Hora de Colombia (GMT-5)", "Colombia time (GMT-5)")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-espresso-900/10 bg-ivory-50 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{l("Preguntas frecuentes", "Frequently asked")}</Eyebrow>
            <h2 className="display mt-4 text-4xl text-espresso-800 sm:text-5xl">
              {l("Antes de", "Before you")}
              <br />
              <span className="display-italic text-bronze-700">{l("escribir.", "write.")}</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-espresso-600/80">
              {l(
                "Las respuestas que más se repiten sobre envíos, muestras, certificaciones y visitas. Si tu caso no aparece aquí, el formulario está arriba.",
                "The answers we repeat most often about shipping, samples, certifications and visits. If your case is not here, the form is above.",
              )}
            </p>
            <TextLink href="/legal/privacidad" className="mt-7">
              {l("Cómo tratamos tus datos", "How we handle your data")}
            </TextLink>
          </div>

          <Accordion
            defaultOpen={0}
            items={faqs.map((faq) => ({
              title: l(faq.qEs, faq.qEn),
              content: <p>{l(faq.aEs, faq.aEn)}</p>,
            }))}
          />
        </div>
      </section>

      <CTABand
        eyebrow={l("Compradores", "Buyers")}
        title={
          <>
            {l("¿Listo para", "Ready to")}
            <br />
            {l("negociar?", "negotiate?")}
          </>
        }
        text={l(
          "Si ya sabes qué mercado quieres atender, envía tu RFQ con destino, volumen y tipo de café. Respondemos con fichas, muestras y una propuesta concreta.",
          "If you already know which market you want to serve, send your RFQ with destination, volume and coffee type. We reply with spec sheets, samples and a concrete proposal.",
        )}
        primary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        secondary={{ href: "/exportacion", label: l("Ver portal de exportación", "See export portal") }}
        art="warehouse"
      />
    </>
  );
}
