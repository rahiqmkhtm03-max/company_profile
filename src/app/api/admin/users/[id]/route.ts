import { NextResponse } from "next/server";
import { dbDelete, dbFindOne, dbList, dbUpdate } from "@/lib/apps-script";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function isAdminRole(roleId: string, roles: RoleRecord[]): boolean {
  const role = roles.find((r) => String(r.id) === String(roleId));
  return Boolean(role && String(role.name).toLowerCase() === "admin");
}

function countActiveAdmins(users: UserRecord[], roles: RoleRecord[]): number {
  return users.filter(
    (u) =>
      String(u.status).toLowerCase() === "active" &&
      isAdminRole(String(u.role_id), roles)
  ).length;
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
    const body = (await request.json()) as {
      role_id?: string;
      status?: "active" | "inactive";
      name?: string;
    };

    const [targetUser, allUsers, allRoles] = await Promise.all([
      dbFindOne<UserRecord>("Users", { id }),
      dbList<UserRecord>("Users"),
      dbList<RoleRecord>("Roles"),
    ]);

    if (!targetUser) {
      return NextResponse.json(
        { error: "Pengguna tidak ditemukan." },
        { status: 404 }
      );
    }

    const nextRoleId = body.role_id ? String(body.role_id) : String(targetUser.role_id);
    const nextStatus = body.status
      ? String(body.status).toLowerCase()
      : String(targetUser.status).toLowerCase();

    if (nextStatus !== "active" && nextStatus !== "inactive") {
      return NextResponse.json(
        { error: "Status pengguna tidak valid." },
        { status: 400 }
      );
    }

    const validRole = allRoles.some((r) => String(r.id) === nextRoleId);
    if (!validRole) {
      return NextResponse.json(
        { error: "Role yang dipilih tidak valid." },
        { status: 400 }
      );
    }

    if (String(targetUser.id) === admin.id) {
      if (nextStatus === "inactive") {
        return NextResponse.json(
          { error: "Anda tidak dapat menonaktifkan akun Anda sendiri." },
          { status: 400 }
        );
      }
      if (!isAdminRole(nextRoleId, allRoles)) {
        return NextResponse.json(
          { error: "Anda tidak dapat menurunkan role admin milik Anda sendiri." },
          { status: 400 }
        );
      }
    }

    const wasActiveAdmin =
      String(targetUser.status).toLowerCase() === "active" &&
      isAdminRole(String(targetUser.role_id), allRoles);
    const remainsActiveAdmin =
      nextStatus === "active" && isAdminRole(nextRoleId, allRoles);

    if (wasActiveAdmin && !remainsActiveAdmin) {
      if (countActiveAdmins(allUsers, allRoles) <= 1) {
        return NextResponse.json(
          { error: "Tidak dapat mengubah akun ini karena merupakan admin aktif terakhir." },
          { status: 400 }
        );
      }
    }

    const updated = await dbUpdate<UserRecord>("Users", id, {
      name: body.name ? String(body.name).trim() : targetUser.name,
      role_id: nextRoleId,
      status: nextStatus,
    });

    const roleName =
      allRoles.find((r) => String(r.id) === String(updated.role_id))?.name ||
      "user";

    return NextResponse.json({
      user: {
        id: String(updated.id),
        name: String(updated.name),
        email: String(updated.email),
        role_id: String(updated.role_id),
        role_name: String(roleName),
        status: updated.status,
        created_at: updated.created_at,
        updated_at: updated.updated_at,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui pengguna.";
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
    const [targetUser, allUsers, allRoles] = await Promise.all([
      dbFindOne<UserRecord>("Users", { id }),
      dbList<UserRecord>("Users"),
      dbList<RoleRecord>("Roles"),
    ]);

    if (!targetUser) {
      return NextResponse.json(
        { error: "Pengguna tidak ditemukan." },
        { status: 404 }
      );
    }

    if (String(targetUser.id) === admin.id) {
      return NextResponse.json(
        { error: "Anda tidak dapat menghapus akun Anda sendiri." },
        { status: 400 }
      );
    }

    const isTargetActiveAdmin =
      String(targetUser.status).toLowerCase() === "active" &&
      isAdminRole(String(targetUser.role_id), allRoles);

    if (isTargetActiveAdmin && countActiveAdmins(allUsers, allRoles) <= 1) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus admin aktif terakhir." },
        { status: 400 }
      );
    }

    await dbDelete("Users", id);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus pengguna.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
