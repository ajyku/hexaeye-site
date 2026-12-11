// Server code: imported only by app/api/contact/route.ts.
import { Redis } from "@upstash/redis"

// Same design as the Sajag website's limiter (no code is shared between repositories). Its own key
// prefix keeps its counters apart from other sites on the shared Upstash instance.
// The privacy notice (app/privacy/page.tsx) says the IP counter is deleted after one hour:
// keep WINDOW_MS and that sentence in step.

const KEY_PREFIX = "hexaeye-contact:"
const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_REQUESTS = 5

let redis: Redis | null = null
let redisUnavailable = false

function getRedis(): Redis | null {
  if (redisUnavailable) return null
  if (redis) return redis
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) {
    redisUnavailable = true
    return null
  }
  try {
    redis = new Redis({ url, token })
    return redis
  } catch {
    redisUnavailable = true
    return null
  }
}

// In-memory fallback for local development or a Redis outage (per server instance).
const fallback = new Map<string, { count: number; resetTime: number }>()

export async function isRateLimited(key: string): Promise<boolean> {
  const client = getRedis()
  if (client) {
    try {
      const redisKey = `${KEY_PREFIX}${key}`
      const count = await client.incr(redisKey)
      if (count === 1) await client.expire(redisKey, Math.ceil(WINDOW_MS / 1000))
      return count > MAX_REQUESTS
    } catch {
      // Redis error: fall through to the in-memory counter.
    }
  }

  const now = Date.now()
  const entry = fallback.get(key)
  if (!entry || now > entry.resetTime) {
    fallback.set(key, { count: 1, resetTime: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > MAX_REQUESTS
}
