import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, ShieldAlert, UserCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChangePasswordForm } from "@/components/ChangePasswordForm";
import { LogoutButton } from "@/components/LogoutButton";
import { getAuthenticatedUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

interface ProfilePageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/masuk?redirect=/profil");
  }

  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main id="main-content" className="w-full flex-1 pt-24 pb-16">
        <div className="mx-auto max-w-3xl space-y-6 px-5 sm:px-8">
          {error === "forbidden" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-error/30 bg-error-container p-4 text-sm text-on-error-container"
            >
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">Akses Dashboard Ditolak</p>
                <p className="mt-0.5">
                  Halaman Dashboard hanya dapat dibuka oleh akun dengan role{" "}
                  <strong>admin</strong>.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UserCircle className="h-8 w-8" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-on-background">
                    {user.name}
                  </h1>
                  <span className="rounded-full bg-sky-tint/30 px-2.5 py-0.5 text-xs font-semibold text-on-secondary-fixed uppercase">
                    {user.role_name}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {user.role_name === "admin" && (
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Dashboard</span>
                </Link>
              )}
              <LogoutButton />
            </div>
          </div>

          <ChangePasswordForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
