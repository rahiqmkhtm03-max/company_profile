import Link from "next/link";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const { footer, navigation } = siteConfig;

  return (
    <footer className="w-full bg-inverse-surface text-inverse-on-surface">
      <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-outline-variant/15 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={32}
                height={32}
                className="h-8 w-8 rounded-md object-contain"
              />
              <span className="font-display text-xl font-bold text-on-primary">
                {siteConfig.companyName}
              </span>
            </Link>

            <p className="max-w-sm text-[15px] leading-6 text-outline-variant">
              {footer.description}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.contact.maps.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lokasi Kantor Belways"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-variant/10 text-inverse-on-surface transition-all hover:bg-primary-container hover:text-on-primary"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${footer.corporateEmail}`}
                aria-label="Email Korporat Belways"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-variant/10 text-inverse-on-surface transition-all hover:bg-primary-container hover:text-on-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/#kontak"
                aria-label="Hubungi Tim Belways"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-variant/10 text-inverse-on-surface transition-all hover:bg-primary-container hover:text-on-primary"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-xs font-semibold tracking-wider text-sky-tint uppercase">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              {navigation.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-outline-variant transition-colors hover:text-inverse-on-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-sky-tint uppercase">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-[13px] text-outline-variant">
              {footer.mainServices.map((service) => (
                <li key={service}>
                  <Link
                    href="/#layanan"
                    className="transition-colors hover:text-inverse-on-surface"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-sky-tint uppercase">
              Kontak Korporat
            </h4>
            <div className="space-y-3 text-[13px] text-outline-variant">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-tint"
                  aria-hidden="true"
                />
                <span>{footer.corporateAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-sky-tint"
                  aria-hidden="true"
                />
                <span>{footer.corporatePhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-sky-tint"
                  aria-hidden="true"
                />
                <span>{footer.corporateEmail}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-[13px] text-outline-variant sm:flex-row">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link
              href="/#kontak"
              className="transition-colors hover:text-inverse-on-surface"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/#kontak"
              className="transition-colors hover:text-inverse-on-surface"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/#kontak"
              className="transition-colors hover:text-inverse-on-surface"
            >
              Pusat Bantuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
