"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useCommerce } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import { exportProducts } from "@/data/export";
import { Button, PageHero, SectionHeading } from "@/components/ui";
import { DemoNote, FieldError, clearRfqDraft, formatNumber, formatUSD, moqInKg, readRfqDraft } from "@/components/trade/shared";
import { cn, formatDate } from "@/lib/utils";

type FormState = {
  company: string;
  country: string;
  website: string;
  buyerType: string;
  contact: string;
  role: string;
  email: string;
  phone: string;
  productCode: string;
  volume: string;
  incoterm: string;
  port: string;
  targetDate: string;
  notes: string;
  consent: boolean;
};

const buyerTypes = [
  "Importador",
  "Tostador",
  "Distribuidor",
  "Retail",
  "Hostelería",
  "Marca privada",
];

const buyerTypesEn: Record<string, string> = {
  Importador: "Importer",
  Tostador: "Roaster",
  Distribuidor: "Distributor",
  Retail: "Retail",
  "Hostelería": "Hospitality",
  "Marca privada": "Private label",
};

const initialForm: FormState = {
  company: "",
  country: "",
  website: "",
  buyerType: "Importador",
  contact: "",
  role: "",
  email: "",
  phone: "",
  productCode: exportProducts[0]?.code ?? "",
  volume: "",
  incoterm: exportProducts[0]?.incoterms[0] ?? "",
  port: "",
  targetDate: "",
  notes: "",
  consent: false,
};

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  hint,
  autoComplete,
  inputMode,
  min,
  className,
  required = true,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  hint?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric" | "decimal";
  min?: number;
  className?: string;
  required?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required ? <span className="ml-1 text-bronze-600">*</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn("field", error && "border-[#8E3B2C]")}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[10px] leading-relaxed text-espresso-500/60">
          {hint}
        </p>
      ) : null}
      <div id={`${id}-error`}>
        <FieldError>{error}</FieldError>
      </div>
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  error,
  children,
  required = true,
  className,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required ? <span className="ml-1 text-bronze-600">*</span> : null}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("field", error && "border-[#8E3B2C]")}
      >
        {children}
      </select>
      <div id={`${id}-error`}>
        <FieldError>{error}</FieldError>
      </div>
    </div>
  );
}

