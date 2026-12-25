import { setMockChallenge, type MockChallenge } from "@/lib/auth-session";

const OTP_LIFETIME_MS = 60 * 1000;

export async function POST(request: Request) {
  let body: { flow?: unknown };
  try {
    body = (await request.json()) as { flow?: unknown };
  } catch {
    return Response.json({ error: "Request body is invalid." }, { status: 400 });
  }

  if (body.flow !== "sign-up" && body.flow !== "sign-in") {
    return Response.json({ error: "Choose a valid mock sign-in flow." }, { status: 400 });
  }

  const challenge: MockChallenge = {
    flow: body.flow,
    stage: "otp",
    attempts: 0,
    locked: false,
    expiresAt: Date.now() + OTP_LIFETIME_MS,
  };
  await setMockChallenge(challenge);
  return Response.json({ expiresAt: challenge.expiresAt });
}
