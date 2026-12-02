import { NextResponse } from "next/server";
import { dbDelete, dbFindOne, dbList, dbUpdate } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";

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
    const role = await dbFindOne<RoleRecord>("Roles", { id });
    if (!role) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    const isSystem = String(role.is_system).toLowerCase() === "true";
    const body = (await request.json()) as {
      name?: string;
      description?: string;
      permissions?: string[];
    };

    const nextName = isSystem
      ? String(role.name)
      : String(body.name || role.name)
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "");

    if (nextName.length < 2) {
      return NextResponse.json(
        { error: "Nama role minimal 2 karakter." },
        { status: 400 }
      );
    }

    const permissions = Array.isArray(body.permissions)
      ? body.permissions.map(String)
      : undefined;

    const updated = await dbUpdate<RoleRecord>("Roles", id, {
      name: nextName,
      description:
        body.description !== undefined
          ? String(body.description).trim()
          : role.description,
      permissions:
        permissions !== undefined
          ? JSON.stringify(permissions)
          : role.permissions,
    });

    return NextResponse.json({
      role: {
        id: String(updated.id),
        name: String(updated.name),
        description: String(updated.description || ""),
        permissions:
          permissions ??
          ((): string[] => {
            try {
              const p = JSON.parse(String(updated.permissions || "[]"));
              return Array.isArray(p) ? p.map(String) : [];
            } catch {
              return [];
            }
          })(),
        is_system: isSystem,
        created_at: String(updated.created_at || ""),
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui role.";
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
    const [role, users] = await Promise.all([
      dbFindOne<RoleRecord>("Roles", { id }),
      dbList<UserRecord>("Users"),
    ]);

    if (!role) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    if (String(role.is_system).toLowerCase() === "true") {
      return NextResponse.json(
        { error: "Role bawaan sistem tidak boleh dihapus." },
        { status: 400 }
      );
    }

    const usedByUsers = users.some((u) => String(u.role_id) === String(id));
    if (usedByUsers) {
      return NextResponse.json(
        {
          error:
            "Role ini masih dipakai oleh pengguna. Pindahkan pengguna ke role lain terlebih dahulu.",
        },
        { status: 400 }
      );
    }

    await dbDelete("Roles", id);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus role.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
