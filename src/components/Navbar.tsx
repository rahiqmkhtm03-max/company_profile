"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Menu, User, X } from "lucide-react";
import { siteConfig } from "@/config/site";

interface NavUser {
  name: string;
  role_name: string;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<NavUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.user) {
          setCurrentUser(data.user as NavUser);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    if (mobileOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const accountHref = currentUser
    ? currentUser.role_name === "admin"
      ? "/dashboard"
      : "/profil"
    : "/masuk";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border-hairline/80 bg-surface-card/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-primary transition-colors hover:bg-surface-container lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Link
            href="/"
            className="flex items-center gap-3 rounded-md py-1"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-md object-contain"
            />
            <span className="font-display text-xl font-bold tracking-tight text-primary">
              {siteConfig.companyName}
            </span>
          </Link>
        </div>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item, idx) => (
            <Link
              key={item.key}
              href={item.href}
              className={
                idx === 0
                  ? "rounded-lg bg-primary-container px-3.5 py-1.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
                  : "py-1.5 text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {currentUser ? (
            <Link
              href={accountHref}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
            >
              {currentUser.role_name === "admin" && (
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {currentUser.role_name === "admin" ? "Dashboard" : "Profil"}
              </span>
            </Link>
          ) : (
            <Link
              href="/masuk"
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
            >
              Masuk
            </Link>
          )}

          <Link
            href="/#kontak"
            className="hidden min-h-[42px] items-center justify-center rounded-lg bg-primary-container px-5 py-2.5 text-sm font-semibold text-on-primary shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary sm:inline-flex"
          >
            Konsultasi Gratis
          </Link>

          <Link
            href={accountHref}
            aria-label={currentUser ? `Akun ${currentUser.name}` : "Portal akun pengguna"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary transition-colors hover:bg-primary-container"
          >
            <User className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-hairline bg-surface-card px-5 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-low hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border-hairline pt-3">
              <Link
                href={accountHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-primary/30 px-4 py-2 text-sm font-semibold text-primary hover:bg-surface-container-low"
              >
                {currentUser
                  ? currentUser.role_name === "admin"
                    ? "Buka Dashboard Admin"
                    : "Profil Saya"
                  : "Masuk / Daftar"}
              </Link>
              <Link
                href="/#kontak"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-primary-container px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
              >
                Konsultasi Gratis
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
