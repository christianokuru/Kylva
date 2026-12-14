import type { H3Event } from "h3";

// Per-IP limit: at most `limit` hits per `windowMs`.
//
// Shared store: Upstash Redis over its REST API, so every Vercel instance sees the same
// count. Connect it in Vercel (Storage → Upstash Redis) and the env vars are added for you.
// Without those env vars, or if Redis is unreachable, it falls back to a per-instance
// in-memory count, which still stops simple floods.

const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

/** The visitor's IP. Vercel sets x-real-ip itself, so visitors can't fake it. */
const clientIp = (event: H3Event) =>
  getRequestHeader(event, "x-real-ip") ||
  getRequestIP(event, { xForwardedFor: true }) ||
  "unknown";

// ---- Shared (Redis) ----
// Fixed window: one counter per IP per window, which expires on its own.
const redisCount = async (id: string, windowMs: number) => {
  const windowSec = Math.ceil(windowMs / 1000);
  const key = `rl:${id}:${Math.floor(Date.now() / windowMs)}`;
  const res = await fetch(`${redisUrl}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, windowSec],
    ]),
    signal: AbortSignal.timeout(1500),
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const [incr] = (await res.json()) as { result?: number; error?: string }[];
  if (typeof incr?.result !== "number") throw new Error(incr?.error || "Bad Redis reply");
  return incr.result;
};

// ---- Fallback (this instance only) ----
const MAX_TRACKED = 5000;
const buckets = new Map<string, number[]>();

const memoryCount = (id: string, windowMs: number) => {
  const now = Date.now();
  const recent = (buckets.get(id) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(id, recent);
  if (buckets.size > MAX_TRACKED) {
    // Drop only stale entries, so a flood of new IPs can't reset everyone's limit
    for (const [key, times] of buckets) {
      if (!times.some((t) => now - t < windowMs)) buckets.delete(key);
    }
    // Still full of live entries (a flood): drop the oldest
    for (const key of buckets.keys()) {
      if (buckets.size <= MAX_TRACKED) break;
      buckets.delete(key);
    }
  }
  return recent.length;
};

export const tooManyRequests = async (
  event: H3Event,
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
) => {
  const id = `${key}:${clientIp(event)}`;
  if (redisUrl && redisToken) {
    try {
      return (await redisCount(id, windowMs)) > limit;
    } catch (e) {
      console.error("Rate limit: Redis failed, using memory", e);
    }
  }
  return memoryCount(id, windowMs) > limit;
};
