import { clearMockAuth } from "@/lib/auth-session";

export async function POST() {
  await clearMockAuth();
  return Response.json({ next: "/sign-in" });
}
