import type { AdminOrder, CrmOpportunity } from "./types";

export const adminKpis = [
  { label: "Ventas del mes", value: "$24,8 M", delta: "+12,4 %", detail: "COP · periodo actual", tone: "up" as const },
  { label: "Pedidos pendientes", value: "18", delta: "6 nuevos", detail: "Por preparar y despachar", tone: "neutral" as const },
  { label: "Solicitudes B2B", value: "12", delta: "+3 esta semana", detail: "RFQ y muestras comerciales", tone: "up" as const },
  { label: "Exportaciones activas", value: "4", delta: "1 en tránsito", detail: "Expedientes abiertos", tone: "up" as const },
];

export const monthlySales = [
  { month: "Ene", value: 12.4 },
  { month: "Feb", value: 14.1 },
  { month: "Mar", value: 16.8 },
  { month: "Abr", value: 15.2 },
  { month: "May", value: 18.6 },
  { month: "Jun", value: 21.3 },
  { month: "Jul", value: 19.8 },
  { month: "Ago", value: 22.4 },
  { month: "Sep", value: 23.1 },
  { month: "Oct", value: 24.8 },
  { month: "Nov", value: 27.2 },
  { month: "Dic", value: 31.6 },
];

export const categoryMix = [
  { label: "Café de origen", value: 38, color: "#B8894D" },
  { label: "Especialidad", value: 24, color: "#283B2C" },
  { label: "Molido diario", value: 21, color: "#7E5930" },
  { label: "Empresas", value: 17, color: "#D2B07B" },
];

export const adminOrders: AdminOrder[] = [
  { id: "444-2026-1042", customer: "Camila Restrepo", city: "Bogotá", items: 3, totalCOP: 289000, status: "Pendiente", date: "2026-11-30" },
  { id: "444-2026-1041", customer: "Andrés Villalba", city: "Medellín", items: 2, totalCOP: 196000, status: "Preparando", date: "2026-11-30" },
  { id: "444-2026-1040", customer: "Café Taller S.A.S.", city: "Cali", items: 12, totalCOP: 1740000, status: "Preparando", date: "2026-11-29" },
  { id: "444-2026-1039", customer: "Laura Méndez", city: "Pereira", items: 1, totalCOP: 84000, status: "Enviado", date: "2026-11-29" },
  { id: "444-2026-1038", customer: "Hotel Casa del Río", city: "Cartagena", items: 8, totalCOP: 2070000, status: "Enviado", date: "2026-11-28" },
  { id: "444-2026-1037", customer: "Julián Ospina", city: "Bogotá", items: 2, totalCOP: 165000, status: "Entregado", date: "2026-11-27" },
  { id: "444-2026-1036", customer: "Oficina Norte", city: "Bogotá", items: 20, totalCOP: 5100000, status: "Entregado", date: "2026-11-26" },
  { id: "444-2026-1035", customer: "Sofía Arango", city: "Manizales", items: 1, totalCOP: 78000, status: "Entregado", date: "2026-11-26" },
];

export const crmOpportunities: CrmOpportunity[] = [
  { id: "OPP-2026-014", company: "Nordic Roast GmbH", country: "Alemania", product: "Café verde Huila", valueUSD: 29000, stage: "Negociación", owner: "D. Herrera", updated: "2026-11-30" },
  { id: "OPP-2026-013", company: "Atelier du Café SAS", country: "Francia", product: "Microlote Geisha", valueUSD: 2250, stage: "Cotización", owner: "D. Herrera", updated: "2026-11-29" },
  { id: "OPP-2026-012", company: "Harbor Coffee Trading", country: "Estados Unidos", product: "Café tostado 250 g", valueUSD: 12600, stage: "Validación", owner: "M. Cárdenas", updated: "2026-11-29" },
  { id: "OPP-2026-011", company: "Kanto Specialty Co.", country: "Japón", product: "Microlote Tolima", valueUSD: 1500, stage: "Ganada", owner: "M. Cárdenas", updated: "2026-11-24" },
  { id: "OPP-2026-010", company: "Amsterdam Bean B.V.", country: "Países Bajos", product: "Café verde Nariño", valueUSD: 18600, stage: "Nueva", owner: "D. Herrera", updated: "2026-11-23" },
  { id: "OPP-2026-009", company: "Seoul Roasters", country: "Corea del Sur", product: "Café verde de especialidad", valueUSD: 9800, stage: "Validación", owner: "M. Cárdenas", updated: "2026-11-21" },
];

