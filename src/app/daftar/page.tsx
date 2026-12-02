"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Nama lengkap minimal 2 karakter.");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Pendaftaran gagal.");
        return;
      }

      router.push("/profil");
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
              <UserPlus className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-on-background">
              Buat Akun {siteConfig.companyName}
            </h1>
            <p className="text-sm text-on-surface-variant">
              Daftar sebagai pengguna untuk mengakses portal akun.
            </p>
          </div>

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
                htmlFor="regName"
                className="block text-sm font-semibold text-on-surface"
              >
                Nama Lengkap
              </label>
              <input
                id="regName"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bpk. / Ibu Nama Lengkap"
                className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-2.5 text-[15px] text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="regEmail"
                className="block text-sm font-semibold text-on-surface"
              >
                Email
              </label>
              <input
                id="regEmail"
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
                htmlFor="regPassword"
                className="block text-sm font-semibold text-on-surface"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="regPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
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

            <div className="space-y-1.5">
              <label
                htmlFor="regConfirmPassword"
                className="block text-sm font-semibold text-on-surface"
              >
                Ulangi Password
              </label>
              <input
                id="regConfirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ketik ulang password"
                className="min-h-[46px] w-full rounded border border-border-hairline bg-surface-card px-4 py-2.5 text-[15px] text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded bg-primary-container px-5 py-3 text-sm font-semibold text-on-primary shadow transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{loading ? "Mendaftarkan..." : "Daftar Sekarang"}</span>
            </button>
          </form>

          <p className="text-center text-sm text-on-surface-variant">
            Sudah punya akun?{" "}
            <Link
              href="/masuk"
              className="font-semibold text-primary hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
