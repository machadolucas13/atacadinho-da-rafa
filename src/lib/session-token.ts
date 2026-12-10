const encoder = new TextEncoder();
const lifetime = 24 * 60 * 60 * 1000;

async function signature(secret: string, timestamp: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, encoder.encode(timestamp));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function signSession(secret: string) {
  const timestamp = String(Date.now());
  return timestamp + "." + await signature(secret, timestamp);
}

export async function verifySession(secret: string | undefined, session: string | undefined) {
  if (!secret || !session || !/^\d{13}\.[0-9a-f]{64}$/.test(session)) return false;
  const [timestamp, mac] = session.split(".");
  const age = Date.now() - Number(timestamp);
  return age >= 0 && age < lifetime && mac === await signature(secret, timestamp);
}