export const inventory = [
  { code: "444-HUI-2026-001", product: "Origin Huila", type: "Tostado", available: 320, reserved: 80, unit: "kg", location: "Bodega Cali · A-01" },
  { code: "444-NAR-2026-002", product: "Origin Nariño", type: "Tostado", available: 210, reserved: 40, unit: "kg", location: "Bodega Cali · A-02" },
  { code: "444-CAU-2026-003", product: "Origin Cauca", type: "Tostado", available: 410, reserved: 120, unit: "kg", location: "Bodega Cali · A-03" },
  { code: "444-TOL-2026-004", product: "Reserve Tolima", type: "Tostado", available: 64, reserved: 24, unit: "kg", location: "Bodega Cali · B-01" },
  { code: "444-SNE-2026-005", product: "Reserve Sierra Nevada", type: "Tostado", available: 96, reserved: 12, unit: "kg", location: "Bodega Cali · B-02" },
  { code: "444-GREEN-HUI", product: "Café verde Huila", type: "Verde", available: 12400, reserved: 5000, unit: "kg", location: "Bodega Buenaventura" },
  { code: "444-GREEN-NAR", product: "Café verde Nariño", type: "Verde", available: 1800, reserved: 0, unit: "kg", location: "Bodega Cali · C-01" },
  { code: "444-PRIVATE", product: "Marca privada", type: "Verde", available: 3000, reserved: 0, unit: "kg", location: "Bodega Cali · C-02" },
];

export const qualityLots = [
  { code: "444-HUI-2026-001", score: 88, moisture: "10,6 %", defects: "3 / 300 g", status: "Aprobado", date: "2026-02-01" },
  { code: "444-NAR-2026-002", score: 89, moisture: "10,9 %", defects: "4 / 300 g", status: "Aprobado", date: "2026-02-03" },
  { code: "444-CAU-2026-003", score: 88, moisture: "11,1 %", defects: "4 / 300 g", status: "Aprobado", date: "2026-06-08" },
  { code: "444-TOL-2026-004", score: 90, moisture: "10,2 %", defects: "2 / 300 g", status: "Aprobado", date: "2026-02-20" },
  { code: "444-SNE-2026-005", score: 90.5, moisture: "10,8 %", defects: "2 / 300 g", status: "Aprobado", date: "2026-01-24" },
  { code: "444-BLEND-2026-007", score: 85, moisture: "11,0 %", defects: "5 / 300 g", status: "En revisión", date: "2026-05-04" },
];

export const activityFeed = [
  { time: "Hace 12 min", text: "Nueva solicitud RFQ de Amsterdam Bean B.V. — 8.000 kg de café verde.", tag: "Comercio" },
  { time: "Hace 1 h", text: "Lote 444-TOL-2026-004 actualizado: 64 kg disponibles tras reserva.", tag: "Inventario" },
  { time: "Hace 3 h", text: "Pedido 444-2026-1040 confirmado por Café Taller S.A.S.", tag: "Ventas" },
  { time: "Ayer", text: "Expediente EXP-2026-00001: documento de transporte en revisión.", tag: "Exportación" },
  { time: "Ayer", text: "Nuevo artículo publicado en el Journal: «Las manos que recogen el café».", tag: "Contenido" },
];

export const adminModules = [
  { label: "Dashboard", href: "/admin", icon: "gauge" },
  { label: "Productos", href: "/admin/productos", icon: "package" },
  { label: "Pedidos", href: "/admin/pedidos", icon: "receipt" },
  { label: "Lotes", href: "/admin/lotes", icon: "qr" },
  { label: "Inventario", href: "/admin/inventario", icon: "warehouse" },
  { label: "Calidad", href: "/admin/calidad", icon: "flask" },
  { label: "CRM", href: "/admin/crm", icon: "users" },
  { label: "Exportaciones", href: "/admin/exportaciones", icon: "ship" },
  { label: "Finanzas", href: "/admin/finanzas", icon: "finance" },
  { label: "Requisitos", href: "/admin/requisitos", icon: "shield" },
  { label: "Inteligencia", href: "/admin/inteligencia", icon: "sparkles" },
  { label: "Contenido", href: "/admin/contenido", icon: "file" },
];

/** Finance snapshot — illustrative COP values for the admin demo. */
export const financeSummary = {
  revenueCOP: 24800000,
  costCOP: 15100000,
  grossMarginPct: 39.1,
  exportValueUSD: 84600,
  receivablesUSD: 21400,
  pendingInvoices: 7,
  cashPositionCOP: 9350000,
  note: "Cifras de demostración. No representan contabilidad, impuestos ni flujo de caja real.",
};

