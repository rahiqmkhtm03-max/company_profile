import { NextResponse } from "next/server";
import { dbCreate, dbList } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord } from "@/lib/types";

function parsePermissions(raw: string): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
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

    const roles = await dbList<RoleRecord>("Roles");
    const formatted = roles.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      description: String(r.description || ""),
      permissions: parsePermissions(String(r.permissions || "")),
      is_system: String(r.is_system).toLowerCase() === "true",
      created_at: String(r.created_at || ""),
    }));

    return NextResponse.json({ roles: formatted });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat daftar role.";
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
      name?: string;
      description?: string;
      permissions?: string[];
    };

    const name = String(body.name || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "");
    const description = String(body.description || "").trim();
    const permissions = Array.isArray(body.permissions)
      ? body.permissions.map(String)
      : [];

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama role minimal 2 karakter huruf/angka." },
        { status: 400 }
      );
    }

    const existing = await dbList<RoleRecord>("Roles");
    if (existing.some((r) => String(r.name).toLowerCase() === name)) {
      return NextResponse.json(
        { error: "Nama role tersebut sudah ada." },
        { status: 409 }
      );
    }

    const created = await dbCreate<RoleRecord>("Roles", {
      name,
      description,
      permissions: JSON.stringify(permissions),
      is_system: false,
    });

    return NextResponse.json(
      {
        role: {
          id: String(created.id),
          name: String(created.name),
          description: String(created.description || ""),
          permissions,
          is_system: false,
          created_at: String(created.created_at || ""),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menambahkan role.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
