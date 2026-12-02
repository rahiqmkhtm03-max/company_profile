"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  Eye,
  ImagePlus,
  Info,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { NewsRecord } from "@/lib/types";

export function NewsTab() {
  const [articles, setArticles] = useState<NewsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<NewsRecord | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Cloud Tech");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [thumbnailPath, setThumbnailPath] = useState("/images/news-cloud.svg");
  const [status, setStatus] = useState<"draft" | "published">("published");

  const [previewArticle, setPreviewArticle] = useState<NewsRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<NewsRecord | null>(null);

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/news", { cache: "no-store" });
      const data = (await res.json()) as {
        news?: NewsRecord[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Gagal memuat berita.");
        return;
      }
      setArticles(data.news || []);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setCategory("Cloud Tech");
    setExcerpt("");
    setContent("");
    setThumbnailPath("/images/news-cloud.svg");
    setStatus("published");
    setShowForm(true);
    setError(null);
  }

  function openEdit(item: NewsRecord) {
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category || "Wawasan");
    setExcerpt(item.excerpt);
    setContent(item.content);
    setThumbnailPath(item.thumbnail_path || "/images/news-cloud.svg");
    setStatus(item.status === "published" ? "published" : "draft");
    setShowForm(true);
    setError(null);
  }

  async function handleFileUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { path?: string; error?: string };
      if (!res.ok || !data.path) {
        setError(data.error || "Gagal mengunggah thumbnail.");
        return;
      }

      setThumbnailPath(data.path);
    } catch {
      setError("Terjadi gangguan saat mengunggah gambar.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editing
        ? `/api/admin/news/${editing.id}`
        : "/api/admin/news";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          excerpt,
          content,
          thumbnail_path: thumbnailPath,
          status,
        }),
      });

      const data = (await res.json()) as {
        article?: NewsRecord;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan artikel.");
        return;
      }

      if (data.article) {
        if (editing) {
          setArticles((prev) =>
            prev.map((a) => (a.id === editing.id ? data.article! : a))
          );
        } else {
          setArticles((prev) => [data.article!, ...prev]);
        }
      }
      setShowForm(false);
    } catch {
      setError("Terjadi gangguan jaringan saat menyimpan berita.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: NewsRecord) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/news/${item.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal menghapus berita.");
        return;
      }
      setArticles((prev) => prev.filter((a) => a.id !== item.id));
      setConfirmDelete(null);
    } catch {
      setError("Terjadi gangguan jaringan saat menghapus berita.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-on-background">
            Manajemen Berita &amp; Artikel
          </h2>
          <p className="text-sm text-on-surface-variant">
            Artikel berstatus <strong>Published</strong> langsung tampil di
            Landing Page.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tulis Berita Baru</span>
        </button>
      </div>

      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-secondary-container bg-surface-container-low p-4 text-xs leading-5 text-on-secondary-fixed"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <strong>Catatan Media Lokal:</strong> Gambar yang diunggah disimpan di{" "}
          <code>public/uploads/</code> pada komputer lokal Anda. Saat deploy ke
          Vercel pada Step 4 nanti, penyimpanan file di server bersifat
          sementara — kita akan menawarkan migrasi ke cloud storage (Vercel Blob /
          Cloudinary) lewat modul <code>src/lib/storage.ts</code>.
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-error/25 bg-error-container px-4 py-3 text-sm text-on-error-container"
        >
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-primary-fixed-dim bg-surface-card p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-on-background">
              {editing ? "Edit Artikel" : "Tambah Artikel Baru"}
            </h3>
            <button
              type="button"
              aria-label="Tutup form berita"
              onClick={() => setShowForm(false)}
              className="rounded p-1.5 text-on-surface-variant hover:bg-surface-container-low"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="newsTitle"
                className="block text-sm font-semibold text-on-surface"
              >
                Judul Artikel *
              </label>
              <input
                id="newsTitle"
                type="text"
                required
                minLength={4}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul artikel yang jelas dan informatif"
                className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="newsCategory"
                className="block text-sm font-semibold text-on-surface"
              >
                Kategori
              </label>
              <input
                id="newsCategory"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Cloud Tech / Keamanan Siber"
                className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="newsExcerpt"
              className="block text-sm font-semibold text-on-surface"
            >
              Ringkasan Singkat
            </label>
            <input
              id="newsExcerpt"
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Ringkasan 1-2 kalimat untuk kartu berita"
              className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="newsContent"
              className="block text-sm font-semibold text-on-surface"
            >
              Isi Artikel * (pisahkan paragraf dengan baris kosong)
            </label>
            <textarea
              id="newsContent"
              required
              minLength={10}
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tulis isi artikel lengkap di sini..."
              className="w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2.5 text-sm text-on-surface"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="newsThumbnailFile"
                className="block text-sm font-semibold text-on-surface"
              >
                Upload Thumbnail (JPG/PNG/WEBP, maks. 2MB)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded border border-primary/40 bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-primary hover:bg-surface-container-low">
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {uploading ? "Mengunggah..." : "Pilih Gambar Lokal"}
                  </span>
                  <input
                    id="newsThumbnailFile"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={uploading}
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>
                <span className="truncate text-xs text-on-surface-variant">
                  {thumbnailPath}
                </span>
              </div>
              {thumbnailPath && (
                <img
                  src={thumbnailPath}
                  alt="Pratinjau thumbnail artikel"
                  className="h-28 w-48 rounded-lg border border-border-hairline object-cover"
                />
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="newsStatus"
                className="block text-sm font-semibold text-on-surface"
              >
                Status Publikasi
              </label>
              <select
                id="newsStatus"
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value === "published" ? "published" : "draft"
                  )
                }
                className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface"
              >
                <option value="published">Published (Tampil di Landing Page)</option>
                <option value="draft">Draft (Disimpan sebagai konsep)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[40px] rounded border border-border-hairline px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex min-h-[40px] items-center gap-2 rounded bg-primary-container px-5 py-2 text-sm font-semibold text-on-primary hover:bg-primary disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{saving ? "Menyimpan..." : "Simpan Berita"}</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-border-hairline bg-surface-card py-14 text-sm text-on-surface-variant">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Memuat daftar berita...</span>
        </div>
      ) : articles.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface-card py-12 text-center text-sm text-on-surface-variant">
          Belum ada berita. Klik <strong>Tulis Berita Baru</strong> untuk
          membuat artikel pertama.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {articles.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border-hairline bg-surface-card p-5 shadow-sm"
            >
              <div className="flex gap-4">
                <img
                  src={item.thumbnail_path || "/images/news-cloud.svg"}
                  alt={item.title}
                  className="h-20 w-28 shrink-0 rounded-lg border border-border-hairline object-cover"
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-surface-container px-2 py-0.5 text-[11px] font-semibold text-primary">
                      {item.category || "Wawasan"}
                    </span>
                    <span
                      className={
                        item.status === "published"
                          ? "rounded-full bg-sky-tint/30 px-2 py-0.5 text-[11px] font-semibold text-on-secondary-fixed"
                          : "rounded-full bg-surface-container-low px-2 py-0.5 text-[11px] font-semibold text-on-surface-variant"
                      }
                    >
                      {item.status === "published" ? "Published" : "Draft"}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 font-display text-base font-semibold text-on-background">
                    {item.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-on-surface-variant">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border-hairline pt-3">
                <button
                  type="button"
                  onClick={() => setPreviewArticle(item)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-border-hairline px-3 py-1 text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pratinjau</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-border-hairline px-3 py-1 text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ubah</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(item)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-error/30 px-3 py-1 text-xs font-semibold text-error hover:bg-error-container"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {previewArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-news-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/50 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-xl border border-border-hairline bg-surface-card p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded bg-secondary-fixed px-2.5 py-0.5 text-xs font-semibold text-on-secondary-fixed">
                  {previewArticle.category}
                </span>
                <h3
                  id="preview-news-title"
                  className="mt-2 font-display text-2xl font-bold text-on-background"
                >
                  {previewArticle.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup pratinjau"
                onClick={() => setPreviewArticle(null)}
                className="rounded p-1.5 text-on-surface-variant hover:bg-surface-container-low"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <img
              src={previewArticle.thumbnail_path || "/images/news-cloud.svg"}
              alt={previewArticle.title}
              className="h-56 w-full rounded-lg border border-border-hairline object-cover"
            />

            <p className="text-sm font-medium text-on-background">
              {previewArticle.excerpt}
            </p>
            <div className="space-y-3 text-sm leading-6 whitespace-pre-line text-on-surface-variant">
              {previewArticle.content}
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-news-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/50 p-4"
        >
          <div className="w-full max-w-md space-y-4 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-xl">
            <h3
              id="confirm-delete-news-title"
              className="font-display text-lg font-bold text-on-background"
            >
              Hapus Berita?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Artikel <strong>{confirmDelete.title}</strong> akan dihapus
              permanen dari Google Spreadsheet.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="min-h-[40px] rounded border border-border-hairline px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleDelete(confirmDelete)}
                className="min-h-[40px] rounded bg-error px-4 py-2 text-sm font-semibold text-on-error hover:opacity-90 disabled:opacity-60"
              >
                {saving ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
