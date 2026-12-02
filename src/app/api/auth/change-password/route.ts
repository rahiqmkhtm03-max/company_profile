import { NextResponse } from "next/server";
import { dbFindOne, dbUpdate } from "@/lib/apps-script";
import {
  getAuthenticatedUser,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import type { UserRecord } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const authUser = await getAuthenticatedUser();
    if (!authUser) {
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };

    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (!currentPassword || newPassword.length < 6) {
      return NextResponse.json(
        {
          error:
            "Password saat ini wajib diisi dan password baru minimal 6 karakter.",
        },
        { status: 400 }
      );
    }

    const userRecord = await dbFindOne<UserRecord>("Users", { id: authUser.id });
    if (!userRecord) {
      return NextResponse.json(
        { error: "Akun tidak ditemukan." },
        { status: 404 }
      );
    }

    const validCurrent = await verifyPassword(
      currentPassword,
      String(userRecord.password_hash)
    );
    if (!validCurrent) {
      return NextResponse.json(
        { error: "Password saat ini tidak sesuai." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);
    await dbUpdate<UserRecord>("Users", authUser.id, {
      password_hash: newHash,
    });

    return NextResponse.json({
      ok: true,
      message: "Password berhasil diperbarui.",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mengganti password.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
