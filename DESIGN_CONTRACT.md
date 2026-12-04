# 444 CAFÉ — Design & Engineering Contract

This document is the single source of truth for every page built in this repository.
Read it before writing code. Do not modify files outside your assigned ownership area.

## 1. Product context

444 CAFÉ is a Colombian specialty coffee platform with five dimensions:
brand, product, origin & traceability, e-commerce, and international trade/export.
The audience ranges from a 250 g retail buyer to a European importer negotiating tonnes.

Tone: premium, editorial, calm, precise. Never loud, never generic. No emojis in UI.
Language: Spanish by default, English available through the locale toggle.
All data is illustrative (demo platform) — never invent certifications beyond the fixtures.

## 2. Stack

- Next.js 15.5 App Router + React 19 + TypeScript strict.
- Tailwind CSS 3.4 with custom theme (see `tailwind.config.ts`).
- `lucide-react` icons only.
- No new dependencies. No external images. No stock photography.
- Visual art is generated with the in-repo `Artwork` component + CSS.
- The real brand emblem lives at `/brand/444-emblem.png` (used via `<Emblem />` / `<Logo />` / `<BagPack />`).

## 3. Foundation already built (do not edit)

```
src/lib/utils.ts            cn, formatCOP, formatDate, orderNumber, slugify
src/lib/i18n.tsx            LocaleProvider, useLocale() -> { locale, setLocale, t, l }
src/lib/currency.tsx        CurrencyProvider, useMoney() -> { currency, setCurrency, format(COP), convert }
src/lib/commerce.tsx        CommerceProvider, useCommerce()
src/lib/providers.tsx       Providers wrapper (already mounted in layout)
src/components/ui.tsx       Button, TextLink, Eyebrow, SectionHeading, PageHero,
                            Breadcrumbs, CTABand, Ornament, Stat, Tag
src/components/emblem.tsx   Emblem, Logo
src/components/artwork.tsx  Artwork variants
src/components/bag-pack.tsx BagPack (CSS coffee bag)
src/components/product-card.tsx ProductCard
src/components/sensory-radar.tsx SensoryRadar
src/components/price.tsx    Price (currency-aware, COP input)
src/components/reveal.tsx   Reveal (scroll animation)
src/components/interactive.tsx Accordion, Tabs
src/components/site-header.tsx, site-footer.tsx, cart-drawer.tsx (already in layout)
src/app/layout.tsx          Header, footer, cart drawer, fonts, metadata
src/app/globals.css         Design system classes
```

### Data fixtures (read them, reuse, never duplicate)

```
src/data/types.ts     all domain types
src/data/products.ts  products[], featuredSlugs, getProduct, getRelatedProducts
src/data/origin.ts    regions[], farms[], lots[], processSteps[], qualityMetrics[],
                      certifications[], getRegion, getFarm, getLot
src/data/journal.ts   journalPosts[], journalCategories, getJournalPost
src/data/export.ts    exportProducts[], markets[], incoterms[], exportProcessSteps[],
                      exportOrders[], exportObjectives[]
src/data/admin.ts     adminKpis, monthlySales, categoryMix, adminOrders, crmOpportunities,
                      inventory, qualityLots, activityFeed, adminModules
```

## 4. Design language

### Palette (Tailwind)

- Espresso: `espresso-950 #140B06`, `900 #1D110A`, `800 #24160F`, `700 #332015`, `600 #45291B`
- Bronze: `bronze-300 #D2B07B`, `400 #C39B60`, `500 #B8894D`, `600 #A0723B`, `700 #7E5930`
- Ivory: `ivory-50 #FBF7EE`, `100 #F6F0E2`, `200 #EFE6D3`, `300 #E9DFC9`
- Forest: `forest-800 #283B2C`, `700 #35503A`
- Text: espresso shades on light; ivory shades on dark.

### Utility classes (prefer these over ad-hoc styles)

`container-x`, `container-wide`, `section-y`, `eyebrow`, `eyebrow-light`, `display`,
`display-italic`, `lead`, `lead-light`, `hairline`, `hairline-light`, `card`, `card-dark`,
`tag`, `tag-light`, `grain`, `btn`, `btn-primary`, `btn-dark`, `btn-outline`,
`btn-outline-light`, `btn-ghost`, `btn-sm`, `btn-lg`, `link-underline`, `field`,
`field-dark`, `label`, `label-dark`, `prose-444`, `no-scrollbar`, `focus-ring`, `ornament`.

### Rules

- Max content width 1280 px (`container-x`); generous whitespace (`py-20`→`py-28` sections).
- Display headings use the serif at 40–72 px, tight leading, light weight.
- Micro labels: 9–11 px, uppercase, wide tracking (`tracking-mega` = .34em).
- Body copy: 14–16 px, `leading-relaxed`, muted espresso.
- Alternating ivory and espresso sections; bronze used as accent, never as a large fill
  except buttons and small panels.
- Thin 1 px rules, square corners (rounded-sm at most). No large rounded cards, no gradients
  that look "tech". Soft shadows only.
- Hover states are slow (300–500 ms) and subtle.
- Use `Reveal` for entrance animations on editorial sections. Never animate everything.
- Artwork panels must always have a gradient scrim when text is overlaid.
- Do not use `text-gray-*`, `bg-slate-*`, or default Tailwind palette colors.

## 5. Component APIs

