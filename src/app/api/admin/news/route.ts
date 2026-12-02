import { NextResponse } from "next/server";
import { dbCreate, dbList } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import type { NewsRecord } from "@/lib/types";

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function GET() {
  try {
    const admin = await requireAdminUser();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Khusus administrator." },
        { status: 403 }
      );
    }

    const rows = await dbList<NewsRecord>("News");
    const sorted = rows.sort((a, b) =>
      String(b.created_at || "").localeCompare(String(a.created_at || ""))
    );
    return NextResponse.json({ news: sorted });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat daftar berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdminUser();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Khusus administrator." },
        { status: 403 }
      );
    }

    const body = (await request.json()) as {
      title?: string;
      slug?: string;
      category?: string;
      excerpt?: string;
      content?: string;
      thumbnail_path?: string;
      status?: "draft" | "published";
    };

    const title = String(body.title || "").trim();
    const category = String(body.category || "Wawasan").trim();
    const excerpt = String(body.excerpt || "").trim();
    const content = String(body.content || "").trim();
    const thumbnailPath =
      String(body.thumbnail_path || "").trim() || "/images/news-cloud.svg";
    const status = body.status === "published" ? "published" : "draft";

    if (title.length < 4 || content.length < 10) {
      return NextResponse.json(
        { error: "Judul (min. 4 karakter) dan isi berita (min. 10 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const existing = await dbList<NewsRecord>("News");
    let slug = toSlug(body.slug ? String(body.slug) : title);
    if (!slug) {
      slug = `artikel-${Date.now()}`;
    }
    if (existing.some((n) => String(n.slug).toLowerCase() === slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const created = await dbCreate<NewsRecord>("News", {
      title,
      slug,
      category,
      excerpt: excerpt || content.slice(0, 140),
      content,
      thumbnail_path: thumbnailPath,
      status,
      author_id: admin.id,
    });

    return NextResponse.json({ article: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
