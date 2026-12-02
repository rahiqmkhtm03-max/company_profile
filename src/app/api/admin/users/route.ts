import { NextResponse } from "next/server";
import { dbList } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import type { PublicUser, RoleRecord, UserRecord } from "@/lib/types";

export async function GET(request: Request) {
  try {
    const admin = await requireAdminUser();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Khusus administrator." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").trim().toLowerCase();

    const [users, roles] = await Promise.all([
      dbList<UserRecord>("Users"),
      dbList<RoleRecord>("Roles"),
    ]);

    const roleMap = new Map(
      roles.map((r) => [String(r.id), String(r.name)])
    );

    const sanitized: PublicUser[] = users
      .map((u): PublicUser => ({
        id: String(u.id),
        name: String(u.name),
        email: String(u.email),
        role_id: String(u.role_id),
        role_name: roleMap.get(String(u.role_id)) || "user",
        status:
          String(u.status).toLowerCase() === "active" ? "active" : "inactive",
        created_at: String(u.created_at || ""),
        updated_at: String(u.updated_at || ""),
      }))
      .filter((u) => {
        if (!search) return true;
        return (
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          u.role_name.toLowerCase().includes(search)
        );
      });

    return NextResponse.json({ users: sanitized });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat daftar pengguna.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
