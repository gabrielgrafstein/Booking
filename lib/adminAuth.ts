// Uses the global Web Crypto API (not Node's `crypto` module) so this file
// works unmodified in both Node route handlers and Edge middleware.

export const ADMIN_COOKIE_NAME = "admin_session";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

async function getSigningKey() {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error("ADMIN_PASSWORD is not configured");
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function randomHex(byteLength: number) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return toHex(bytes.buffer);
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/** Builds a signed, expiring session token to store in the admin_session cookie. */
export async function createSessionToken(): Promise<string> {
  const expires = Date.now() + ADMIN_COOKIE_MAX_AGE * 1000;
  const nonce = randomHex(16);
  const payload = `${expires}.${nonce}`;
  const key = await getSigningKey();
  const signature = toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
  return `${payload}.${signature}`;
}

/** Verifies a session token's signature and expiry. Safe to call with untrusted input. */
export async function isValidSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expiresStr, nonce, signature] = parts;

  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || Date.now() > expires) return false;

  const key = await getSigningKey();
  const expected = toHex(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${expiresStr}.${nonce}`))
  );

  return constantTimeEqual(expected, signature);
}

/** Constant-time comparison of a submitted login password against ADMIN_PASSWORD. */
export function verifyPassword(candidate: string | undefined | null): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !candidate) return false;
  return constantTimeEqual(candidate, expected);
}
