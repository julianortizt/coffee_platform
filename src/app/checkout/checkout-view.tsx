"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  CreditCard,
  Info,
  Landmark,
  Lock,
  Mail,
  Package,
  QrCode,
  RefreshCw,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Price } from "@/components/price";
import { Breadcrumbs, Button, Eyebrow, Tag } from "@/components/ui";
import { CheckoutProgress } from "@/components/commerce/checkout/checkout-progress";
import { CheckoutOrderSummary } from "@/components/commerce/checkout/order-summary";
import { InputField, TextareaField } from "@/components/commerce/checkout/fields";
import { useCommerce, type Order } from "@/lib/commerce";
import { useLocale } from "@/lib/i18n";
import { cn, formatDate } from "@/lib/utils";

type ShippingMethodId = "standard" | "express" | "pickup";
type PaymentMethodId = "card" | "pse" | "cod";

const FREE_SHIPPING_COP = 250000;

const SHIPPING_METHODS: Array<{ id: ShippingMethodId; priceCOP: number }> = [
  { id: "standard", priceCOP: 12000 },
  { id: "express", priceCOP: 24000 },
  { id: "pickup", priceCOP: 0 },
];

const PAYMENT_METHODS: PaymentMethodId[] = ["card", "pse", "cod"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CheckoutView() {
  const { cart, subtotalCOP, account, placeOrder, hydrated } = useCommerce();
  const { l, locale } = useLocale();
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState<Order | null>(null);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [shipping, setShipping] = useState({
    department: "",
    city: "",
    address: "",
    notes: "",
    method: "standard" as ShippingMethodId,
  });
  const [payment, setPayment] = useState({
    method: "card" as PaymentMethodId,
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!account) return;
    setContact((previous) => ({
      name: previous.name || account.name,
      email: previous.email || account.email,
      phone: previous.phone || account.phone || "",
    }));
  }, [account]);

  const shippingMeta = (id: ShippingMethodId) => {
    switch (id) {
      case "express":
        return {
          label: l("Envío express", "Express shipping"),
          detail: l(
            "1–2 días hábiles en ciudades principales. Seguimiento prioritario.",
            "1–2 business days in main cities. Priority tracking.",
          ),
        };
      case "pickup":
        return {
          label: l("Recogida en Cali", "Pickup in Cali"),
          detail: l(
            "Punto de recogida 444 en Cali, sin costo. Te escribimos para coordinar.",
            "444 pickup point in Cali, free of charge. We will contact you to coordinate.",
          ),
        };
      default:
        return {
          label: l("Envío estándar", "Standard shipping"),
          detail: l(
            "2–4 días hábiles a todo el país. Gratis desde $250.000 COP.",
            "2–4 business days nationwide. Free from $250,000 COP.",
          ),
        };
    }
  };

  const paymentMeta = (id: PaymentMethodId) => {
    switch (id) {
      case "pse":
        return {
          label: l("PSE demo", "PSE demo"),
          detail: l("Débito desde tu banco", "Bank debit"),
        };
      case "cod":
        return {
          label: l("Contra entrega", "Cash on delivery"),
          detail: l("Pagas al recibir", "Pay on delivery"),
        };
      default:
        return {
          label: l("Tarjeta débito/crédito", "Debit/credit card"),
          detail: l("Datos de demostración", "Demo details"),
        };
    }
  };

  const paymentLabel = (id: PaymentMethodId) =>
    id === "card"
      ? l("Tarjeta de crédito/débito (demo)", "Credit/debit card (demo)")
      : id === "pse"
        ? l("PSE (demo)", "PSE (demo)")
        : l("Contra entrega", "Cash on delivery");

  const selectedShipping =
    SHIPPING_METHODS.find((method) => method.id === shipping.method) ?? SHIPPING_METHODS[0];
  const shippingCOP =
    shipping.method === "standard" && subtotalCOP >= FREE_SHIPPING_COP
      ? 0
      : selectedShipping?.priceCOP ?? 0;
  const totalCOP = subtotalCOP + shippingCOP;

  const steps = [l("Contacto", "Contact"), l("Envío", "Shipping"), l("Pago", "Payment")];
  const stepTitles = [
    l("¿Dónde te encontramos?", "Where can we reach you?"),
    l("¿Cómo lo enviamos?", "How should we send it?"),
    l("¿Cómo quieres pagar?", "How would you like to pay?"),
  ];
  const stepIntros = [
    l(
      "Usaremos estos datos para confirmar tu pedido y enviarte el seguimiento.",
      "We will use these details to confirm your order and send your tracking.",
    ),
    l(
      "Enviamos desde Cali con empaque protector. Elige el ritmo que necesitas.",
      "We ship from Cali in protective packaging. Choose the pace you need.",
    ),
    l(
      "Este checkout es una demostración: no se procesan pagos reales ni se almacenan datos de tarjeta.",
      "This checkout is a demo: no real payments are processed and no card data is stored.",
    ),
  ];

  const clearError = (key: string) =>
    setErrors((previous) => {
      if (!(key in previous)) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });

  const validate = (target: number) => {
    const next: Record<string, string> = {};

    if (target === 0) {
      if (contact.name.trim().length < 2) {
        next.name = l("Escribe tu nombre completo.", "Please enter your full name.");
      }
      if (!EMAIL_PATTERN.test(contact.email.trim())) {
        next.email = l("Escribe un correo electrónico válido.", "Enter a valid email address.");
      }
      if (contact.phone.replace(/\D/g, "").length < 7) {
        next.phone = l("Escribe un teléfono de contacto válido.", "Enter a valid contact phone number.");
      }
    }

    if (target === 1) {
      if (!shipping.department.trim()) {
        next.department = l("Indica tu departamento.", "Enter your department.");
      }
      if (!shipping.city.trim()) {
        next.city = l("Indica tu ciudad o municipio.", "Enter your city or municipality.");
      }
      if (!shipping.address.trim()) {
        next.address = l(
          "Escribe la dirección completa de entrega.",
          "Enter the full delivery address.",
        );
      }
    }

    if (target === 2) {
      if (payment.method === "card") {
        if (payment.cardName.trim().length < 3) {
          next.cardName = l("Escribe el nombre del titular.", "Enter the cardholder name.");
        }
        if (payment.cardNumber.replace(/\D/g, "").length < 15) {
          next.cardNumber = l(
            "Usa 16 dígitos de prueba: 4242 4242 4242 4242.",
            "Use 16 test digits: 4242 4242 4242 4242.",
          );
        }
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.cardExpiry)) {
          next.cardExpiry = l("Usa el formato MM/AA.", "Use MM/YY format.");
        }
        if (payment.cardCvv.replace(/\D/g, "").length < 3) {
          next.cardCvv = l("El CVV debe tener 3 o 4 dígitos.", "CVV must be 3 or 4 digits.");
        }
      }
      if (!terms) {
        next.terms = l(
          "Debes aceptar los términos para continuar.",
          "You must accept the terms to continue.",
        );
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const focusPanel = () => {
    const heading = document.getElementById("checkout-step-heading");
    heading?.focus({ preventScroll: true });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate(step)) return;

    if (step < 2) {
      setStep(step + 1);
      setErrors({});
      focusPanel();
      return;
    }

    const order = placeOrder({
      customer: {
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        city: `${shipping.city.trim()}, ${shipping.department.trim()}`,
        address: shipping.address.trim(),
        notes: shipping.notes.trim() || undefined,
      },
      payment: paymentLabel(payment.method),
      shippingMethod: shippingMeta(shipping.method).label,
      shippingCOP,
    });

    setConfirmed(order);
    setTerms(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setStep((previous) => Math.max(0, previous - 1));
    setErrors({});
    focusPanel();
  };

  if (!hydrated) {
    return (
      <>
        <CheckoutHero />
        <CheckoutSkeleton />
      </>
    );
  }

  if (confirmed) {
    return <CheckoutConfirmation order={confirmed} dateLocale={locale === "en" ? "en-US" : "es-CO"} />;
  }

  if (cart.length === 0) {
    return (
      <>
        <CheckoutHero />
        <CheckoutEmpty />
      </>
    );
  }

  return (
    <>
      <CheckoutHero />
      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <CheckoutProgress current={step} labels={steps} />

            <div className="mt-8 border border-espresso-900/10 bg-ivory-50 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">
                    {l("Paso", "Step")} 0{step + 1} · 03
                  </p>
                  <h2
                    id="checkout-step-heading"
                    tabIndex={-1}
                    className="mt-2 font-serif text-3xl leading-tight text-espresso-800 outline-none sm:text-4xl"
                  >
                    {stepTitles[step]}
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-espresso-600/75">
                    {stepIntros[step]}
                  </p>
                </div>
                <span className="flex items-center gap-2 border border-bronze-500/25 bg-bronze-500/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-bronze-700">
                  <Lock size={11} aria-hidden="true" />
                  {l("Demo funcional", "Functional demo")}
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-8">
                {step === 0 ? (
                  <div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <InputField
                        id="checkout-name"
                        label={l("Nombre completo", "Full name")}
                        value={contact.name}
                        onChange={(value) => {
                          setContact((previous) => ({ ...previous, name: value }));
                          clearError("name");
                        }}
                        error={errors.name}
                        autoComplete="name"
                        placeholder={l("María Fernanda Gómez", "María Fernanda Gómez")}
                        required
                        className="sm:col-span-2"
                      />
                      <InputField
                        id="checkout-email"
                        label={l("Correo electrónico", "Email address")}
                        type="email"
                        value={contact.email}
                        onChange={(value) => {
                          setContact((previous) => ({ ...previous, email: value }));
                          clearError("email");
                        }}
                        error={errors.email}
                        autoComplete="email"
                        inputMode="email"
                        placeholder="nombre@correo.com"
                        required
                      />
                      <InputField
                        id="checkout-phone"
                        label={l("Teléfono", "Phone")}
                        type="tel"
                        value={contact.phone}
                        onChange={(value) => {
                          setContact((previous) => ({ ...previous, phone: value }));
                          clearError("phone");
                        }}
                        error={errors.phone}
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="+57 300 000 0000"
                        required
                      />
                    </div>
                    <p className="mt-6 border-t border-espresso-900/10 pt-4 text-[11px] leading-relaxed text-espresso-500/65">
                      {l("¿Ya tienes cuenta? ", "Already have an account? ")}
                      <Link href="/cuenta" className="text-bronze-700 underline-offset-4 hover:underline">
                        {l("Ingresa aquí", "Sign in here")}
                      </Link>
                      {l(
                        ". También puedes continuar como invitado.",
                        ". You can also continue as a guest.",
                      )}
                    </p>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <InputField
                        id="checkout-department"
                        label={l("Departamento", "Department")}
                        value={shipping.department}
                        onChange={(value) => {
                          setShipping((previous) => ({ ...previous, department: value }));
                          clearError("department");
                        }}
                        error={errors.department}
                        autoComplete="address-level1"
                        placeholder={l("Valle del Cauca", "Valle del Cauca")}
                        required
                      />
                      <InputField
                        id="checkout-city"
                        label={l("Ciudad o municipio", "City or municipality")}
                        value={shipping.city}
                        onChange={(value) => {
                          setShipping((previous) => ({ ...previous, city: value }));
                          clearError("city");
                        }}
                        error={errors.city}
                        autoComplete="address-level2"
                        placeholder={l("Cali", "Cali")}
                        required
                      />
                      <InputField
                        id="checkout-address"
                        label={l("Dirección de entrega", "Delivery address")}
                        value={shipping.address}
                        onChange={(value) => {
                          setShipping((previous) => ({ ...previous, address: value }));
                          clearError("address");
                        }}
                        error={errors.address}
                        autoComplete="street-address"
                        placeholder={l("Calle 9 #44-44, barrio Granada", "Calle 9 #44-44, Granada")}
                        required
                        className="sm:col-span-2"
                      />
                      <TextareaField
                        id="checkout-notes"
                        label={l("Indicaciones", "Delivery notes")}
                        value={shipping.notes}
                        onChange={(value) => setShipping((previous) => ({ ...previous, notes: value }))}
                        hint={l(
                          "Torre, apartamento, referencias o instrucciones para el repartidor.",
                          "Tower, apartment, landmarks or instructions for the courier.",
                        )}
                        placeholder={l("Apartamento 402, portería con citófono.", "Apartment 402, call box at the gate.")}
                        rows={3}
                        className="sm:col-span-2"
                      />
                    </div>

                    <fieldset className="mt-8">
                      <legend className="label">{l("Método de envío", "Shipping method")}</legend>
                      <div className="grid gap-3">
                        {SHIPPING_METHODS.map((method) => {
                          const meta = shippingMeta(method.id);
                          const selected = shipping.method === method.id;
                          const cost =
                            method.id === "standard" && subtotalCOP >= FREE_SHIPPING_COP
                              ? 0
                              : method.priceCOP;
                          return (
                            <label
                              key={method.id}
                              className={cn(
                                "flex cursor-pointer items-start gap-4 border p-4 transition-colors",
                                selected
                                  ? "border-bronze-500 bg-bronze-500/[0.06]"
                                  : "border-espresso-900/15 bg-ivory-50 hover:border-bronze-500/50",
                              )}
                            >
                              <input
                                type="radio"
                                name="shippingMethod"
                                value={method.id}
                                checked={selected}
                                onChange={() =>
                                  setShipping((previous) => ({ ...previous, method: method.id }))
                                }
                                className="mt-1 accent-bronze-500"
                              />
                              <span className="flex flex-1 flex-wrap items-start justify-between gap-3">
                                <span>
                                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-800">
                                    {meta.label}
                                  </span>
                                  <span className="mt-1 block text-[11px] leading-relaxed text-espresso-500/70">
                                    {meta.detail}
                                  </span>
                                </span>
                                {cost === 0 ? (
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                                    {l("Gratis", "Free")}
                                  </span>
                                ) : (
                                  <Price amountCOP={cost} className="text-sm text-espresso-800" />
                                )}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {shipping.method === "pickup" ? (
                      <div className="mt-4 flex items-start gap-3 border border-espresso-900/10 bg-ivory-100/60 p-4">
                        <Info size={14} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                        <p className="text-[11px] leading-relaxed text-espresso-600/75">
                          {l(
                            "Recoges en nuestro punto de Cali. Te escribiremos cuando tu pedido esté listo; no necesitas dirección de envío, pero sí tus datos de contacto.",
                            "You will collect at our Cali pickup point. We will message you when your order is ready; no shipping address is needed, but we do need your contact details.",
                          )}
                        </p>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {step === 2 ? (
                  <div>
                    <fieldset>
                      <legend className="label">{l("Método de pago", "Payment method")}</legend>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {PAYMENT_METHODS.map((method) => {
                          const meta = paymentMeta(method);
                          const selected = payment.method === method;
                          const Icon = method === "card" ? CreditCard : method === "pse" ? Landmark : Banknote;
                          return (
                            <label
                              key={method}
                              className={cn(
                                "flex cursor-pointer flex-col gap-3 border p-4 transition-colors",
                                selected
                                  ? "border-bronze-500 bg-bronze-500/[0.06]"
                                  : "border-espresso-900/15 bg-ivory-50 hover:border-bronze-500/50",
                              )}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                value={method}
                                checked={selected}
                                onChange={() => {
                                  setPayment((previous) => ({ ...previous, method }));
                                  setErrors({});
                                }}
                                className="sr-only"
                              />
                              <span className="flex items-center justify-between">
                                <Icon
                                  size={17}
                                  className={selected ? "text-bronze-700" : "text-espresso-500/60"}
                                  aria-hidden="true"
                                />
                                <span
                                  className={cn(
                                    "flex h-3.5 w-3.5 items-center justify-center rounded-full border",
                                    selected ? "border-bronze-500" : "border-espresso-900/25",
                                  )}
                                >
                                  {selected ? <span className="h-1.5 w-1.5 rounded-full bg-bronze-500" /> : null}
                                </span>
                              </span>
                              <span>
                                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso-800">
                                  {meta.label}
                                </span>
                                <span className="mt-1 block text-[10px] leading-relaxed text-espresso-500/65">
                                  {meta.detail}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-bronze-700">
                      <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                      {l(
                        "Demostración funcional: no se procesan pagos reales. No ingreses datos de tarjeta verdaderos.",
                        "Functional demo: no real payments are processed. Do not enter real card details.",
                      )}
                    </p>

                    {payment.method === "card" ? (
                      <div className="mt-5 border border-espresso-900/10 bg-ivory-100/60 p-5">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-700">
                            {l("Tarjeta de prueba", "Test card")}
                          </p>
                          <span className="tag">Demo</span>
                        </div>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <InputField
                            id="card-name"
                            label={l("Titular de la tarjeta", "Cardholder name")}
                            value={payment.cardName}
                            onChange={(value) => {
                              setPayment((previous) => ({ ...previous, cardName: value }));
                              clearError("cardName");
                            }}
                            error={errors.cardName}
                            autoComplete="cc-name"
                            placeholder={l("Como aparece en la tarjeta", "As shown on the card")}
                            required
                            className="sm:col-span-2"
                          />
                          <InputField
                            id="card-number"
                            label={l("Número de tarjeta", "Card number")}
                            value={payment.cardNumber}
                            onChange={(value) => {
                              const digits = value.replace(/\D/g, "").slice(0, 16);
                              const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
                              setPayment((previous) => ({ ...previous, cardNumber: formatted }));
                              clearError("cardNumber");
                            }}
                            error={errors.cardNumber}
                            inputMode="numeric"
                            autoComplete="cc-number"
                            placeholder="4242 4242 4242 4242"
                            maxLength={19}
                            required
                            className="sm:col-span-2"
                          />
                          <InputField
                            id="card-expiry"
                            label={l("Vencimiento", "Expiry")}
                            value={payment.cardExpiry}
                            onChange={(value) => {
                              const digits = value.replace(/\D/g, "").slice(0, 4);
                              const formatted =
                                digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
                              setPayment((previous) => ({ ...previous, cardExpiry: formatted }));
                              clearError("cardExpiry");
                            }}
                            error={errors.cardExpiry}
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="12/30"
                            maxLength={5}
                            required
                          />
                          <InputField
                            id="card-cvv"
                            label={l("CVV", "CVV")}
                            value={payment.cardCvv}
                            onChange={(value) => {
                              setPayment((previous) => ({
                                ...previous,
                                cardCvv: value.replace(/\D/g, "").slice(0, 4),
                              }));
                              clearError("cardCvv");
                            }}
                            error={errors.cardCvv}
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="123"
                            maxLength={4}
                            required
                          />
                        </div>
                        <p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-espresso-500/55">
                          <Lock size={11} className="text-bronze-600" aria-hidden="true" />
                          {l("Datos ficticios · no se almacenan", "Fictional data · never stored")}
                        </p>
                      </div>
                    ) : null}

                    {payment.method === "pse" ? (
                      <div className="mt-5 flex items-start gap-3 border border-espresso-900/10 bg-ivory-100/60 p-4">
                        <Landmark size={15} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                        <p className="text-[11px] leading-relaxed text-espresso-600/75">
                          {l(
                            "En un checkout real serías dirigido al portal de tu banco para autorizar el débito. Aquí no se abre ninguna pasarela ni se solicita clave.",
                            "In a real checkout you would be redirected to your bank portal to authorise the debit. Here no gateway opens and no password is requested.",
                          )}
                        </p>
                      </div>
                    ) : null}

                    {payment.method === "cod" ? (
                      <div className="mt-5 flex items-start gap-3 border border-espresso-900/10 bg-ivory-100/60 p-4">
                        <Banknote size={15} className="mt-0.5 shrink-0 text-bronze-600" aria-hidden="true" />
                        <p className="text-[11px] leading-relaxed text-espresso-600/75">
                          {l(
                            "Pagas en efectivo al recibir tu pedido. El repartidor confirmará el valor total antes de la entrega.",
                            "You pay in cash when your order arrives. The courier will confirm the total before delivery.",
                          )}
                        </p>
                      </div>
                    ) : null}

                    <div className="mt-6">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={terms}
                          onChange={(event) => {
                            setTerms(event.target.checked);
                            clearError("terms");
                          }}
                          aria-invalid={errors.terms ? true : undefined}
                          aria-describedby={errors.terms ? "terms-error" : undefined}
                          className="checkbox mt-0.5"
                        />
                        <span className="text-[11px] leading-relaxed text-espresso-600/80">
                          {l(
                            "Acepto los términos de compra y la política de tratamiento de datos. Entiendo que este checkout es una demostración y que no se realizará ningún cobro.",
                            "I accept the purchase terms and the data processing policy. I understand this checkout is a demo and no charge will be made.",
                          )}
                        </span>
                      </label>
                      {errors.terms ? (
                        <p
                          id="terms-error"
                          role="alert"
                          className="mt-2 flex items-start gap-1.5 text-[11px] text-bronze-700"
                        >
                          <AlertCircle size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                          {errors.terms}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-espresso-900/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step === 0 ? (
                    <Link
                      href="/carrito"
                      className="group inline-flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-600 transition-colors hover:text-bronze-700"
                    >
                      <ArrowLeft
                        size={13}
                        className="transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                      {l("Volver al carrito", "Back to cart")}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={goBack}
                      className="group inline-flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-600 transition-colors hover:text-bronze-700"
                    >
                      <ArrowLeft
                        size={13}
                        className="transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                      {l("Volver", "Back")}
                    </button>
                  )}

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <span>
                      {step < 2 ? l("Continuar", "Continue") : l("Confirmar pedido", "Place order")}
                    </span>
                    {step < 2 ? (
                      <ArrowRight size={14} aria-hidden="true" />
                    ) : (
                      <Check size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <aside className="order-first h-fit lg:order-none lg:sticky lg:top-24">
            <CheckoutOrderSummary
              items={cart}
              subtotalCOP={subtotalCOP}
              shippingCOP={shippingCOP}
              totalCOP={totalCOP}
              shippingLabel={shippingMeta(shipping.method).label}
            />
            <div className="mt-4 grid gap-2.5 border border-espresso-900/10 bg-ivory-50 p-4">
              {[
                { icon: Truck, text: l("Envío nacional 2–4 días", "National shipping in 2–4 days") },
                { icon: QrCode, text: l("Trazabilidad por lote", "Lot-level traceability") },
                { icon: RefreshCw, text: l("Suscripciones flexibles", "Flexible subscriptions") },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <p
                    key={item.text}
                    className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-espresso-500/65"
                  >
                    <Icon size={12} className="text-bronze-600" aria-hidden="true" />
                    {item.text}
                  </p>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function CheckoutHero() {
  const { l } = useLocale();
  return (
    <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
      <Artwork variant="contour" className="absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/90 to-espresso-950/45" />
      <div className="container-x relative z-10 py-10 sm:py-14">
        <Breadcrumbs
          items={[{ label: l("Carrito", "Cart"), href: "/carrito" }, { label: l("Checkout", "Checkout") }]}
        />
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="light">{l("Checkout", "Checkout")}</Eyebrow>
            <h1 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">
              {l("Finalizar compra", "Checkout")}
            </h1>
            <p className="lead-light mt-4 max-w-xl text-sm sm:text-base">
              {l(
                "Tres pasos, envío nacional y una demostración transparente: sin pagos reales, sin sorpresas.",
                "Three steps, national shipping and a transparent demo: no real payments, no surprises.",
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:mb-1">
            <Tag tone="light">
              <Lock size={11} aria-hidden="true" />
              {l("Demo funcional", "Functional demo")}
            </Tag>
            <span className="text-[9px] uppercase tracking-[0.16em] text-ivory-300/50">
              {l("3 pasos · ~2 minutos", "3 steps · ~2 minutes")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckoutConfirmation({ order, dateLocale }: { order: Order; dateLocale: string }) {
  const { l } = useLocale();
  const firstName = order.customer.name.split(/\s+/)[0] || order.customer.name;
  const nextSteps = [
    {
      icon: Mail,
      title: l("Confirmación por correo", "Email confirmation"),
      text: l(
        `Enviamos el resumen a ${order.customer.email}.`,
        `We sent the summary to ${order.customer.email}.`,
      ),
    },
    {
      icon: Package,
      title: l("Tostión y empaque", "Roasting and packing"),
      text: l(
        "Preparamos tu café y asignamos el lote correspondiente a cada bolsa.",
        "We prepare your coffee and assign the corresponding lot to each bag.",
      ),
    },
    {
      icon: Truck,
      title: l("Envío y guía", "Shipping and tracking"),
      text: l(
        "Recibirás la guía de envío y podrás seguir el lote desde Trazabilidad.",
        "You will receive the shipping guide and can follow the lot from Traceability.",
      ),
    },
  ];

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
        <Artwork variant="cupping" className="absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/90 to-espresso-950/45" />
        <div className="container-x relative z-10 py-10 sm:py-14">
          <Breadcrumbs
            items={[{ label: l("Checkout", "Checkout") }, { label: l("Confirmación", "Confirmation") }]}
          />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
            <div>
              <Tag tone="light">
                <CheckCircle2 size={12} aria-hidden="true" />
                {l("Confirmado", "Confirmed")}
              </Tag>
              <h1 className="display mt-5 text-4xl sm:text-6xl">
                {l("Pedido confirmado", "Order confirmed")}
              </h1>
              <p className="lead-light mt-4 max-w-lg text-sm sm:text-base">
                {l(
                  `Gracias, ${firstName}. Recibimos tu pedido y ya estamos preparando el café.`,
                  `Thank you, ${firstName}. We received your order and are already preparing your coffee.`,
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/cuenta" variant="primary" icon={<ArrowRight size={14} />}>
                  {l("Ver mi cuenta", "View my account")}
                </Button>
                <Button href="/trazabilidad" variant="outline-light">
                  {l("Consultar trazabilidad", "Check traceability")}
                </Button>
              </div>
              <p className="mt-7 flex items-start gap-2 text-[10px] leading-relaxed text-ivory-300/55">
                <Info size={12} className="mt-0.5 shrink-0 text-bronze-300" aria-hidden="true" />
                {l(
                  "Demostración funcional: no se procesaron pagos reales. Este pedido vive solo en este navegador.",
                  "Functional demo: no real payments were processed. This order exists only in this browser.",
                )}
              </p>
            </div>

            <div className="border border-ivory-100/15 bg-espresso-800/85 p-6">
              <p className="eyebrow-light">{l("Número de pedido", "Order number")}</p>
              <p className="mt-2 font-serif text-3xl leading-none text-bronze-300">{order.id}</p>
              <dl className="mt-5 space-y-3 border-t border-ivory-100/10 pt-5 text-[11px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ivory-300/50">{l("Estado", "Status")}</dt>
                  <dd className="uppercase tracking-[0.12em] text-ivory-100">{order.status}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ivory-300/50">{l("Fecha", "Date")}</dt>
                  <dd className="text-ivory-200">{formatDate(order.createdAt, dateLocale)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ivory-300/50">{l("Pago", "Payment")}</dt>
                  <dd className="text-right text-ivory-200">{order.payment}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ivory-300/50">{l("Envío", "Shipping")}</dt>
                  <dd className="text-right text-ivory-200">{order.shippingMethod}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <div className="card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-espresso-900/10 pb-4">
                <h2 className="font-serif text-2xl text-espresso-800">
                  {l("Datos de entrega", "Delivery details")}
                </h2>
                <Tag>{l("Entrega", "Delivery")}</Tag>
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/60">
                    {l("Recibe", "Recipient")}
                  </p>
                  <p className="mt-2 text-sm text-espresso-800">{order.customer.name}</p>
                  <p className="mt-1 text-xs text-espresso-500/75">{order.customer.phone}</p>
                  <p className="mt-1 text-xs text-espresso-500/75">{order.customer.email}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-espresso-500/60">
                    {l("Dirección", "Address")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-espresso-800">
                    {order.customer.address}
                  </p>
                  <p className="mt-1 text-xs text-espresso-500/75">{order.customer.city}</p>
                </div>
              </div>
              {order.customer.notes ? (
                <p className="mt-5 border-t border-espresso-900/10 pt-4 text-xs leading-relaxed text-espresso-500/75">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-espresso-500/55">
                    {l("Indicaciones", "Notes")}:
                  </span>{" "}
                  {order.customer.notes}
                </p>
              ) : null}
            </div>

            <div className="card mt-6 p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-espresso-800">
                {l("Próximos pasos", "Next steps")}
              </h2>
              <ol className="mt-5 divide-y divide-espresso-900/10">
                {nextSteps.map((next, index) => {
                  const Icon = next.icon;
                  return (
                    <li key={next.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-bronze-500/30 text-bronze-700">
                        <Icon size={15} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-800">
                          0{index + 1} · {next.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-espresso-500/75">{next.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/cafes"
                className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-700 transition-colors hover:text-bronze-700"
              >
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                {l("Seguir explorando cafés", "Keep exploring coffees")}
              </Link>
              <Link
                href="/contacto"
                className="text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso-500/60 underline-offset-4 transition-colors hover:text-bronze-700 hover:underline"
              >
                {l("¿Dudas? Escríbenos", "Questions? Contact us")}
              </Link>
            </div>
          </div>

          <aside className="h-fit">
            <CheckoutOrderSummary
              items={order.items}
              subtotalCOP={order.subtotalCOP}
              shippingCOP={order.shippingCOP}
              totalCOP={order.totalCOP}
              shippingLabel={order.shippingMethod}
              showCouponNote={false}
            />
          </aside>
        </div>
      </section>
    </>
  );
}

function CheckoutEmpty() {
  const { l } = useLocale();
  return (
    <section className="container-x py-12 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-bronze-500/30 text-bronze-600">
          <ShoppingBag size={22} aria-hidden="true" />
        </span>
        <h2 className="display mt-6 text-4xl text-espresso-800 sm:text-5xl">
          {l("Tu carrito está vacío", "Your cart is empty")}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-espresso-600/80">
          {l(
            "No hay nada para pagar todavía. Elige tu café y vuelve cuando estés listo: tu selección te espera.",
            "There is nothing to pay for yet. Choose your coffee and come back when you are ready: your selection will be waiting.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/cafes" variant="primary" icon={<ArrowRight size={14} />}>
            {l("Explorar cafés", "Explore coffees")}
          </Button>
          <Button href="/carrito" variant="outline">
            {l("Ir al carrito", "Go to cart")}
          </Button>
        </div>
        <div className="mx-auto mt-10 flex max-w-md flex-wrap justify-center gap-x-8 gap-y-3 border-t border-espresso-900/10 pt-6 text-[10px] uppercase tracking-[0.14em] text-espresso-500/60">
          <span className="flex items-center gap-2">
            <Lock size={11} className="text-bronze-600" aria-hidden="true" />
            {l("Pago demo", "Demo payment")}
          </span>
          <span className="flex items-center gap-2">
            <Truck size={11} className="text-bronze-600" aria-hidden="true" />
            {l("Envío nacional", "National shipping")}
          </span>
          <span className="flex items-center gap-2">
            <QrCode size={11} className="text-bronze-600" aria-hidden="true" />
            {l("Trazabilidad", "Traceability")}
          </span>
        </div>
      </div>
    </section>
  );
}

function CheckoutSkeleton() {
  const { l } = useLocale();
  return (
    <section
      className="container-x py-10 sm:py-14"
      aria-busy="true"
      aria-label={l("Cargando checkout", "Loading checkout")}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <div>
          <div className="flex gap-4">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-8 flex-1 bg-espresso-900/[0.07]" />
            ))}
          </div>
          <div className="mt-8 h-[540px] border border-espresso-900/10 bg-ivory-50 p-8">
            <div className="h-3 w-20 bg-espresso-900/10" />
            <div className="mt-4 h-8 w-2/3 bg-espresso-900/10" />
            <div className="mt-3 h-3 w-1/2 bg-espresso-900/[0.07]" />
            <div className="mt-10 space-y-5">
              <div className="h-12 w-full bg-espresso-900/[0.07]" />
              <div className="h-12 w-full bg-espresso-900/[0.07]" />
              <div className="h-12 w-2/3 bg-espresso-900/[0.07]" />
            </div>
          </div>
        </div>
        <div className="order-first h-[420px] border border-espresso-900/10 bg-ivory-50 p-6 lg:order-none">
          <div className="h-6 w-40 bg-espresso-900/10" />
          <div className="mt-7 space-y-4">
            {[0, 1].map((row) => (
              <div key={row} className="flex gap-3">
                <div className="h-14 w-10 bg-espresso-900/[0.07]" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-3/4 bg-espresso-900/10" />
                  <div className="h-2 w-1/2 bg-espresso-900/[0.07]" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 h-3 w-full bg-espresso-900/[0.07]" />
          <div className="mt-3 h-3 w-2/3 bg-espresso-900/[0.07]" />
        </div>
      </div>
    </section>
  );
}
