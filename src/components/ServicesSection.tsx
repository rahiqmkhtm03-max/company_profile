import Link from "next/link";
import {
  ArrowRight,
  Cable,
  Cloud,
  LineChart,
  Lock,
  Terminal,
  UserCog,
} from "lucide-react";
import { siteConfig, type ServiceItem } from "@/config/site";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "cloud":
      return <Cloud className="h-6 w-6" aria-hidden="true" />;
    case "terminal":
      return <Terminal className="h-6 w-6" aria-hidden="true" />;
    case "lock":
      return <Lock className="h-6 w-6" aria-hidden="true" />;
    case "insights":
      return <LineChart className="h-6 w-6" aria-hidden="true" />;
    case "cable":
      return <Cable className="h-6 w-6" aria-hidden="true" />;
    case "manage_accounts":
      return <UserCog className="h-6 w-6" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const { services } = siteConfig;

  return (
    <section
      id="layanan"
      className="w-full bg-surface-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-12 max-w-3xl space-y-4 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-tint/25 px-3 py-1">
            <span className="text-xs font-semibold tracking-wider text-on-secondary-fixed uppercase">
              {services.badge}
            </span>
          </div>

          <h2 className="font-display text-3xl leading-[1.2] font-bold tracking-[-0.02em] text-on-background sm:text-[38px]">
            {services.title}
          </h2>

          <p className="text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-8">
            {services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.items.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-xl border border-border-hairline bg-surface-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-tertiary-fixed-dim hover:shadow-lg sm:p-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded bg-primary/10 text-primary transition-colors group-hover:bg-primary-container group-hover:text-on-primary">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="rounded-full bg-surface-container px-2.5 py-1 text-xs font-semibold text-on-surface-variant">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-on-background transition-colors group-hover:text-primary">
                  {service.title}
                </h3>

                <p className="text-[15px] leading-6 text-on-surface-variant">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-border-hairline/70 pt-5">
                <Link
                  href={`/?layanan=${service.id}#kontak`}
                  className="inline-flex w-full items-center justify-between text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