export function ExportQuoteView() {
  const { l } = useLocale();
  const { addQuote } = useCommerce();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draftCodes, setDraftCodes] = useState<string[]>([]);
  const [reference, setReference] = useState<string | null>(null);
  const formTopRef = useRef<HTMLElement>(null);

  const steps = [
    { label: l("Empresa", "Company"), title: l("Tu empresa", "Your company") },
    { label: l("Contacto", "Contact"), title: l("Persona de contacto", "Contact person") },
    { label: l("Producto", "Product"), title: l("Producto y volumen", "Product and volume") },
    { label: l("Revisión", "Review"), title: l("Revisión y envío", "Review and submit") },
  ];

  const product = exportProducts.find((item) => item.code === form.productCode) ?? exportProducts[0];
  const moq = moqInKg(product.moq);
  const volume = Number(form.volume);
  const validVolume = Number.isFinite(volume) && volume > 0;
  const indicativeTotal = validVolume ? product.indicativeUSD * volume : 0;
  const extraCodes = draftCodes.filter((code) => code !== product.code);
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const stored = readRfqDraft().filter((code) => exportProducts.some((item) => item.code === code));
    if (stored.length === 0) return;
    setDraftCodes(stored);
    const primary = exportProducts.find((item) => item.code === stored[0]);
    if (primary) {
      setForm((previous) => ({
        ...previous,
        productCode: primary.code,
        incoterm: primary.incoterms.includes(previous.incoterm) ? previous.incoterm : primary.incoterms[0],
      }));
    }
  }, []);

  const setField = (key: keyof FormState, value: string | boolean) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const changeProduct = (code: string) => {
    const next = exportProducts.find((item) => item.code === code);
    setForm((previous) => ({
      ...previous,
      productCode: code,
      incoterm: next && next.incoterms.includes(previous.incoterm)
        ? previous.incoterm
        : next?.incoterms[0] ?? previous.incoterm,
    }));
    setErrors((previous) => {
      const nextErrors = { ...previous };
      delete nextErrors.productCode;
      delete nextErrors.volume;
      delete nextErrors.incoterm;
      return nextErrors;
    });
  };

  const validateStep = (current: number): Record<string, string> => {
    const next: Record<string, string> = {};

    if (current === 0) {
      if (form.company.trim().length < 2) {
        next.company = l("Indica el nombre de la empresa.", "Enter the company name.");
      }
      if (form.country.trim().length < 2) {
        next.country = l("Indica el país de la empresa.", "Enter the company's country.");
      }
      if (form.website.trim() && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(form.website.trim())) {
        next.website = l("Escribe una URL válida o déjala vacía.", "Enter a valid URL or leave it blank.");
      }
    }

    if (current === 1) {
      if (form.contact.trim().length < 2) {
        next.contact = l("Indica el nombre de la persona de contacto.", "Enter the contact person's name.");
      }
      if (form.role.trim().length < 2) {
        next.role = l("Indica el cargo o rol.", "Enter the role or position.");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = l("Escribe un correo electrónico válido.", "Enter a valid email address.");
      }
      if (form.phone.replace(/\D/g, "").length < 6) {
        next.phone = l("Incluye un teléfono con indicativo.", "Include a phone number with country code.");
      }
    }

    if (current === 2) {
      if (!form.productCode) {
        next.productCode = l("Selecciona una referencia.", "Select a reference.");
      }
      if (!validVolume) {
        next.volume = l("Indica un volumen mayor que cero.", "Enter a volume greater than zero.");
      } else if (volume < moq) {
        next.volume = l(
          `El MOQ de esta referencia es ${product.moq}.`,
          `The MOQ for this reference is ${product.moq}.`,
        );
      } else if (volume > product.availableKg) {
        next.volume = l(
          `La disponibilidad actual es ${formatNumber(product.availableKg)} kg. Ajusta el volumen o indícalo en las notas.`,
          `Current availability is ${formatNumber(product.availableKg)} kg. Adjust the volume or mention it in the notes.`,
        );
      }
      if (!form.incoterm || !product.incoterms.includes(form.incoterm)) {
        next.incoterm = l("Selecciona un Incoterm disponible.", "Select an available Incoterm.");
      }
      if (form.port.trim().length < 2) {
        next.port = l("Indica el puerto o lugar de destino.", "Enter the destination port or place.");
      }
      if (!form.targetDate) {
        next.targetDate = l("Indica la fecha objetivo.", "Enter the target date.");
      } else if (form.targetDate < today) {
        next.targetDate = l("La fecha objetivo no puede estar en el pasado.", "The target date cannot be in the past.");
      }
    }

    if (current === 3 && !form.consent) {
      next.consent = l(
        "Debes autorizar el tratamiento de los datos para continuar.",
        "You must authorise data processing to continue.",
      );
    }

    return next;
  };

  const scrollToForm = () => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNext = () => {
    const nextErrors = validateStep(step);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      scrollToForm();
      return;
    }
    setStep((previous) => Math.min(3, previous + 1));
    scrollToForm();
  };

  const handleBack = () => {
    setErrors({});
    setStep((previous) => Math.max(0, previous - 1));
    scrollToForm();
  };

  const handleSubmit = () => {
    const allErrors = {
      ...validateStep(0),
      ...validateStep(1),
      ...validateStep(2),
      ...validateStep(3),
    };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const firstInvalid = [0, 1, 2, 3].find((index) => Object.keys(validateStep(index)).length > 0) ?? 0;
      setStep(firstInvalid);
      scrollToForm();
      return;
    }

    const extras = draftCodes.filter((code) => code !== product.code);
    const record = addQuote({
      company: form.company.trim(),
      contact: form.contact.trim(),
      email: form.email.trim(),
      country: form.country.trim(),
      product: `${product.name} (${product.code})${extras.length > 0 ? ` + ${extras.join(" + ")}` : ""}`,
      volume: `${formatNumber(volume)} kg`,
      incoterm: form.incoterm,
      port: form.port.trim(),
    });
    clearRfqDraft();
    setReference(record.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const summaryRows = [
    { label: l("Empresa", "Company"), value: form.company },
    { label: l("País", "Country"), value: form.country },
    { label: l("Comprador", "Buyer type"), value: l(form.buyerType, buyerTypesEn[form.buyerType] ?? form.buyerType) },
    { label: l("Contacto", "Contact"), value: `${form.contact} · ${form.role}` },
    { label: l("Correo", "Email"), value: form.email },
    { label: l("Teléfono", "Phone"), value: form.phone },
    { label: l("Producto", "Product"), value: `${product.name} · ${product.code}` },
    { label: l("Volumen", "Volume"), value: validVolume ? `${formatNumber(volume)} kg` : "—" },
    { label: "Incoterm", value: form.incoterm },
    { label: l("Destino", "Destination"), value: form.port },
    { label: l("Fecha objetivo", "Target date"), value: form.targetDate ? formatDate(form.targetDate) : "" },
  ];

  if (reference) {
    return (
      <>
        <PageHero
          eyebrow={l("Cotización de exportación", "Export quotation")}
          title={l("Solicitud recibida.", "Request received.")}
          intro={l(
            "Tu solicitud quedó registrada. El equipo comercial la revisará y responderá con disponibilidad y precio indicativo.",
            "Your request has been registered. The commercial team will review it and reply with availability and an indicative price.",
          )}
          art="warehouse"
          size="sm"
          breadcrumbs={[
            { label: l("Exportación", "Export"), href: "/exportacion" },
            { label: l("Cotización", "Quotation") },
          ]}
        />

        <section className="section-y bg-ivory-100">
          <div className="container-x">
            <div className="mx-auto max-w-3xl border border-bronze-500/35 bg-ivory-50 p-6 sm:p-10">
              <CheckCircle2 size={30} aria-hidden="true" className="text-bronze-600" />
              <p className="eyebrow mt-6">{l("Confirmación", "Confirmation")}</p>
              <h2 className="display mt-3 text-4xl text-espresso-800 sm:text-5xl">
                {l("Gracias,", "Thank you,")} {form.contact.split(" ")[0] || l("equipo", "team")}.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-espresso-600">
                {l(
                  "Recibimos tu solicitud de cotización. Guarda la referencia para cualquier consulta.",
                  "We received your quotation request. Keep the reference for any enquiry.",
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-espresso-900/10 bg-ivory-200/50 px-5 py-4">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/60">
                    {l("Referencia", "Reference")}
                  </p>
                  <p className="mt-1 font-serif text-2xl tracking-[0.08em] text-espresso-800">{reference}</p>
                </div>
                <p className="max-w-[220px] text-right text-[10px] leading-relaxed text-espresso-500/60">
                  {l(
                    "Respuesta estimada en 48 horas hábiles.",
                    "Estimated response within 48 business hours.",
                  )}
                </p>
              </div>

              <dl className="mt-6 divide-y divide-espresso-900/10 border-y border-espresso-900/10">
                {summaryRows.map((row) => (
                  <div key={row.label} className="grid gap-1 py-2.5 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">{row.label}</dt>
                    <dd className="text-[12px] text-espresso-700">{row.value || "—"}</dd>
                  </div>
                ))}
                {form.notes.trim() ? (
                  <div className="grid gap-1 py-2.5 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">
                      {l("Notas", "Notes")}
                    </dt>
                    <dd className="text-[12px] leading-relaxed text-espresso-700">{form.notes}</dd>
                  </div>
                ) : null}
              </dl>

              <div className="mt-6">
                <p className="label">{l("Próximos pasos", "Next steps")}</p>
                <ol className="space-y-3">
                  {[
                    l(
                      "Revisión comercial de disponibilidad, empaque y requisitos del destino.",
                      "Commercial review of availability, packaging and destination requirements.",
                    ),
                    l(
                      "Envío de muestra y ficha de lote cuando aplique.",
                      "Sample and lot sheet sent where applicable.",
                    ),
                    l(
                      "Cotización formal con vigencia, Incoterm y reserva de lote.",
                      "Formal quotation with validity, Incoterm and lot reservation.",
                    ),
                  ].map((item, index) => (
                    <li key={item} className="flex gap-3">
                      <span className="font-serif text-sm text-bronze-600">{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-[12px] leading-relaxed text-espresso-600">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/cuenta" variant="primary" icon={<ArrowUpRight size={13} aria-hidden="true" />}>
                  {l("Ver en Mi cuenta", "View in My account")}
                </Button>
                <Button href="/exportacion/catalogo" variant="outline" icon={<ArrowRight size={13} aria-hidden="true" />}>
                  {l("Volver al catálogo", "Back to the catalogue")}
                </Button>
              </div>

              <DemoNote className="mt-6">
                {l(
                  "Demostración: la solicitud se guarda en este navegador y aparece en Mi cuenta. No se envía un correo real.",
                  "Demonstration: the request is stored in this browser and appears in My account. No real email is sent.",
                )}
              </DemoNote>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={l("Cotización de exportación", "Export quotation")}
        title={
          <>
            {l("Cuéntanos qué", "Tell us what")}{" "}
            <span className="italic text-bronze-300">{l("necesitas importar.", "you need to import.")}</span>
          </>
        }
        intro={l(
          "Cuatro pasos, menos de tres minutos. Con producto, volumen, destino e Incoterm podemos responder con una propuesta concreta.",
          "Four steps, under three minutes. With product, volume, destination and Incoterm we can reply with a concrete proposal.",
        )}
        art="warehouse"
        size="sm"
        breadcrumbs={[
          { label: l("Exportación", "Export"), href: "/exportacion" },
          { label: l("Cotización", "Quotation") },
        ]}
      />

      <section className="section-y bg-ivory-100" ref={formTopRef}>
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-12">
            <div className="min-w-0">
              <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4">
                {steps.map((item, index) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (index < step) {
                          setErrors({});
                          setStep(index);
                        }
                      }}
                      disabled={index > step}
                      aria-current={index === step ? "step" : undefined}
                      className="group w-full text-left disabled:cursor-default"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold transition-colors",
                            index === step
                              ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                              : index < step
                                ? "border-bronze-500 text-bronze-700 group-hover:bg-bronze-500/10"
                                : "border-espresso-900/20 text-espresso-500/45",
                          )}
                        >
                          {index < step ? <Check size={12} aria-hidden="true" /> : String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-[9px] font-semibold uppercase tracking-[0.14em]",
                            index === step ? "text-espresso-800" : index < step ? "text-espresso-600" : "text-espresso-500/45",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-3 block h-px w-full",
                          index <= step ? "bg-bronze-500" : "bg-espresso-900/10",
                        )}
                      />
                    </button>
                  </li>
                ))}
              </ol>

              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  if (step < 3) {
                    handleNext();
                  } else {
                    handleSubmit();
                  }
                }}
                className="mt-8 border border-espresso-900/12 bg-ivory-50 p-5 sm:p-8"
              >
                <p className="eyebrow">{l("Paso", "Step")} {String(step + 1).padStart(2, "0")} / 04</p>
                <h2 className="mt-2 font-serif text-3xl text-espresso-800">{steps[step].title}</h2>

                {draftCodes.length > 0 && step === 2 ? (
                  <div className="mt-5 border border-bronze-500/35 bg-bronze-500/[0.08] px-4 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-800">
                      {l("Selección recuperada del catálogo", "Selection restored from the catalogue")}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-espresso-600/80">
                      {l(
                        `${draftCodes.length} referencias guardadas en este navegador. Esta cotización se emite sobre la referencia principal; las demás se incluyen como referencias adicionales.`,
                        `${draftCodes.length} references saved in this browser. This quotation is issued for the primary reference; the others are included as additional references.`,
                      )}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {draftCodes.map((code) => (
                        <span
                          key={code}
                          className={cn(
                            "border px-2 py-0.5 text-[8px] uppercase tracking-[0.08em]",
                            code === product.code
                              ? "border-bronze-500 bg-bronze-500 text-espresso-950"
                              : "border-espresso-900/20 text-espresso-600",
                          )}
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {step === 0 ? (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <TextField
                      id="company"
                      label={l("Empresa", "Company")}
                      value={form.company}
                      onChange={(value) => setField("company", value)}
                      error={errors.company}
                      placeholder="Nordic Roast GmbH"
                      autoComplete="organization"
                      className="sm:col-span-2"
                    />
                    <TextField
                      id="country"
                      label={l("País", "Country")}
                      value={form.country}
                      onChange={(value) => setField("country", value)}
                      error={errors.country}
                      placeholder="Alemania"
                      autoComplete="country-name"
                    />
                    <SelectField
                      id="buyerType"
                      label={l("Tipo de comprador", "Buyer type")}
                      value={form.buyerType}
                      onChange={(value) => setField("buyerType", value)}
                      error={errors.buyerType}
                    >
                      {buyerTypes.map((type) => (
                        <option key={type} value={type}>
                          {l(type, buyerTypesEn[type] ?? type)}
                        </option>
                      ))}
                    </SelectField>
                    <TextField
                      id="website"
                      label={l("Sitio web", "Website")}
                      value={form.website}
                      onChange={(value) => setField("website", value)}
                      error={errors.website}
                      placeholder="https://empresa.com"
                      type="url"
                      inputMode="url"
                      autoComplete="url"
                      hint={l("Opcional. Nos ayuda a entender tu canal.", "Optional. It helps us understand your channel.")}
                      className="sm:col-span-2"
                      required={false}
                    />
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <TextField
                      id="contact"
                      label={l("Nombre completo", "Full name")}
                      value={form.contact}
                      onChange={(value) => setField("contact", value)}
                      error={errors.contact}
                      placeholder="Anna Lindqvist"
                      autoComplete="name"
                    />
                    <TextField
                      id="role"
                      label={l("Cargo o rol", "Role or position")}
                      value={form.role}
                      onChange={(value) => setField("role", value)}
                      error={errors.role}
                      placeholder={l("Compras internacionales", "International purchasing")}
                      autoComplete="organization-title"
                    />
                    <TextField
                      id="email"
                      label={l("Correo electrónico", "Email")}
                      value={form.email}
                      onChange={(value) => setField("email", value)}
                      error={errors.email}
                      placeholder="anna@empresa.com"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                    />
                    <TextField
                      id="phone"
                      label={l("Teléfono", "Phone")}
                      value={form.phone}
                      onChange={(value) => setField("phone", value)}
                      error={errors.phone}
                      placeholder="+49 40 0000 0000"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                    />
                    <DemoNote className="sm:col-span-2">
                      {l(
                        "Usamos estos datos únicamente para responder a tu solicitud. No compartimos tu información con terceros.",
                        "We use these details only to respond to your request. We do not share your information with third parties.",
                      )}
                    </DemoNote>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <SelectField
                      id="productCode"
                      label={l("Referencia", "Reference")}
                      value={form.productCode}
                      onChange={changeProduct}
                      error={errors.productCode}
                      className="sm:col-span-2"
                    >
                      {exportProducts.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.name} · {item.code}
                        </option>
                      ))}
                    </SelectField>

                    <div className="sm:col-span-2 border border-espresso-900/10 bg-ivory-100/70 p-4">
                      <div className="grid gap-x-6 gap-y-2 text-[11px] sm:grid-cols-2">
                        <p className="text-espresso-600">
                          <span className="text-espresso-500/60">MOQ:</span> {product.moq}
                        </p>
                        <p className="text-espresso-600">
                          <span className="text-espresso-500/60">{l("Disponible", "Available")}:</span>{" "}
                          {formatNumber(product.availableKg)} kg
                        </p>
                        <p className="text-espresso-600">
                          <span className="text-espresso-500/60">{l("Precio indicativo", "Indicative price")}:</span>{" "}
                          {formatUSD(product.indicativeUSD, 2)} / kg
                        </p>
                        <p className="text-espresso-600">
                          <span className="text-espresso-500/60">Incoterms:</span> {product.incoterms.join(" · ")}
                        </p>
                      </div>
                      <p className="mt-2 text-[10px] text-espresso-500/55">
                        {l("Presentación", "Presentation")}: {product.presentation}
                      </p>
                    </div>

                    <TextField
                      id="volume"
                      label={l("Volumen (kg)", "Volume (kg)")}
                      value={form.volume}
                      onChange={(value) => setField("volume", value)}
                      error={errors.volume}
                      placeholder={String(moq)}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      hint={l(
                        `Mínimo ${product.moq}. Se confirma disponibilidad al reservar el lote.`,
                        `Minimum ${product.moq}. Availability is confirmed when the lot is reserved.`,
                      )}
                    />
                    <SelectField
                      id="incoterm"
                      label="Incoterm"
                      value={form.incoterm}
                      onChange={(value) => setField("incoterm", value)}
                      error={errors.incoterm}
                    >
                      {product.incoterms.map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </SelectField>

                    <TextField
                      id="port"
                      label={l("Puerto o lugar de destino", "Destination port or place")}
                      value={form.port}
                      onChange={(value) => setField("port", value)}
                      error={errors.port}
                      placeholder={l("Hamburgo, Alemania", "Hamburg, Germany")}
                      hint={l(
                        "El Incoterm se confirma con un lugar nombrado.",
                        "The Incoterm is confirmed with a named place.",
                      )}
                    />
                    <TextField
                      id="targetDate"
                      label={l("Fecha objetivo", "Target date")}
                      value={form.targetDate}
                      onChange={(value) => setField("targetDate", value)}
                      error={errors.targetDate}
                      type="date"
                      inputMode="text"
                      hint={l("Sujeta a disponibilidad y tránsito.", "Subject to availability and transit.")}
                    />

                    <div className="sm:col-span-2 border-l border-bronze-500 bg-ivory-200/50 px-4 py-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-600">
                          {l("Valor indicativo", "Indicative value")}
                        </p>
                        <p className="font-serif text-2xl text-bronze-700">
                          {validVolume ? formatUSD(indicativeTotal) : "—"}
                        </p>
                      </div>
                      <p className="mt-1 text-[10px] leading-relaxed text-espresso-500/60">
                        {l(
                          "Volumen × precio indicativo. Valor no vinculante; no incluye flete, seguro ni requisitos del destino.",
                          "Volume × indicative price. Non-binding; excludes freight, insurance and destination requirements.",
                        )}
                      </p>
                    </div>

                    {extraCodes.length > 0 ? (
                      <p className="sm:col-span-2 text-[11px] leading-relaxed text-espresso-500/70">
                        {l("Referencias adicionales de tu selección", "Additional references from your selection")}:{" "}
                        <span className="text-espresso-700">{extraCodes.join(" · ")}</span>
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {step === 3 ? (
                  <div className="mt-6">
                    <dl className="divide-y divide-espresso-900/10 border-y border-espresso-900/10">
                      {summaryRows.map((row) => (
                        <div key={row.label} className="grid gap-1 py-2.5 sm:grid-cols-[160px_1fr] sm:gap-4">
                          <dt className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">{row.label}</dt>
                          <dd className="text-[12px] text-espresso-700">{row.value || "—"}</dd>
                        </div>
                      ))}
                      <div className="grid gap-1 py-2.5 sm:grid-cols-[160px_1fr] sm:gap-4">
                        <dt className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/60">
                          {l("Valor indicativo", "Indicative value")}
                        </dt>
                        <dd className="font-serif text-lg text-bronze-700">
                          {validVolume ? formatUSD(indicativeTotal) : "—"}{" "}
                          <span className="font-sans text-[9px] uppercase tracking-[0.1em] text-espresso-500/55">
                            {l("no vinculante", "non-binding")}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <label htmlFor="notes" className="label">
                        {l("Notas para el equipo comercial", "Notes for the commercial team")}{" "}
                        <span className="font-normal normal-case tracking-normal text-espresso-500/50">
                          ({l("opcional", "optional")})
                        </span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={form.notes}
                        onChange={(event) => setField("notes", event.target.value)}
                        rows={4}
                        maxLength={800}
                        placeholder={l(
                          "Empaque requerido, etiquetado, certificaciones de interés, referencias adicionales…",
                          "Required packaging, labelling, certifications of interest, additional references…",
                        )}
                        className="field resize-y"
                      />
                      <p className="mt-1 text-right text-[9px] text-espresso-500/45">{form.notes.length} / 800</p>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
                        <input
                          id="consent"
                          name="consent"
                          type="checkbox"
                          checked={form.consent}
                          onChange={(event) => setField("consent", event.target.checked)}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? "consent-error" : undefined}
                          className="checkbox mt-0.5"
                        />
                        <span className="text-[11px] leading-relaxed text-espresso-600/80">
                          {l(
                            "Autorizo a 444 CAFÉ a usar estos datos para responder a mi solicitud y confirmo que la información es correcta.",
                            "I authorise 444 CAFÉ to use these details to respond to my request and confirm the information is correct.",
                          )}
                        </span>
                      </label>
                      <div id="consent-error">
                        <FieldError>{errors.consent}</FieldError>
                      </div>
                    </div>

                    <DemoNote className="mt-5">
                      {l(
                        "Formulario de demostración: no se envía un correo real. La solicitud se guarda en este navegador y queda visible en Mi cuenta.",
                        "Demonstration form: no real email is sent. The request is stored in this browser and visible in My account.",
                      )}
                    </DemoNote>
                  </div>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-espresso-900/10 pt-5">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-600 transition-colors hover:text-bronze-700"
                    >
                      <ArrowLeft size={13} aria-hidden="true" />
                      {l("Volver", "Back")}
                    </button>
                  ) : (
                    <Link
                      href="/exportacion/catalogo"
                      className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-600 transition-colors hover:text-bronze-700"
                    >
                      <ArrowLeft size={13} aria-hidden="true" />
                      {l("Ver catálogo", "View catalogue")}
                    </Link>
                  )}

                  {step < 3 ? (
                    <Button type="submit" variant="primary" icon={<ArrowRight size={13} aria-hidden="true" />}>
                      {l("Continuar", "Continue")}
                    </Button>
                  ) : (
                    <Button type="submit" variant="primary" icon={<Send size={13} aria-hidden="true" />}>
                      {l("Enviar solicitud", "Send request")}
                    </Button>
                  )}
                </div>
              </form>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="card p-6">
                <p className="eyebrow">{l("Tu solicitud", "Your request")}</p>
                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">
                      {l("Referencia", "Reference")}
                    </dt>
                    <dd className="mt-0.5 text-[12px] text-espresso-700">{product.code}</dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">
                      {l("Volumen", "Volume")}
                    </dt>
                    <dd className="mt-0.5 text-[12px] text-espresso-700">
                      {validVolume ? `${formatNumber(volume)} kg` : l("Pendiente", "Pending")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">
                      {l("Valor indicativo", "Indicative value")}
                    </dt>
                    <dd className="mt-0.5 font-serif text-xl text-bronze-700">
                      {validVolume ? formatUSD(indicativeTotal) : "—"}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 border-t border-espresso-900/10 pt-3 text-[10px] leading-relaxed text-espresso-500/60">
                  {l(
                    "Valor no vinculante. La cotización formal se emite después de validar disponibilidad, flete y requisitos.",
                    "Non-binding. The formal quotation is issued after validating availability, freight and requirements.",
                  )}
                </p>
              </div>

              <div className="card p-6">
                <p className="eyebrow">{l("Qué sucede después", "What happens next")}</p>
                <ol className="mt-4 space-y-4">
                  {[
                    {
                      icon: Clock3,
                      title: l("Revisión en 48 h hábiles", "Review within 48 business hours"),
                      text: l(
                        "Validamos disponibilidad, empaque y requisitos del destino.",
                        "We validate availability, packaging and destination requirements.",
                      ),
                    },
                    {
                      icon: FileText,
                      title: l("Propuesta y muestra", "Proposal and sample"),
                      text: l(
                        "Enviamos precio, ficha de lote y opciones de muestra.",
                        "We send pricing, lot sheet and sample options.",
                      ),
                    },
                    {
                      icon: ShieldCheck,
                      title: l("Reserva y documentos", "Reservation and documents"),
                      text: l(
                        "Confirmamos lote, Incoterm y documentación de la operación.",
                        "We confirm lot, Incoterm and shipment documentation.",
                      ),
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.title} className="flex gap-3">
                        <Icon size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-bronze-600" />
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-espresso-800">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-espresso-500/70">{item.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="border border-espresso-900/12 bg-ivory-50 p-6">
                <div className="flex items-center gap-2">
                  <Mail size={14} aria-hidden="true" className="text-bronze-600" />
                  <p className="eyebrow">{l("¿Es urgente?", "Is it urgent?")}</p>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-espresso-600/80">
                  {l(
                    "Escríbenos directamente y menciona la referencia del producto.",
                    "Write to us directly and mention the product reference.",
                  )}
                </p>
                <a
                  href="mailto:exportaciones@444cafe.com"
                  className="mt-2 inline-block text-[12px] font-medium text-bronze-700 underline decoration-bronze-500/40 underline-offset-4 transition-colors hover:text-espresso-800"
                >
                  exportaciones@444cafe.com
                </a>
                <Link
                  href="/contacto"
                  className="mt-4 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso-600 transition-colors hover:text-bronze-700"
                >
                  {l("Ir a contacto", "Go to contact")}
                  <ArrowUpRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-espresso-900/10 bg-ivory-50">
        <div className="container-x py-10">
          <SectionHeading
            eyebrow={l("Antes de enviar", "Before you send")}
            title={l("Una cotización es el inicio de una conversación.", "A quotation is the start of a conversation.")}
            intro={l(
              "Los valores de este formulario son indicativos y no constituyen una oferta vinculante. La disponibilidad del lote, el flete y los requisitos del destino se confirman en la propuesta formal.",
              "The values in this form are indicative and do not constitute a binding offer. Lot availability, freight and destination requirements are confirmed in the formal proposal.",
            )}
          />
        </div>
      </section>
    </>
  );
}
