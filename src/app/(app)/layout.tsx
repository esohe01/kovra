import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getMockSession } from "@/lib/auth-session";

export default async function AppLayout({ children }: { children: ReactNode }) {
  if (!(await getMockSession())) redirect("/sign-in");
  return children;
}
