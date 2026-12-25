import { getMockChallenge, setMockChallenge } from "@/lib/auth-session";

export async function POST() {
  const challenge = await getMockChallenge();
  if (!challenge || challenge.stage !== "otp") {
    return Response.json({ error: "Start again to request a new code." }, { status: 400 });
  }
  if (challenge.locked) {
    return Response.json({ error: "Too many incorrect codes. Start again to continue." }, { status: 429 });
  }

  const expiresAt = Date.now() + 60 * 1000;
  await setMockChallenge({ ...challenge, attempts: 0, expiresAt });
  return Response.json({ expiresAt });
}
