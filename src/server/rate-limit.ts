import { createHash } from "node:crypto";

const windowMs = 10 * 60_000;
const limit = 8;
const counters = new Map<string, { count: number; expires: number }>();

export async function allowEnquiry(request: Request) {
  const header = process.env.CONTACT_CLIENT_IP_HEADER;
  const identity = header && request.headers.get(header)?.split(",")[0].trim();
  const key = createHash("sha256").update(identity || "unknown").digest("hex").slice(0, 32);
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const now = Date.now();

  if (url || token) {
    if (!url || !token || new URL(url).protocol !== "https:") throw new Error("Invalid rate limit configuration");
    const fixedKey = `luxy:contact:${Math.floor(now / windowMs)}:${key}`;
    const response = await fetch(new URL("/multi-exec", url), {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([["INCR", fixedKey], ["PEXPIRE", fixedKey, windowMs]]),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error("Rate limiter unavailable");
    const results: { result?: number }[] = await response.json();
    if (typeof results[0]?.result !== "number" || results[1]?.result !== 1) throw new Error("Rate limiter returned an invalid result");
    return results[0].result <= limit;
  }

  for (const [stored, entry] of counters) {
    if (entry.expires <= now) counters.delete(stored);
  }
  const existing = counters.get(key);
  if (!existing && counters.size >= 2000) return false;
  const entry = existing ?? { count: 0, expires: now + windowMs };
  entry.count += 1;
  counters.set(key, entry);
  return entry.count <= limit;
}
