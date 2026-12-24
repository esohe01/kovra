import {
  getMockChallenge,
  setMockChallenge,
  setMockSession,
  type MockChallenge,
} from "@/lib/auth-session";

export async function POST(request: Request) {
  let body: { code?: unknown };
  try {
    body = (await request.json()) as { code?: unknown };
  } catch {
    return Response.json({ error: "Enter the six-digit code." }, { status: 400 });
  }

  const challenge = await getMockChallenge();
  if (!challenge || challenge.stage !== "otp") {
    return Response.json({ error: "Start again to request a new code." }, { status: 400 });
  }
  if (challenge.locked) {
    return Response.json(
      { error: "Too many incorrect codes. Start again to continue." },
      { status: 429 },
    );
  }
  if (challenge.expiresAt <= Date.now()) {
    return Response.json({ error: "This code has expired. Request a new code." }, { status: 410 });
  }
  if (body.code !== "123456") {
    const attempts = challenge.attempts + 1;
    const updated: MockChallenge = {
      ...challenge,
      attempts,
      locked: attempts >= 3,
    };
    await setMockChallenge(updated);
    return Response.json(
      {
        error: updated.locked
          ? "Too many incorrect codes. Start again to continue."
          : "That code is incorrect. Check it and try again.",
        attemptsRemaining: Math.max(0, 3 - attempts),
        locked: updated.locked,
      },
      { status: updated.locked ? 429 : 400 },
    );
  }

  if (challenge.flow === "sign-up") {
    await setMockChallenge({
      ...challenge,
      stage: "passcode",
      attempts: 0,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });
    return Response.json({ next: "/create-passcode" });
  }

  await setMockSession();
  return Response.json({ next: "/dashboard" });
}