export const profitability = [
  { channel: "Retail directo", revenue: 38, cost: 21, margin: 44.7, note: "Tienda y suscripciones" },
  { channel: "Mayoristas nacionales", revenue: 27, cost: 18, margin: 33.3, note: "Cafeterías, hoteles y oficinas" },
  { channel: "Exportación", revenue: 24, cost: 15, margin: 37.5, note: "Verde, tostado y microlotes" },
  { channel: "Marca privada", revenue: 11, cost: 8, margin: 27.3, note: "Producción para terceros" },
];

export const demandForecast = [
  { month: "Jul", actual: 19.8, forecast: 19.8 },
  { month: "Ago", actual: 22.4, forecast: 21.5 },
  { month: "Sep", actual: 23.1, forecast: 23.0 },
  { month: "Oct", actual: 24.8, forecast: 24.2 },
  { month: "Nov", actual: 27.2, forecast: 26.8 },
  { month: "Dic", actual: 31.6, forecast: 30.9 },
  { month: "Ene", actual: null, forecast: 33.4 },
  { month: "Feb", actual: null, forecast: 34.1 },
  { month: "Mar", actual: null, forecast: 36.8 },
  { month: "Abr", actual: null, forecast: 35.2 },
  { month: "May", actual: null, forecast: 39.4 },
  { month: "Jun", actual: null, forecast: 41.0 },
];

export const inventoryAlerts = [
  { code: "444-TOL-2026-004", product: "Reserve Tolima", available: 64, reorder: 120, severity: "Alta" as const, note: "Cobertura estimada de 9 días con la demanda actual." },
  { code: "444-SNE-2026-005", product: "Reserve Sierra Nevada", available: 96, reorder: 140, severity: "Media" as const, note: "Reservas B2B podrían agotar el lote antes de la próxima tostión." },
  { code: "444-GREEN-NAR", product: "Café verde Nariño", available: 1800, reorder: 2000, severity: "Media" as const, note: "Revisar cobertura frente a la oportunidad de Amsterdam Bean B.V." },
  { code: "444-BLEND-2026-007", product: "Mezcla 444", available: 0, reorder: 80, severity: "Alta" as const, note: "Sin stock disponible; validar disponibilidad antes de aceptar pedidos." },
];

export const aiInsights = [
  {
    title: "Demanda de diciembre por encima de la media",
    detail: "El modelo de demostración proyecta un cierre de año 18 % superior al promedio mensual, impulsado por retail directo y regalos corporativos.",
    impact: "Inventario · Ventas",
    confidence: "Media",
    action: "Revisar cobertura de los lotes Tolima y Sierra Nevada antes del 10 de diciembre.",
  },
  {
    title: "Oportunidad de margen en microlotes",
    detail: "Los microlotes muestran el mayor margen relativo del catálogo, pero su volumen es limitado. Conviene priorizar compradores recurrentes de especialidad.",
    impact: "Finanzas · Exportación",
    confidence: "Alta",
    action: "Confirmar disponibilidad real y reservar volumen antes de cotizar.",
  },
  {
    title: "Riesgo documental en la UE",
    detail: "Hay requisitos de la matriz marcados como «Por verificar» para la Unión Europea, incluida la evaluación EUDR para café verde.",
    impact: "Cumplimiento · Exportación",
    confidence: "Alta",
    action: "Asignar revisión con la autoridad competente y asesoría aduanera antes de prometer una fecha de embarque.",
  },
  {
    title: "Clientes mayoristas con recompra probable",
    detail: "Café Taller S.A.S. y Hotel Casa del Río concentran pedidos recurrentes. Una campaña de reabastecimiento puede aumentar la retención.",
    impact: "CRM · Ventas",
    confidence: "Media",
    action: "Preparar propuesta de suministro mensual con precios indicativos y muestras.",
  },
];

export const auditLog = [
  { time: "08:42", actor: "D. Herrera", action: "Actualizó la etapa de la oportunidad OPP-2026-014 a Negociación.", module: "CRM" },
  { time: "08:15", actor: "M. Cárdenas", action: "Revisó documentos del expediente EXP-2026-00001.", module: "Exportaciones" },
  { time: "Ayer", actor: "Calidad", action: "Aprobó el lote 444-CAU-2026-003 con 88 puntos.", module: "Calidad" },
  { time: "Ayer", actor: "Sistema", action: "Alerta de stock bajo para 444-TOL-2026-004.", module: "Inventario" },
];
