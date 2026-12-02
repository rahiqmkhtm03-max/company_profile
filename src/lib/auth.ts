import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { dbFindOne, dbList, isDatabaseConfigured } from "@/lib/apps-script";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  signSessionToken,
  verifySessionToken,
} from "@/lib/session-token";
import type { PublicUser, RoleRecord, SessionPayload, UserRecord } from "@/lib/types";

export { SESSION_COOKIE_NAME, signSessionToken, verifySessionToken };

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function setSessionCookie(payload: SessionPayload): Promise<void> {
  const token = await signSessionToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionFromCookie(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Mengambil user aktif dari database berdasarkan cookie sesi,
 * sekaligus memastikan status akun aktif dan role terbaru dari Google Sheets.
 */
export async function getAuthenticatedUser(): Promise<PublicUser | null> {
  const session = await getSessionFromCookie();
  if (!session || !isDatabaseConfigured()) {
    return null;
  }

  try {
    const [user, roles] = await Promise.all([
      dbFindOne<UserRecord>("Users", { id: session.userId }),
      dbList<RoleRecord>("Roles"),
    ]);

    if (!user || String(user.status).toLowerCase() !== "active") {
      return null;
    }

    const role = roles.find((r) => String(r.id) === String(user.role_id));
    const roleName = role ? String(role.name).toLowerCase() : "user";

    return {
      id: String(user.id),
      name: String(user.name),
      email: String(user.email),
      role_id: String(user.role_id),
      role_name: roleName,
      status: String(user.status).toLowerCase() === "active" ? "active" : "inactive",
      created_at: String(user.created_at || ""),
      updated_at: String(user.updated_at || ""),
    };
  } catch {
    return null;
  }
}

export async function requireAdminUser(): Promise<PublicUser | null> {
  const user = await getAuthenticatedUser();
  if (!user || user.role_name !== "admin") {
    return null;
  }
  return user;
}
