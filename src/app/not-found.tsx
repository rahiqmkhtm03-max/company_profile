import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main
        id="main-content"
        className="flex w-full flex-1 items-center justify-center px-5 pt-24 pb-16 sm:px-8"
      >
        <div className="max-w-md space-y-5 text-center">
          <p className="font-display text-5xl font-bold text-primary">404</p>
          <h1 className="font-display text-2xl font-bold text-on-background">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-[15px] leading-6 text-on-surface-variant">
            Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded bg-primary-container px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
