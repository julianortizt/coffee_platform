export type BagTone = "espresso" | "bronze" | "forest" | "ivory" | "noir";

export type ArtVariant =
  | "mountains"
  | "beans"
  | "cherries"
  | "roast"
  | "cupping"
  | "warehouse"
  | "espresso"
  | "interior"
  | "portrait"
  | "contour";

export type ProductFamily =
  | "grano"
  | "molido"
  | "especialidad"
  | "origen"
  | "edicion"
  | "empresas";

export type WeightOption = {
  label: string;
  grams: number;
  price: number;
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  family: ProductFamily;
  familyLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  descriptionEn: string;
  sku: string;
  tone: BagTone;
  art: ArtVariant;
  score: number;
  roast: string;
  intensity: number;
  notes: string[];
  notesEn: string[];
  origin: {
    region: string;
    regionSlug: string;
    farm: string;
    farmSlug: string;
    country: string;
    altitude: string;
    variety: string;
    process: string;
    harvest: string;
    lot: string;
  };
  weights: WeightOption[];
  grinds: string[];
  sensory: {
    aroma: number;
    acidez: number;
    cuerpo: number;
    dulzor: number;
    balance: number;
    retrogusto: number;
  };
  brew: Array<{
    method: string;
    ratio: string;
    temp: string;
    grind: string;
    time: string;
  }>;
  certifications: string[];
  stock: number;
  subscription: boolean;
  wholesale: boolean;
  story: string;
  storyEn: string;
};

export type Region = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  descriptionEn: string;
  altitude: string;
  climate: string;
  soil: string;
  rainfall: string;
  varieties: string[];
  harvest: string;
  farmsCount: number;
  producersCount: number;
  art: ArtVariant;
  map: { x: number; y: number };
  highlights: string[];
};

export type Farm = {
  slug: string;
  name: string;
  producer: string;
  regionSlug: string;
  region: string;
  municipality: string;
  altitude: string;
  hectares: string;
  varieties: string[];
  since: string;
  story: string;
  storyEn: string;
  practices: string[];
  art: ArtVariant;
  lotCodes: string[];
};

export type BatchEvent = {
  date: string;
  title: string;
  detail: string;
};

export type BatchDocument = {
  name: string;
  type: string;
  visibility: "public" | "private";
};

export type Lot = {
  code: string;
  productSlug: string;
  farmSlug: string;
  region: string;
  variety: string;
  process: string;
  harvestDate: string;
  processDate: string;
  roastDate: string;
  moisture: string;
  score: number;
  certifications: string[];
  quantityKg: number;
  availableKg: number;
  status: "Disponible" | "Reservado" | "Agotado";
  notes: string[];
  events: BatchEvent[];
  documents: BatchDocument[];
};

export type JournalPost = {
  slug: string;
  category: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  date: string;
  readTime: string;
  art: ArtVariant;
  author: string;
  body: string[];
  bodyEn?: string[];
  featured?: boolean;
};

export type ExportProduct = {
  code: string;
  name: string;
  type: string;
  presentation: string;
  moq: string;
  availableKg: number;
  hsCode: string;
  packaging: string;
  incoterms: string[];
  indicativeUSD: number;
  certifications: string[];
  target: string[];
  specs: Array<{ label: string; value: string }>;
};

export type Market = {
  country: string;
  flag: string;
  region: string;
  opportunity: string;
  requirements: string[];
  languages: string[];
};

export type Incoterm = {
  code: string;
  name: string;
  risk: string;
  transport: string;
  description: string;
};

export type ExportOrder = {
  id: string;
  buyer: string;
  country: string;
  product: string;
  kg: number;
  incoterm: string;
  port: string;
  valueUSD: number;
  stage: number;
  eta: string;
  documents: Array<{ name: string; status: "Listo" | "En revisión" | "Pendiente" }>;
};

export type AdminOrder = {
  id: string;
  customer: string;
  city: string;
  items: number;
  totalCOP: number;
  status: "Pendiente" | "Preparando" | "Enviado" | "Entregado";
  date: string;
};

export type CrmOpportunity = {
  id: string;
  company: string;
  country: string;
  product: string;
  valueUSD: number;
  stage: "Nueva" | "Validación" | "Cotización" | "Negociación" | "Ganada";
  owner: string;
  updated: string;
};