```tsx
import { Button, TextLink, Eyebrow, SectionHeading, PageHero, Breadcrumbs, CTABand, Ornament, Stat, Tag } from "@/components/ui";
<Button href="/cafes" variant="primary" size="lg" icon={<ArrowRight size={14} />}>Texto</Button>
<SectionHeading eyebrow="..." title={<>...</>} intro="..." tone="light|dark" align="left|center" action={{href,label}} />
<PageHero eyebrow="..." title={<>...</>} intro="..." art="mountains" breadcrumbs={[{label,href}]} size="sm|md|lg" align="left|center" />
<CTABand eyebrow title text primary={{href,label}} secondary={{href,label}} art="contour" />
<Breadcrumbs items={[{label,href}]} tone="light|dark" />
```

```tsx
import { Artwork } from "@/components/artwork";
// variants: mountains | beans | cherries | roast | cupping | warehouse | espresso | interior | portrait | contour
<Artwork variant="mountains" className="absolute inset-0 opacity-40" />
```

```tsx
import { BagPack } from "@/components/bag-pack";
<BagPack tone="espresso|bronze|forest|ivory|noir" name="Origin Huila" meta="Café de origen" weight="250 g" size="sm|md|lg" lot="444-HUI-2026-001" />
```

```tsx
import { Price } from "@/components/price";
<Price amountCOP={78000} showCode />
```

```tsx
import { SensoryRadar } from "@/components/sensory-radar";
<SensoryRadar values={[8.5,7.5,7,8,8.5,8]} labels={["Aroma","Acidez","Cuerpo","Dulzor","Balance","Retrogusto"]} tone="light|dark" size={280} />
```

```tsx
import { useLocale } from "@/lib/i18n";
const { l, locale, t } = useLocale();
l("Texto en español", "Text in English");
```

```tsx
import { useMoney } from "@/lib/currency";
const { format, currency } = useMoney(); // format(amountCOP)
```

```tsx
import { useCommerce } from "@/lib/commerce";
const { cart, cartCount, addItem, setCartOpen, orders, placeOrder, account, login, logout, quotes, addQuote } = useCommerce();
addItem({ slug, name, tone, weight: "250 g", grams: 250, grind: "Grano entero", unitPriceCOP: 78000, qty: 1, subscription: "none" });
```

Cart item shape: `{ slug, name, tone, weight, grams, grind, unitPriceCOP, qty, subscription }`
(`subscription`: `"none" | "monthly" | "biweekly"`).

Order shape: `{ id, createdAt, items, subtotalCOP, shippingCOP, totalCOP, status, customer, payment, shippingMethod }`.

Quote shape: `{ id, createdAt, company, contact, email, country, product, volume, incoterm, port, status }`.

## 6. Server/client patterns (Next.js 15)

- Default to Server Components. Add `"use client"` only for hooks, state, handlers or browser APIs.
- Dynamic route pages receive `params` as a Promise:

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  ...
}
```

- If a page needs `useLocale`/`Price`/cart interactions, create a client view component and keep
  `page.tsx` as a server wrapper for metadata:

```
src/app/cafes/page.tsx        (server, metadata)
src/app/cafes/catalog-view.tsx ("use client", full UI)
```

- `useSearchParams` requires `<Suspense>`; avoid it unless necessary.
- Export `metadata` only from server files.
- Keep all links as `next/link`. Use `<a>` only for external URLs.
- No `any`. Type all props. No unused imports (they will be caught in review).

## 7. Commerce rules

- All retail prices are stored in COP and formatted with `<Price amountCOP=... />`.
- Export prices are USD per kg and are illustrative — label them "Precio indicativo" /
  "Indicative price"; never mix them with converted retail currency.
- MOQ, HS codes, Incoterms and volumes must come from fixtures.
- Checkout is a demo flow (no real payment gateway): simulate validation, show a confirmation
  state, persist the order with `placeOrder`, and provide the order id.
- Never promise regulatory clearance. Use language such as "requiere verificación" /
  "subject to destination requirements".
- Every B2B/export form must end in a clear confirmation with a generated reference id.

## 8. Quality bar

- Mobile-first responsive: 360 px, 768 px, 1024 px, 1440 px.
- Semantic HTML: one `<h1>` per page, correct heading hierarchy, `<section>`, `<article>`.
- Accessible: labels on inputs, alt text, aria labels on icon buttons, keyboard focus states.
- Images: none beyond the emblem; artwork is vector and must keep `aria-label`s.
- Copy: natural Spanish with correct accents; English must be a real translation, not lorem.
- No placeholder text like "Lorem ipsum" or "TODO" in the final UI.
- Interactive states (filters, tabs, accordions, forms) must actually work.
- Empty states must be designed, not blank.
- Every page should feel finished on its own: hero, content rhythm, and a closing CTA.

## 9. Do not

- Do not run `npm install`, `npm run dev` or `npm run build` (the lead will build).
- Do not modify: package.json, tsconfig.json, next.config.ts, tailwind.config.ts,
  postcss.config.mjs, src/app/globals.css, src/app/layout.tsx, src/lib/*, src/data/*,
  or any shared component listed in section 3.
- Do not add new fonts or colors.
- Do not create a competing header/footer — they are already in the layout.
- Do not use `<img>` for anything except the emblem (use `<Emblem />` or `<BagPack />`).
- Do not import from another agent's page folder.

## 10. Ownership

| Area | Files |
| --- | --- |
| Home & editorial | `src/app/page.tsx`, `historia/`, `proceso/`, `calidad/`, `contacto/`, `legal/`, `src/components/home/` |
| Commerce | `cafes/`, `tienda/`, `carrito/`, `checkout/`, `cuenta/`, `src/components/commerce/` |
| Origin | `origen/`, `productores/`, `trazabilidad/`, `src/components/origin/` |
| Trade | `exportacion/`, `distribuidores/`, `src/components/trade/` |
| Journal + Admin | `journal/`, `admin/`, `src/components/journal/`, `src/components/admin/` |

Stay inside your row. If you need a shared change, report it instead of editing.
