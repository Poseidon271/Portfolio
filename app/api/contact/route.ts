import { NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 15
const DUPLICATE_WINDOW_MS = 60 * 1000
const MAX_BODY_BYTES = 16 * 1024

type RateBucket = {
  count: number
  resetAt: number
}

const ipBuckets = new Map<string, RateBucket>()
const recentFingerprints = new Map<string, number>()

function pruneMaps(now: number) {
  if (ipBuckets.size > 500) {
    for (const [key, bucket] of ipBuckets.entries()) {
      if (bucket.resetAt <= now) ipBuckets.delete(key)
    }
  }
  if (recentFingerprints.size > 500) {
    for (const [key, expiresAt] of recentFingerprints.entries()) {
      if (expiresAt <= now) recentFingerprints.delete(key)
    }
  }
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  const realIp = req.headers.get("x-real-ip")?.trim()
  return realIp || "local"
}

function normalizeSourcePage(raw: unknown): string {
  if (typeof raw !== "string") return "/"
  const trimmed = raw.trim()
  if (!trimmed) return "/"
  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const parsed = new URL(trimmed)
      return parsed.pathname.slice(0, 255) || "/"
    }
  } catch {
    return "/"
  }
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`
  return withSlash.slice(0, 255)
}

function hasFilledHoneypot(body: Record<string, unknown>): boolean {
  if (typeof body.honeypotFilledCount === "number" && body.honeypotFilledCount > 0) {
    return true
  }
  if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
    return true
  }
  if (body.honeypot && typeof body.honeypot === "object") {
    for (const val of Object.values(body.honeypot as Record<string, unknown>)) {
      if (typeof val === "string" && val.trim().length > 0) {
        return true
      }
    }
  }
  return false
}

export async function POST(req: NextRequest) {
  const contentLength = Number(req.headers.get("content-length") || "0")
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 })
  }

  let rawText: string
  try {
    rawText = await req.text()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 })
  }

  let body: unknown
  try {
    body = JSON.parse(rawText)
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 })
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 })
  }

  const record = body as Record<string, unknown>

  if (hasFilledHoneypot(record)) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 })
  }

  const name = typeof record.name === "string" ? record.name.trim() : ""
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : ""
  const message = typeof record.message === "string" ? record.message.trim() : ""
  const sourcePage = normalizeSourcePage(record.source_page)

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter a valid name (2–120 characters)." },
      { status: 400 }
    )
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    )
  }

  if (message.length < 5 || message.length > 4000) {
    return NextResponse.json(
      { error: "Please enter a message between 5 and 4000 characters." },
      { status: 400 }
    )
  }

  const now = Date.now()
  pruneMaps(now)

  const ip = getClientIp(req)
  const bucket = ipBuckets.get(ip)
  if (bucket && bucket.resetAt > now) {
    if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429 }
      )
    }
    bucket.count += 1
  } else {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
  }

  const fingerprint = `${email}::${message}::${sourcePage}`
  const existingExpiry = recentFingerprints.get(fingerprint)
  if (existingExpiry && existingExpiry > now) {
    return NextResponse.json(
      { error: "Duplicate submission detected. Your message was already received." },
      { status: 409 }
    )
  }

  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    console.error("Contact API misconfiguration: missing database connection string.")
    return NextResponse.json(
      { error: "Service temporarily unavailable. Please try again later." },
      { status: 500 }
    )
  }

  try {
    const sql = neon(databaseUrl)
    const rows = await sql`
      INSERT INTO contact_submissions (name, email, message, source_page)
      VALUES (${name}, ${email}, ${message}, ${sourcePage})
      RETURNING id, created_at
    `

    recentFingerprints.set(fingerprint, now + DUPLICATE_WINDOW_MS)

    const inserted = rows[0] as { id?: unknown; created_at?: unknown } | undefined
    return NextResponse.json(
      {
        ok: true,
        id: inserted?.id ?? null,
        created_at: inserted?.created_at ?? null,
      },
      { status: 201 }
    )
  } catch {
    console.error("Contact submission persistence failure.")
    return NextResponse.json(
      { error: "Unable to save your message right now. Please try again later." },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405 })
}
