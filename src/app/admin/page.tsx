import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminEntryPage() {
  redirect((await isAdminAuthenticated()) ? "/admin/dashboard" : "/admin/login");
}
