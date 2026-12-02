import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getAuthenticatedUser } from "@/lib/auth";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Dashboard Admin | ${siteConfig.companyName}`,
  description: `Panel administrasi konten berita, pengguna, dan role ${siteConfig.companyName}.`,
};

export default async function DashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/masuk?redirect=/dashboard");
  }

  if (user.role_name !== "admin") {
    redirect("/profil?error=forbidden");
  }

  return <DashboardShell admin={user} />;
}
