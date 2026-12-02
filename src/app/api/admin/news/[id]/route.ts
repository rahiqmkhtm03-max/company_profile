import { NextResponse } from "next/server";
import { dbDelete, dbFindOne, dbUpdate } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import { deleteFile } from "@/lib/storage";
import type { NewsRecord } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const admin = await requireAdminUser();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Khusus administrator." },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const existing = await dbFindOne<NewsRecord>("News", { id });
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    const body = (await request.json()) as {
      title?: string;
      category?: string;
      excerpt?: string;
      content?: string;
      thumbnail_path?: string;
      status?: "draft" | "published";
    };

    const nextThumb =
      body.thumbnail_path !== undefined
        ? String(body.thumbnail_path).trim()
        : String(existing.thumbnail_path);

    const updated = await dbUpdate<NewsRecord>("News", id, {
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      category:
        body.category !== undefined
          ? String(body.category).trim()
          : existing.category,
      excerpt:
        body.excerpt !== undefined
          ? String(body.excerpt).trim()
          : existing.excerpt,
      content:
        body.content !== undefined
          ? String(body.content).trim()
          : existing.content,
      thumbnail_path: nextThumb || "/images/news-cloud.svg",
      status:
        body.status === "published" || body.status === "draft"
          ? body.status
          : existing.status,
    });

    if (
      existing.thumbnail_path &&
      existing.thumbnail_path !== nextThumb &&
      String(existing.thumbnail_path).startsWith("/uploads/")
    ) {
      await deleteFile(String(existing.thumbnail_path));
    }

    return NextResponse.json({ article: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const admin = await requireAdminUser();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Khusus administrator." },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const existing = await dbFindOne<NewsRecord>("News", { id });
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    await dbDelete("News", id);
    if (existing.thumbnail_path) {
      await deleteFile(String(existing.thumbnail_path));
    }

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus berita.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
