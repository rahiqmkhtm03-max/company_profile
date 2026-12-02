import { CloudCog, Headphones, ShieldCheck, Users } from "lucide-react";
import { siteConfig, type StrengthItem } from "@/config/site";

function StrengthIcon({ icon }: { icon: StrengthItem["icon"] }) {
  switch (icon) {
    case "cloud_sync":
      return <CloudCog className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "support_agent":
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section
      id="tentang-kami"
      className="w-full border-y border-border-hairline/70 bg-surface-card py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative order-2 lg:order-1 lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-border-hairline shadow-lg">
              <img
                src={about.image.src}
                alt={about.image.alt}
                width={1000}
                height={920}
                className="h-[340px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-8 rounded-lg border border-border-hairline bg-surface-card p-5 shadow-xl sm:absolute sm:right-6 sm:-bottom-6 sm:mx-0 sm:mt-0 sm:max-w-xs">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-sky-tint/30 text-primary">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-on-background">
                    {about.statBadge.title}
                  </div>
                  <p className="text-[13px] text-on-surface-variant">
                    {about.statBadge.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-6 lg:order-2 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary-fixed/60 px-3 py-1">
              <span className="text-xs font-semibold tracking-wider text-on-secondary-fixed uppercase">
                {about.badge}
              </span>
            </div>

            <h2 className="font-display text-3xl leading-[1.2] font-bold tracking-[-0.02em] text-on-background sm:text-[38px]">
              {about.title}
            </h2>

            <p className="text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-8">
              {about.lead}
            </p>

            <p className="text-[15px] leading-6 text-on-surface-variant">
              {about.body}
            </p>

            <div className="space-y-3.5 pt-2">
              {about.strengths.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-lg border border-border-hairline/70 bg-surface-subtle p-4 transition-colors duration-200 hover:bg-surface-container-low"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                    <StrengthIcon icon={item.icon} />
                  </div>
                  <div>
                    <h3 className="font-display text-[17px] leading-6 font-semibold text-on-background">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-5 text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
