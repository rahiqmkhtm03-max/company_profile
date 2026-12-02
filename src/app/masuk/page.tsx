"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dbConfigured, setDbConfigured] = useState(true);
  const [redirectTo, setRedirectTo] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setRedirectTo(params.get("redirect"));

    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        const data = (await res.json()) as {
          user?: { role_name?: string } | null;
          dbConfigured?: boolean;
        };
        if (typeof data.dbConfigured === "boolean") {
          setDbConfigured(data.dbConfigured);
        }
        if (res.ok && data.user) {
          router.replace(
            data.user.role_name === "admin" ? "/dashboard" : "/profil"
          );
        }
      })
      .catch(() => {});
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await response.json()) as {
        error?: string;
        user?: { roleName: string };
      };

      if (!response.ok) {
        setError(data.error || "Login gagal. Periksa kembali email dan password.");
        return;
      }

      const target =
        redirectTo && redirectTo.startsWith("/")
          ? redirectTo
          : data.user?.roleName === "admin"
            ? "/dashboard"
            : "/profil";
      router.push(target);
      router.refresh();
    } catch {
      setError("Terjadi gangguan koneksi. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main
        id="main-content"
        className="flex w-full flex-1 items-center justify-center px-5 pt-24 pb-16 sm:px-8"
      >
        <div className="w-full max-w-md space-y-6 rounded-xl border border-border-hairline bg-surface-card p-7 shadow-md sm:p-9">
          <div className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <LogIn className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-on-background">
              Masuk ke Portal {siteConfig.companyName}
            </h1>
            <p className="text-sm text-on-surface-variant">
              Gunakan akun terdaftar Anda untuk mengakses profil atau dashboard
              admin.
            </p>
          </div>

          {!dbConfigured && (
            <div
              role="note"
              className="flex items-start gap-2.5 rounded-lg border border-secondary-container bg-surface-container-low p-3.5 text-xs leading-5 text-on-secondary-fixed"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                Koneksi Google Spreadsheet belum aktif di server lokal. Lengkapi{" "}
                <code>.env.local</code> dan deploy Apps Script sesuai panduan di{" "}
                <code>documentation/SETUP.md</code> sebelum login.
              </span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-error/25 bg-error-container px-4 py-3 text-sm text-on-error-container"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="loginEmail"
                className="block text-sm font-semibold text-on-surface"
              >
                Email
              </label>
              <input
                id="loginEmail"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.co.id"
                className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-2.5 text-[15px] text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="loginPassword"
                className="block text-sm font-semibold text-on-surface"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="loginPassword"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-2.5 pr-11 text-[15px] text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1.5 text-on-surface-variant hover:text-primary"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded bg-primary-container px-5 py-3 text-sm font-semibold text-on-primary shadow transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{loading ? "Memproses..." : "Masuk"}</span>
            </button>
          </form>

          <p className="text-center text-sm text-on-surface-variant">
            Belum punya akun?{" "}
            <Link
              href="/daftar"
              className="font-semibold text-primary hover:underline"
            >
              Daftar di sini
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
