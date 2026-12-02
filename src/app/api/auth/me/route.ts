import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/apps-script";
import { getAuthenticatedUser } from "@/lib/auth";

export async function GET() {
  const configured = isDatabaseConfigured();
  const user = await getAuthenticatedUser();

  if (!user) {
    return NextResponse.json(
      { user: null, dbConfigured: configured },
      { status: 401 }
    );
  }

  return NextResponse.json({ user, dbConfigured: configured });
}
