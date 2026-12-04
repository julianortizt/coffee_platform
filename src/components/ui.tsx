import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { Engraving, LotSeal } from "@/components/identity";
import type { ArtVariant } from "@/data/types";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "dark" | "outline" | "outline-light" | "light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  dark: "btn-dark",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
  light: "btn bg-ivory-100 text-espresso-900 hover:bg-white",
  ghost: "btn bg-transparent text-inherit hover:text-bronze-500",
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  disabled,
  icon,
  target,
}: {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: ReactNode;
  target?: string;
}) {
  const classes = cn(variantClass[variant], sizeClass[size], "group/btn gap-3", className);
  const inner = (
    <>
      <span>{children}</span>
      {icon ?? null}
    </>
  );

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={classes} target={target} rel={target === "_blank" ? "noreferrer" : undefined}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {inner}
    </button>
  );
}

export function TextLink({
  href,
  children,
  tone = "dark",
  className,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors",
        tone === "light" ? "text-ivory-100 hover:text-bronze-300" : "text-espresso-900 hover:text-bronze-700",
        className,
      )}
    >
      <span className="border-b border-current pb-1">{children}</span>
      {arrow ? (
        <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </Link>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p className={cn(tone === "light" ? "eyebrow-light" : "eyebrow", "flex items-center gap-3", className)}>
      <span className={cn("h-px w-6", tone === "light" ? "bg-bronze-400/60" : "bg-bronze-500/60")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  action,
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  action?: { href: string; label: string };
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2
          className={cn(
            "display mt-3 text-4xl sm:text-5xl lg:text-[3.4rem]",
            tone === "light" ? "text-ivory-100" : "text-espresso-800",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {intro ? (
          <div className={cn("mt-4 text-[15px] leading-[1.75] sm:text-[17px]", tone === "light" ? "text-ivory-200/90" : "text-espresso-700")}>
            {intro}
          </div>
        ) : null}
      </div>
      {action ? (
        <TextLink href={action.href} tone={tone} className="shrink-0 md:mb-2">
          {action.label}
        </TextLink>
      ) : null}
    </div>
  );
}

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Array<{ label: string; href?: string }>;
  tone?: "light" | "dark";
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-7">
      <ol className={cn("flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em]", tone === "light" ? "text-ivory-200/75" : "text-espresso-600")}>
        <li>
          <Link href="/" className="transition-colors hover:text-bronze-400">
            Inicio
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span className="text-bronze-500/50">/</span>
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-bronze-400">
                {item.label}
              </Link>
            ) : (
              <span className={tone === "light" ? "text-ivory-200" : "text-espresso-700"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  art = "mountains",
  breadcrumbs,
  children,
  align = "left",
  size = "md",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  art?: ArtVariant;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children?: ReactNode;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
      <Artwork variant={art} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/82 to-espresso-950/15" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true">
        <Engraving kind="map" className="absolute -right-8 top-1/2 h-[125%] w-auto -translate-y-1/2 text-bronze-300/[0.14]" />
        <LotSeal code="444-ORIGEN" className="absolute bottom-7 right-12 h-24 w-24 text-bronze-300/60" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso-950 to-transparent" />
      <div
        className={cn(
          "container-x relative z-10",
          size === "sm" ? "hero-pad-sm" : size === "lg" ? "hero-pad-lg" : "hero-pad-md",
          align === "center" && "text-center",
        )}
      >
        <div className={cn(align === "center" && "mx-auto max-w-3xl")}>
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
          {eyebrow ? (
            <div className={cn(align === "center" && "flex justify-center")}>
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
            </div>
          ) : null}
          <h1 className="display mt-4 max-w-4xl text-4xl text-ivory-50 sm:text-6xl lg:text-7xl">{title}</h1>
          {intro ? <div className="lead-light mt-5 max-w-2xl">{intro}</div> : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function CTABand({
  eyebrow,
  title,
  text,
  primary,
  secondary,
  art = "contour",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  art?: ArtVariant;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-espresso-900 text-ivory-100">
      <Artwork variant={art} className="absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/95 via-espresso-950/60 to-espresso-950/15" />
      <Engraving
        kind="branch"
        className="pointer-events-none absolute -right-6 top-1/2 hidden h-[135%] w-auto -translate-y-1/2 text-bronze-300/[0.22] lg:block"
      />
      <div className="container-x relative z-10 hero-pad-md">
        <div className="max-w-2xl">
          {eyebrow ? <Eyebrow tone="light">{eyebrow}</Eyebrow> : null}
          <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
          {text ? <p className="lead-light mt-5 max-w-xl">{text}</p> : null}
          {primary || secondary ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {primary ? (
                <Button href={primary.href} variant="primary" icon={<ArrowUpRight size={14} />}>
                  {primary.label}
                </Button>
              ) : null}
              {secondary ? (
                <Button href={secondary.href} variant="outline-light" icon={<ArrowRight size={14} />}>
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Ornament({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={cn("ornament", tone === "light" && "text-bronze-300", className)} aria-hidden="true">
      <span className={cn("h-1.5 w-1.5 rotate-45", tone === "light" ? "bg-bronze-300/80" : "bg-bronze-500/80")} />
    </div>
  );
}

export function Stat({
  value,
  label,
  tone = "light",
  className,
}: {
  value: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={cn("font-serif text-3xl sm:text-4xl", tone === "light" ? "text-ivory-100" : "text-espresso-800")}>{value}</p>
      <p className={cn("mt-1 text-[10px] font-medium uppercase tracking-[0.14em]", tone === "light" ? "text-ivory-200/75" : "text-espresso-600")}>{label}</p>
    </div>
  );
}

export function Tag({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return <span className={cn(tone === "light" ? "tag-light" : "tag", className)}>{children}</span>;
}
