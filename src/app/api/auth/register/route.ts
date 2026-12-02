import { NextResponse } from "next/server";
import {
  dbCreate,
  dbFindOne,
  dbList,
  isDatabaseConfigured,
} from "@/lib/apps-script";
import { hashPassword, setSessionCookie } from "@/lib/auth";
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
      name?: string;
      email?: string;
      password?: string;
    };

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const existingUser = await dbFindOne<UserRecord>("Users", { email });
    if (existingUser) {
      return NextResponse.json(
        { error: "Email tersebut sudah terdaftar. Silakan masuk atau gunakan email lain." },
        { status: 409 }
      );
    }

    const roles = await dbList<RoleRecord>("Roles");
    const defaultUserRole = roles.find(
      (r) => String(r.name).toLowerCase() === "user"
    );
    if (!defaultUserRole) {
      return NextResponse.json(
        {
          error:
            "Role default 'user' belum tersedia. Jalankan initTables() di Apps Script terlebih dahulu.",
        },
        { status: 500 }
      );
    }

    const passwordHash = await hashPassword(password);
    const created = await dbCreate<UserRecord>("Users", {
      name,
      email,
      password_hash: passwordHash,
      role_id: String(defaultUserRole.id),
      status: "active",
    });

    await setSessionCookie({
      userId: String(created.id),
      email: String(created.email),
      name: String(created.name),
      roleName: "user",
    });

    return NextResponse.json(
      {
        user: {
          id: String(created.id),
          name: String(created.name),
          email: String(created.email),
          roleName: "user",
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mendaftarkan akun.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
