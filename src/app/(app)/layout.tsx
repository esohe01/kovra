import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/dashboard/app-shell";
import { getMockSession } from "@/lib/auth-session";
import "@/styles/dashboard.css";

export default async function AppLayout({ children }: { children: ReactNode }) {
  if (!(await getMockSession())) redirect("/sign-in");
  return <AppShell>{children}</AppShell>;
}
