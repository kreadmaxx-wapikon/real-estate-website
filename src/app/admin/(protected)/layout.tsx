import { requireAdmin } from "@/lib/adminAuth";
import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  if (!admin) redirect("/admin/login");

  return <AdminShell username={admin.username}>{children}</AdminShell>;
}

