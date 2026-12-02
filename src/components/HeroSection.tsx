import Link from "next/link";
import { ArrowRight, Network, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="beranda"
      className="relative w-full overflow-hidden bg-gradient-to-b from-surface-subtle via-surface to-surface-container-low py-14 sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary-fixed/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-sky-tint/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-sky-tint/25 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary-container" />
              <span className="text-xs font-semibold tracking-wider text-on-secondary-fixed uppercase">
                {hero.badge}
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.16] font-bold tracking-[-0.03em] text-on-background sm:text-[44px] lg:text-[54px] lg:leading-[1.14]">
              {hero.title}
            </h1>

            <p className="max-w-2xl text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-8">
              {hero.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-primary-container px-7 py-3.5 text-sm font-semibold text-on-primary shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-border-hairline bg-surface-card px-6 py-3.5 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:bg-surface-container-low"
              >
                <span>{hero.secondaryCta.label}</span>
                <Network className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-4 pt-4 sm:gap-6 sm:pt-6">
              {hero.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="mb-2 h-0.5 w-8 bg-sky-tint" />
                  <div className="font-display text-2xl font-bold tracking-tight text-on-background sm:text-[28px]">
                    {metric.value}
                  </div>
                  <div className="text-xs leading-5 text-on-surface-variant sm:text-[13px]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-border-hairline bg-surface-card shadow-xl">
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                width={1200}
                height={900}
                className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[460px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-on-background/70 via-transparent to-transparent"
              />

              <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3.5 rounded-lg border border-border-hairline/70 bg-surface-card/95 p-4 shadow-md backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm leading-tight font-bold text-on-background">
                    {hero.securityCard.title}
                  </p>
                  <p className="mt-0.5 text-xs text-on-surface-variant sm:text-[13px]">
                    {hero.securityCard.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-3 right-3 flex items-center gap-2 rounded-lg border border-border-hairline bg-surface-card px-4 py-2 shadow-md sm:-top-4 sm:-right-3">
              <span className="h-2.5 w-2.5 rounded-full bg-tertiary-fixed-dim" />
              <span className="text-xs font-semibold text-on-background">
                {hero.slaBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
