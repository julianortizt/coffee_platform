"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, ChevronDown, RotateCcw } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { exportProducts } from "@/data/export";
import { Button, CTABand, PageHero } from "@/components/ui";
import { DemoNote, formatNumber, formatUSD } from "@/components/trade/shared";
import { cn } from "@/lib/utils";

type IncotermCode = "EXW" | "FOB" | "CFR" | "CIF" | "DAP";

type RegionOption = {
  id: string;
  label: string;
  labelEn: string;
  freight: number;
  insurance: number;
};

const regionOptions: RegionOption[] = [
  { id: "norteamerica", label: "Norteamérica", labelEn: "North America", freight: 1.15, insurance: 0.55 },
  { id: "union-europea", label: "Unión Europea", labelEn: "European Union", freight: 1.45, insurance: 0.75 },
  { id: "asia", label: "Asia", labelEn: "Asia", freight: 1.95, insurance: 1.05 },
  { id: "latinoamerica", label: "Latinoamérica", labelEn: "Latin America", freight: 0.85, insurance: 0.45 },
];

const incotermOptions: Array<{ code: IncotermCode; label: string }> = [
  { code: "EXW", label: "EXW — Ex Works" },
  { code: "FOB", label: "FOB — Free On Board" },
  { code: "CFR", label: "CFR — Cost and Freight" },
  { code: "CIF", label: "CIF — Cost, Insurance and Freight" },
  { code: "DAP", label: "DAP — Delivered at Place" },
];

const defaults = {
  productCode: "444-GREEN-HUI",
  customPrice: "6.00",
  volume: "1000",
  incoterm: "FOB" as IncotermCode,
  region: "union-europea",
  packaging: "0.35",
  logistics: "0.18",
  docs: "450",
  misc: "3",
  target: "8.50",
};

function NumberInput({
  id,
  label,
  value,
  onChange,
  suffix,
  hint,
  step = "0.01",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix: string;
  hint?: string;
  step?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type="number"
          min="0"
          step={step}
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="field pr-16"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] uppercase tracking-[0.1em] text-espresso-500/55">
          {suffix}
        </span>
      </div>
      {hint ? <p className="mt-1.5 text-[10px] leading-relaxed text-espresso-500/55">{hint}</p> : null}
    </div>
  );
}

