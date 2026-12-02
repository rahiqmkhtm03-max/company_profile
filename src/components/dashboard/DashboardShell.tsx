"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ExternalLink,
  KeyRound,
  Newspaper,
  Shield,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { LogoutButton } from "@/components/LogoutButton";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";
import { UsersTab } from "@/components/dashboard/UsersTab";
import { RolesTab } from "@/components/dashboard/RolesTab";
import { NewsTab } from "@/components/dashboard/NewsTab";
import type { PublicUser } from "@/lib/types";

type DashboardTabKey = "berita" | "users" | "roles" | "keamanan";

export function DashboardShell({ admin }: { admin: PublicUser }) {
  const [activeTab, setActiveTab] = useState<DashboardTabKey>("berita");

  const tabs: Array<{
    key: DashboardTabKey;
    label: string;
    icon: typeof Newspaper;
  }> = [
    { key: "berita", label: "CRUD Berita", icon: Newspaper },
    { key: "users", label: "Manajemen User", icon: Users },
    { key: "roles", label: "Manajemen Role", icon: Shield },
    { key: "keamanan", label: "Ganti Password", icon: KeyRound },
  ];

  return (
    <div className="min-h-screen bg-surface-subtle">
      <header className="sticky top-0 z-40 border-b border-border-hairline bg-surface-card/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-contain"
            />
            <div>
              <span className="font-display text-base font-bold text-primary sm:text-lg">
                {siteConfig.companyName} Dashboard
              </span>
              <p className="hidden text-xs text-on-surface-variant sm:block">
                Masuk sebagai {admin.name} ({admin.email})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-border-hairline bg-surface-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface-container-low sm:text-sm"
            >
              <span>Landing Page</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1280px] space-y-6 px-5 py-8 sm:px-8">
        <div
          role="note"
          className="flex flex-col justify-between gap-3 rounded-xl border border-error/25 bg-error-container/50 p-4 text-sm text-on-error-container sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Pengingat Keamanan:</strong> Jika masih menggunakan
              password admin bawaan (<code>123456</code>), segera ganti melalui
              tab <strong>Ganti Password</strong> sebelum website dipublikasikan.
            </span>
          </div>
          {activeTab !== "keamanan" && (
            <button
              type="button"
              onClick={() => setActiveTab("keamanan")}
              className="shrink-0 cursor-pointer rounded bg-on-error-container px-3 py-1.5 text-xs font-semibold text-on-error hover:opacity-90"
            >
              Ganti Sekarang
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Menu Dashboard Admin"
              className="flex flex-row gap-2 overflow-x-auto rounded-xl border border-border-hairline bg-surface-card p-2.5 shadow-sm lg:flex-col"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 rounded-lg bg-primary-container px-4 py-2.5 text-left text-sm font-semibold text-on-primary"
                        : "inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <section className="lg:col-span-9">
            {activeTab === "berita" && <NewsTab />}
            {activeTab === "users" && <UsersTab currentAdminId={admin.id} />}
            {activeTab === "roles" && <RolesTab />}
            {activeTab === "keamanan" && <ChangePasswordForm />}
          </section>
        </div>
      </main>
    </div>
  );
}
