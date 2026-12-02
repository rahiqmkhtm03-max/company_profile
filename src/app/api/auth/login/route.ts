import { NextResponse } from "next/server";
import { dbFindOne, dbList, isDatabaseConfigured } from "@/lib/apps-script";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";

export async function POST(request: Request) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Koneksi Google Spreadsheet belum dikonfigurasi. Lengkapi APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET di .env.local.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const user = await dbFindOne<UserRecord>("Users", { email });
    if (!user) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    if (String(user.status).toLowerCase() !== "active") {
      return NextResponse.json(
        { error: "Akun Anda sedang dinonaktifkan. Hubungi administrator." },
        { status: 403 }
      );
    }

    const validPassword = await verifyPassword(password, String(user.password_hash));
    if (!validPassword) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const roles = await dbList<RoleRecord>("Roles");
    const role = roles.find((r) => String(r.id) === String(user.role_id));
    const roleName = role ? String(role.name).toLowerCase() : "user";

    await setSessionCookie({
      userId: String(user.id),
      email: String(user.email),
      name: String(user.name),
      roleName,
    });

    return NextResponse.json({
      user: {
        id: String(user.id),
        name: String(user.name),
        email: String(user.email),
        roleName,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memproses login.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
