import { getMockChallenge, setMockSession } from "@/lib/auth-session";

export async function POST() {
  const challenge = await getMockChallenge();
  if (
    !challenge ||
    challenge.flow !== "sign-up" ||
    challenge.stage !== "passcode" ||
    challenge.expiresAt <= Date.now()
  ) {
    return Response.json({ error: "Your sign-up session expired. Start again." }, { status: 400 });
  }

  await setMockSession();
  return Response.json({ next: "/dashboard" });
}
