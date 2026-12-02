"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const { contact, services } = siteConfig;

  const [fullName, setFullName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceInterest, setServiceInterest] = useState(
    services.items[0]?.id ?? "cloud"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("layanan");
    if (
      requestedService &&
      services.items.some((item) => item.id === requestedService)
    ) {
      setServiceInterest(requestedService);
    }
  }, [services.items]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setFullName("");
    setCompanyEmail("");
    setPhone("");
    setMessage("");
  }

  return (
    <section
      id="kontak"
      className="w-full bg-surface-subtle py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-12 max-w-3xl space-y-3 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-tint/25 px-3 py-1">
            <span className="text-xs font-semibold tracking-wider text-on-secondary-fixed uppercase">
              {contact.badge}
            </span>
          </div>

          <h2 className="font-display text-3xl leading-[1.2] font-bold tracking-[-0.02em] text-on-background sm:text-[38px]">
            {contact.title}
          </h2>

          <p className="text-base leading-7 text-on-surface-variant sm:text-lg sm:leading-8">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-6 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-md sm:p-10">
              <h3 className="font-display text-xl font-semibold text-on-background">
                Kirimkan Kebutuhan Proyek Anda
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-on-surface"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Bpk. / Ibu Nama Lengkap"
                      className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-3 text-[15px] text-on-surface transition-shadow focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="companyEmail"
                      className="block text-sm font-semibold text-on-surface"
                    >
                      Email Perusahaan *
                    </label>
                    <input
                      id="companyEmail"
                      name="companyEmail"
                      type="email"
                      required
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      placeholder="nama@perusahaan.co.id"
                      className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-3 text-[15px] text-on-surface transition-shadow focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-on-surface"
                    >
                      Nomor Telepon / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812 xxxx xxxx"
                      className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-3 text-[15px] text-on-surface transition-shadow focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="serviceInterest"
                      className="block text-sm font-semibold text-on-surface"
                    >
                      Kebutuhan Layanan *
                    </label>
                    <select
                      id="serviceInterest"
                      name="serviceInterest"
                      value={serviceInterest}
                      onChange={(e) => setServiceInterest(e.target.value)}
                      className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-3 text-[15px] text-on-surface transition-shadow focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                    >
                      {services.items.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-on-surface"
                  >
                    Ringkasan Kebutuhan Proyek *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Jelaskan secara singkat tantangan, target penyelesaian, atau spesifikasi teknologi yang Anda butuhkan..."
                    className="w-full resize-none rounded border border-border-hairline bg-surface-card px-4 py-3 text-[15px] text-on-surface transition-shadow focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded bg-primary-container px-8 py-3.5 text-sm font-semibold text-on-primary shadow transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary sm:w-auto"
                >
                  <span>Kirim Pesan Sekarang</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>

                {submitted && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-3 rounded border border-primary-fixed-dim bg-surface-container-high p-4 text-[13px] text-on-primary-fixed-variant"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      Terima kasih! Pesan Anda telah kami terima. Tim konsultan{" "}
                      {siteConfig.companyName} akan segera menghubungi dalam
                      1×24 jam kerja.
                    </span>
                  </div>
                )}
              </form>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-lg border border-border-hairline bg-surface-card p-5 shadow-sm">
                <PhoneCall
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Telepon &amp; WhatsApp
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-on-background">
                    {contact.phonePrimary}
                  </p>
                  <p className="text-[13px] text-on-surface-variant">
                    {contact.phoneWhatsapp}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-lg border border-border-hairline bg-surface-card p-5 shadow-sm">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Email Resmi
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-on-background">
                    {contact.emailPrimary}
                  </p>
                  <p className="text-[13px] text-on-surface-variant">
                    {contact.emailSales}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-md">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                  <span>{contact.officeName}</span>
                </div>
                <p className="text-[15px] font-semibold text-on-background">
                  {contact.buildingName}
                </p>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {contact.address}
                </p>
                <div className="flex items-center gap-2 pt-1 text-[13px] text-on-surface-variant">
                  <Clock
                    className="h-4 w-4 shrink-0 text-tertiary"
                    aria-hidden="true"
                  />
                  <span>{contact.operatingHours}</span>
                </div>
              </div>

              <div className="relative h-80 w-full overflow-hidden rounded-lg border border-border-hairline bg-surface-container shadow-inner">
                <iframe
                  title="Lokasi Kantor Pusat Belways di Google Maps"
                  src={contact.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />

                <div className="pointer-events-none absolute top-3 left-3 max-w-[235px] rounded border border-border-hairline/80 bg-surface-card/95 p-2.5 shadow-md backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    <span className="text-xs font-bold text-on-background">
                      {siteConfig.legalName}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-4 text-on-surface-variant">
                    {contact.maps.districtLabel}
                  </p>
                </div>

                <a
                  href={contact.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded border border-border-hairline bg-surface-card/95 px-3 py-1.5 text-xs font-semibold text-primary shadow transition-colors hover:bg-surface-card"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border-hairline/70 bg-surface-subtle p-4">
                <ShieldCheck
                  className="h-7 w-7 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-on-background">
                    {contact.trustBadge.title}
                  </p>
                  <p className="text-[13px] text-on-surface-variant">
                    {contact.trustBadge.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