export function ExportCalculatorView() {
  const { l } = useLocale();
  const [productCode, setProductCode] = useState(defaults.productCode);
  const [customPrice, setCustomPrice] = useState(defaults.customPrice);
  const [volume, setVolume] = useState(defaults.volume);
  const [incoterm, setIncoterm] = useState<IncotermCode>(defaults.incoterm);
  const [regionId, setRegionId] = useState(defaults.region);
  const [packaging, setPackaging] = useState(defaults.packaging);
  const [logistics, setLogistics] = useState(defaults.logistics);
  const [docs, setDocs] = useState(defaults.docs);
  const [misc, setMisc] = useState(defaults.misc);
  const [target, setTarget] = useState(defaults.target);

  const product = exportProducts.find((item) => item.code === productCode);
  const region = regionOptions.find((item) => item.id === regionId) ?? regionOptions[1];
  const price = productCode === "custom" ? Number(customPrice) : product?.indicativeUSD ?? 0;
  const volumeNum = Number(volume);
  const packagingCost = Number(packaging);
  const logisticsCost = Number(logistics);
  const docsCost = Number(docs);
  const miscPct = Number(misc);
  const targetPrice = Number(target);

  const numbers = [price, volumeNum, packagingCost, logisticsCost, docsCost, miscPct];
  const invalid =
    volumeNum <= 0 ||
    price <= 0 ||
    numbers.some((value) => !Number.isFinite(value) || value < 0) ||
    (target.trim().length > 0 && (!Number.isFinite(targetPrice) || targetPrice <= 0));

  const goods = price * volumeNum;
  const packagingTotal = packagingCost * volumeNum;
  const logisticsTotal = logisticsCost * volumeNum;
  const docsTotal = Math.max(0, docsCost);
  const fob = goods + packagingTotal + logisticsTotal + docsTotal;
  const freight = region.freight * volumeNum;
  const insurance = (fob + freight) * (region.insurance / 100);
  const cif = fob + freight + insurance;
  const financing = fob * (miscPct / 100);
  const landed = cif + financing;
  const costPerKg = volumeNum > 0 ? landed / volumeNum : 0;
  const marginPerKg = targetPrice > 0 ? targetPrice - costPerKg : 0;
  const marginPct = targetPrice > 0 ? (marginPerKg / targetPrice) * 100 : 0;
  const marginTotal = marginPerKg * volumeNum;

  const costs = [
    { key: "coffee", label: l("Café", "Coffee"), value: goods, color: "#7E5930" },
    { key: "packaging", label: l("Empaque", "Packaging"), value: packagingTotal, color: "#A0723B" },
    { key: "logistics", label: l("Logística interna", "Inland logistics"), value: logisticsTotal, color: "#B8894D" },
    { key: "docs", label: l("Documentación", "Documentation"), value: docsTotal, color: "#C39B60" },
    { key: "freight", label: l("Flete internacional", "International freight"), value: freight, color: "#283B2C" },
    { key: "insurance", label: l("Seguro", "Insurance"), value: insurance, color: "#35503A" },
    { key: "financing", label: l("Financiación y varios", "Financing and misc."), value: financing, color: "#D2B07B" },
  ];

  const chartTotal = landed > 0 ? landed : 1;
  let cursor = 0;
  const chartSegments = costs
    .filter((cost) => cost.value > 0)
    .map((cost) => {
      const width = (cost.value / chartTotal) * 800;
      const segment = { ...cost, x: cursor, width };
      cursor += width;
      return segment;
    });

  const breakdown = [
    { label: l("Café (base FOB)", "Coffee (FOB base)"), value: goods, formula: l("precio × volumen", "price × volume") },
    { label: l("Empaque", "Packaging"), value: packagingTotal, formula: l("costo/kg × volumen", "cost/kg × volume") },
    { label: l("Logística interna", "Inland logistics"), value: logisticsTotal, formula: l("costo/kg × volumen", "cost/kg × volume") },
    { label: l("Documentación", "Documentation"), value: docsTotal, formula: l("costo fijo por operación", "fixed cost per shipment") },
    { label: l("Flete internacional", "International freight"), value: freight, formula: `${formatUSD(region.freight, 2)}/kg × ${formatNumber(volumeNum)} kg` },
    {
      label: l("Seguro", "Insurance"),
      value: insurance,
      formula: `(FOB + flete) × ${region.insurance.toFixed(2)} %`,
    },
    { label: l("Financiación y varios", "Financing and misc."), value: financing, formula: `FOB × ${miscPct.toFixed(1)} %` },
  ];

  const reset = () => {
    setProductCode(defaults.productCode);
    setCustomPrice(defaults.customPrice);
    setVolume(defaults.volume);
    setIncoterm(defaults.incoterm);
    setRegionId(defaults.region);
    setPackaging(defaults.packaging);
    setLogistics(defaults.logistics);
    setDocs(defaults.docs);
    setMisc(defaults.misc);
    setTarget(defaults.target);
  };

  const incotermNote: Record<IncotermCode, string> = {
    EXW: l(
      "En EXW el comprador asume la logística principal. El flete y el seguro mostrados son referenciales para comparar.",
      "Under EXW the buyer assumes main logistics. Freight and insurance shown are reference values for comparison.",
    ),
    FOB: l(
      "En FOB la carga principal corre por cuenta del comprador. El flete y el seguro mostrados son referenciales.",
      "Under FOB the buyer arranges main carriage. Freight and insurance shown are reference values.",
    ),
    CFR: l(
      "En CFR el vendedor contrata el flete; el riesgo se transfiere al embarcar. El seguro corre por cuenta del comprador.",
      "Under CFR the seller contracts freight; risk transfers on shipment. Insurance is arranged by the buyer.",
    ),
    CIF: l(
      "En CIF el vendedor cubre flete y seguro marítimo hasta el puerto de destino convenido.",
      "Under CIF the seller covers freight and marine insurance to the agreed destination port.",
    ),
    DAP: l(
      "En DAP el vendedor entrega en el lugar de destino; derechos, impuestos y descarga pueden ser del comprador.",
      "Under DAP the seller delivers at the named place; duties, taxes and unloading may be the buyer's responsibility.",
    ),
  };

  return (
    <>
      <PageHero
        eyebrow={l("Herramienta comercial", "Trade tool")}
        title={
          <>
            {l("Calculadora de", "Landed cost")}{" "}
            <span className="italic text-bronze-300">{l("costo aterrizado.", "calculator.")}</span>
          </>
        }
        intro={l(
          "Estima el valor FOB, el flete, el seguro y el costo aterrizado de una operación. Una referencia para conversar, no una oferta.",
          "Estimate FOB value, freight, insurance and landed cost for a shipment. A reference for the conversation, not an offer.",
        )}
        art="contour"
        breadcrumbs={[
          { label: l("Exportación", "Export"), href: "/exportacion" },
          { label: l("Calculadora", "Calculator") },
        ]}
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory-100/15 pt-5">
          {[
            l("Moneda USD", "USD only"),
            l("Estimación ilustrativa", "Illustrative estimate"),
            l("No vinculante", "Non-binding"),
            "Incoterms 2020",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ivory-300/60">
              <span className="h-1 w-1 rotate-45 bg-bronze-400" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-8">
            <div className="border border-espresso-900/12 bg-ivory-50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-espresso-900/10 pb-4">
                <div>
                  <p className="eyebrow">{l("Datos de la operación", "Shipment inputs")}</p>
                  <p className="mt-1 text-[10px] text-espresso-500/55">{l("Todos los importes en USD", "All amounts in USD")}</p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-espresso-500/65 transition-colors hover:text-bronze-700"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  {l("Reiniciar", "Reset")}
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <label htmlFor="calculator-product" className="label">
                    {l("Producto", "Product")}
                  </label>
                  <select
                    id="calculator-product"
                    value={productCode}
                    onChange={(event) => setProductCode(event.target.value)}
                    className="field"
                  >
                    {exportProducts.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.name} · {formatUSD(item.indicativeUSD, 2)}/kg
                      </option>
                    ))}
                    <option value="custom">{l("Precio FOB personalizado", "Custom FOB price")}</option>
                  </select>
                  {productCode === "custom" ? (
                    <div className="mt-3">
                      <NumberInput
                        id="custom-price"
                        label={l("Precio FOB (USD/kg)", "FOB price (USD/kg)")}
                        value={customPrice}
                        onChange={setCustomPrice}
                        suffix="USD/kg"
                        step="0.01"
                      />
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[10px] text-espresso-500/55">
                      {l("Precio base indicativo", "Indicative base price")}: {formatUSD(price, 2)} / kg
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <NumberInput
                    id="volume"
                    label={l("Volumen", "Volume")}
                    value={volume}
                    onChange={setVolume}
                    suffix="kg"
                    step="1"
                  />
                  <div>
                    <label htmlFor="calculator-incoterm" className="label">
                      Incoterm
                    </label>
                    <select
                      id="calculator-incoterm"
                      value={incoterm}
                      onChange={(event) => setIncoterm(event.target.value as IncotermCode)}
                      className="field"
                    >
                      {incotermOptions.map((option) => (
                        <option key={option.code} value={option.code}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="calculator-region" className="label">
                    {l("Región de destino", "Destination region")}
                  </label>
                  <select
                    id="calculator-region"
                    value={regionId}
                    onChange={(event) => setRegionId(event.target.value)}
                    className="field"
                  >
                    {regionOptions.map((item) => (
                      <option key={item.id} value={item.id}>
                        {l(item.label, item.labelEn)} · {formatUSD(item.freight, 2)}/kg
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-espresso-500/55">
                    {l(
                      `Flete de referencia ${formatUSD(region.freight, 2)}/kg · seguro ${region.insurance.toFixed(2)} %`,
                      `Reference freight ${formatUSD(region.freight, 2)}/kg · insurance ${region.insurance.toFixed(2)} %`,
                    )}
                  </p>
                </div>

                <div className="border-t border-espresso-900/10 pt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-600">
                    {l("Costos de la operación", "Operating costs")}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-4">
                    <NumberInput
                      id="packaging"
                      label={l("Empaque", "Packaging")}
                      value={packaging}
                      onChange={setPackaging}
                      suffix="USD/kg"
                    />
                    <NumberInput
                      id="logistics"
                      label={l("Logística interna", "Inland logistics")}
                      value={logistics}
                      onChange={setLogistics}
                      suffix="USD/kg"
                    />
                    <NumberInput
                      id="docs"
                      label={l("Documentación", "Documentation")}
                      value={docs}
                      onChange={setDocs}
                      suffix="USD"
                      step="1"
                    />
                    <NumberInput
                      id="misc"
                      label={l("Financiación y varios", "Financing and misc.")}
                      value={misc}
                      onChange={setMisc}
                      suffix="%"
                      step="0.1"
                    />
                  </div>
                </div>

                <div className="border-t border-espresso-900/10 pt-4">
                  <NumberInput
                    id="target"
                    label={l("Precio de venta objetivo (opcional)", "Target selling price (optional)")}
                    value={target}
                    onChange={setTarget}
                    suffix="USD/kg"
                    hint={l(
                      "Si lo indicas, calculamos el margen estimado sobre el costo aterrizado.",
                      "If provided, we calculate the estimated margin over landed cost.",
                    )}
                  />
                </div>

                <DemoNote>
                  {l(
                    "Los costos son parámetros de referencia. Ajusta flete, empaque y documentación según tu operación real.",
                    "Costs are reference parameters. Adjust freight, packaging and documentation to your actual shipment.",
                  )}
                </DemoNote>
              </div>
            </div>

            <div className="min-w-0">
              {invalid ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-[#8E3B2C]/35 bg-[#8E3B2C]/[0.06] px-5 py-4"
                >
                  <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#8E3B2C]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E3B2C]">
                      {l("Revisa los datos", "Check the inputs")}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-espresso-600">
                      {l(
                        "El volumen y el precio deben ser mayores que cero. Ningún costo puede ser negativo. El precio objetivo, si se usa, debe ser positivo.",
                        "Volume and price must be greater than zero. No cost can be negative. The target price, if used, must be positive.",
                      )}
                    </p>
                  </div>
                </div>
              ) : null}

              {invalid ? (
                <div className="mt-5 border border-espresso-900/12 bg-ivory-50 px-6 py-12 text-center">
                  <AlertCircle size={24} aria-hidden="true" className="mx-auto text-bronze-600" />
                  <h2 className="mt-4 font-serif text-2xl text-espresso-800">
                    {l("Aún no hay un resultado.", "No result yet.")}
                  </h2>
                  <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-espresso-500/70">
                    {l(
                      "Completa el precio y el volumen con valores positivos para ver el desglose del costo aterrizado.",
                      "Enter a positive price and volume to see the landed cost breakdown.",
                    )}
                  </p>
                </div>
              ) : null}

              <div className={cn("border border-espresso-900/12 bg-ivory-50", invalid && "hidden")}>
                <div className="border-b border-espresso-900/10 p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{l("Resultado estimado", "Estimated result")}</p>
                      <p className="mt-3 font-serif text-4xl leading-none text-espresso-800 sm:text-5xl">
                        {formatUSD(landed)}
                      </p>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-espresso-500/60">
                        {l("Costo aterrizado estimado", "Estimated landed cost")} · {formatUSD(costPerKg, 2)} / kg
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="tag">{formatNumber(volumeNum)} kg</span>
                      <span className="tag">{incoterm}</span>
                      <span className="tag">{l(region.label, region.labelEn)}</span>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-espresso-900/10 pt-5 sm:grid-cols-4">
                    {[
                      { label: l("Valor FOB", "FOB value"), value: fob },
                      { label: l("Flete", "Freight"), value: freight },
                      { label: l("Seguro", "Insurance"), value: insurance },
                      { label: l("Valor CIF", "CIF value"), value: cif },
                    ].map((item) => (
                      <div key={item.label}>
                        <p className="text-[8px] uppercase tracking-[0.14em] text-espresso-500/55">{item.label}</p>
                        <p className="mt-1 font-serif text-xl text-espresso-700">{formatUSD(item.value)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso-600">
                    {l("Composición del costo", "Cost composition")}
                  </p>

                  <svg
                    viewBox="0 0 800 80"
                    className="mt-4 h-20 w-full"
                    role="img"
                    aria-label={l(
                      "Gráfico de composición del costo aterrizado estimado",
                      "Estimated landed cost composition chart",
                    )}
                    preserveAspectRatio="none"
                  >
                    <rect width="800" height="80" fill="#F6F0E2" />
                    {chartSegments.map((segment) => (
                      <rect
                        key={segment.key}
                        x={segment.x}
                        y="16"
                        width={Math.max(segment.width, 1.5)}
                        height="48"
                        fill={segment.color}
                      >
                        <title>{`${segment.label}: ${formatUSD(segment.value)}`}</title>
                      </rect>
                    ))}
                  </svg>

                  <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3">
                    {costs.map((cost) => (
                      <li
                        key={cost.key}
                        className="flex items-center justify-between gap-3 border-t border-espresso-900/10 pt-1.5"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0"
                            style={{ backgroundColor: cost.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate text-[10px] text-espresso-600/75">{cost.label}</span>
                        </span>
                        <span className="shrink-0 text-[10px] tabular-nums text-espresso-700">{formatUSD(cost.value)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 overflow-hidden border border-espresso-900/10">
                    <table className="w-full border-collapse text-left">
                      <caption className="sr-only">
                        {l("Desglose del costo aterrizado estimado", "Estimated landed cost breakdown")}
                      </caption>
                      <tbody>
                        {breakdown.map((row) => (
                          <tr key={row.label} className="border-b border-espresso-900/10 last:border-b-0">
                            <th scope="row" className="px-4 py-2.5 text-left font-normal">
                              <span className="block text-[11px] text-espresso-700">{row.label}</span>
                              <span className="block text-[9px] text-espresso-500/50">{row.formula}</span>
                            </th>
                            <td className="px-4 py-2.5 text-right text-[12px] tabular-nums text-espresso-700">
                              {formatUSD(row.value)}
                            </td>
                          </tr>
                        ))}
                        <tr className="border-t border-espresso-900/20 bg-espresso-900 text-ivory-100">
                          <th scope="row" className="px-4 py-3 text-left">
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em]">
                              {l("Costo aterrizado estimado", "Estimated landed cost")}
                            </span>
                            <span className="mt-0.5 block text-[9px] text-ivory-300/50">
                              {l("CIF + financiación y varios", "CIF + financing and misc.")}
                            </span>
                          </th>
                          <td className="px-4 py-3 text-right font-serif text-lg tabular-nums">{formatUSD(landed)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-l border-bronze-500 bg-ivory-200/50 px-4 py-3">
                    <p className="text-[9px] uppercase tracking-[0.14em] text-espresso-500/65">
                      {l("Costo por kilogramo", "Cost per kilogram")}
                    </p>
                    <p className="font-serif text-xl text-bronze-700">{formatUSD(costPerKg, 2)} / kg</p>
                  </div>

                  {targetPrice > 0 ? (
                    <div className="mt-5 border border-bronze-500/30 bg-bronze-500/[0.07] p-4 sm:p-5">
                      <p className="eyebrow">{l("Margen estimado", "Estimated margin")}</p>
                      <div className="mt-3 grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                            {l("Costo/kg", "Cost/kg")}
                          </p>
                          <p className="mt-1 font-serif text-xl text-espresso-700">{formatUSD(costPerKg, 2)}</p>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                            {l("Venta/kg", "Sell/kg")}
                          </p>
                          <p className="mt-1 font-serif text-xl text-espresso-700">{formatUSD(targetPrice, 2)}</p>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.12em] text-espresso-500/55">
                            {l("Margen", "Margin")}
                          </p>
                          <p
                            className={cn(
                              "mt-1 font-serif text-xl",
                              marginPerKg >= 0 ? "text-forest-700" : "text-[#8E3B2C]",
                            )}
                          >
                            {marginPct.toFixed(1)} %
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 border-t border-bronze-500/20 pt-2 text-[10px] leading-relaxed text-espresso-600/70">
                        {l(
                          `Margen total estimado ${formatUSD(marginTotal)} · ${formatUSD(marginPerKg, 2)} por kg. Calculado sobre el precio de venta, antes de impuestos.`,
                          `Estimated total margin ${formatUSD(marginTotal)} · ${formatUSD(marginPerKg, 2)} per kg. Calculated on the selling price, before taxes.`,
                        )}
                      </p>
                    </div>
                  ) : null}

                  <p className="mt-5 text-[11px] leading-relaxed text-espresso-600/75">{incotermNote[incoterm]}</p>

                  <details className="group mt-5 border border-espresso-900/10">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso-600 [&::-webkit-details-marker]:hidden">
                      {l("Cómo se calcula", "How it is calculated")}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-bronze-600 transition-transform duration-300 group-open:rotate-180"
                      />
                    </summary>
                    <div className="border-t border-espresso-900/10 px-4 py-4">
                      <ul className="space-y-2 text-[11px] leading-relaxed text-espresso-600/80">
                        <li>
                          <span className="font-semibold text-espresso-800">FOB</span> ={" "}
                          {l("café + empaque + logística interna + documentación.", "coffee + packaging + inland logistics + documentation.")}
                        </li>
                        <li>
                          <span className="font-semibold text-espresso-800">{l("Flete", "Freight")}</span> ={" "}
                          {l("tarifa de referencia por kg × volumen.", "reference rate per kg × volume.")}
                        </li>
                        <li>
                          <span className="font-semibold text-espresso-800">{l("Seguro", "Insurance")}</span> ={" "}
                          {l("(FOB + flete) × porcentaje del destino.", "(FOB + freight) × destination percentage.")}
                        </li>
                        <li>
                          <span className="font-semibold text-espresso-800">CIF</span> ={" "}
                          {l("FOB + flete + seguro.", "FOB + freight + insurance.")}
                        </li>
                        <li>
                          <span className="font-semibold text-espresso-800">{l("Costo aterrizado", "Landed cost")}</span> ={" "}
                          {l("CIF + financiación y varios.", "CIF + financing and misc.")}
                        </li>
                        <li>
                          <span className="font-semibold text-espresso-800">{l("Margen", "Margin")}</span> ={" "}
                          {l(
                            "(precio de venta − costo por kg) ÷ precio de venta.",
                            "(selling price − cost per kg) ÷ selling price.",
                          )}
                        </li>
                      </ul>
                      <p className="mt-3 border-t border-espresso-900/10 pt-3 text-[10px] leading-relaxed text-espresso-500/60">
                        {l(
                          "No incluye aranceles, IVA, tasas portuarias, almacenaje, demoras ni otros costos del destino. Las tarifas de flete y seguro son supuestos ilustrativos.",
                          "Excludes duties, VAT, port charges, storage, demurrage and other destination costs. Freight and insurance rates are illustrative assumptions.",
                        )}
                      </p>
                    </div>
                  </details>

                  <div className="mt-5">
                    <DemoNote>
                      {l(
                        "Estimación ilustrativa en USD. No es una oferta vinculante ni una cotización formal. La propuesta final depende de la naviera, el Incoterm y los requisitos del destino.",
                        "Illustrative USD estimate. It is not a binding offer or a formal quotation. The final proposal depends on the carrier, Incoterm and destination requirements.",
                      )}
                    </DemoNote>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-espresso-900/10 bg-ivory-50 px-5 py-4">
                <p className="max-w-lg text-[11px] leading-relaxed text-espresso-500/70">
                  {l(
                    "¿Quieres una cotización con flete real y disponibilidad de lote?",
                    "Would you like a quote with actual freight and lot availability?",
                  )}
                </p>
                <Button
                  href="/exportacion/cotizacion"
                  variant="primary"
                  size="sm"
                  icon={<ArrowRight size={12} aria-hidden="true" />}
                >
                  {l("Solicitar cotización", "Request a quote")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow={l("Del cálculo a la operación", "From estimate to shipment")}
        title={
          <>
            {l("Los números abren la", "Numbers open the")}{" "}
            <span className="italic text-bronze-300">{l("conversación.", "conversation.")}</span>
          </>
        }
        text={l(
          "Cuéntanos tu volumen y destino. Validamos disponibilidad, flete y requisitos para emitir una cotización formal.",
          "Tell us your volume and destination. We validate availability, freight and requirements to issue a formal quotation.",
        )}
        primary={{ href: "/exportacion/cotizacion", label: l("Solicitar cotización", "Request a quote") }}
        secondary={{ href: "/exportacion/catalogo", label: l("Ver catálogo", "View catalogue") }}
        art="contour"
      />
    </>
  );
}
