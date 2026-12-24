import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "kovra_mock_session";
const CHALLENGE_COOKIE = "kovra_mock_challenge";
const DEV_SECRET = "kovra-phase-4-mock-session-secret";

export type MockSession = {
  name: "Demo User";
  expiresAt: number;
};

export type MockChallenge = {
  flow: "sign-up" | "sign-in";
  stage: "otp" | "passcode";
  attempts: number;
  locked: boolean;
  expiresAt: number;
};

function secret(): string {
  const value = process.env.AUTH_SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test") {
    return DEV_SECRET;
  }
  throw new Error("AUTH_SESSION_SECRET must be set for deployed mock authentication.");
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function sealMockValue(value: MockSession | MockChallenge): string {
  const payload = Buffer.from(JSON.stringify(value)).toString("base64url");
  return payload + "." + sign(payload);
}

function unsealMockValue<T>(token: string | undefined): T | null {
  if (!token) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return null;

  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function getMockSession(): Promise<MockSession | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = unsealMockValue<MockSession>(token);
  if (!session || session.expiresAt <= Date.now() || session.name !== "Demo User") {
    return null;
  }
  return session;
}

export async function getMockChallenge(): Promise<MockChallenge | null> {
  const token = (await cookies()).get(CHALLENGE_COOKIE)?.value;
  return unsealMockValue<MockChallenge>(token);
}

export async function setMockChallenge(challenge: MockChallenge): Promise<void> {
  (await cookies()).set(CHALLENGE_COOKIE, sealMockValue(challenge), {
    ...cookieOptions,
    maxAge: 10 * 60,
  });
}

export async function setMockSession(): Promise<void> {
  const session: MockSession = {
    name: "Demo User",
    expiresAt: Date.now() + 60 * 60 * 1000,
  };
  const store = await cookies();
  store.set(SESSION_COOKIE, sealMockValue(session), {
    ...cookieOptions,
    maxAge: 60 * 60,
  });
  store.delete(CHALLENGE_COOKIE);
}

export async function clearMockAuth(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(CHALLENGE_COOKIE);
}

export const mockAuthCookieNames = { SESSION_COOKIE, CHALLENGE_COOKIE } as const;
