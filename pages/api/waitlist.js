const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const MAX_EMAIL_LENGTH = 254

const rateLimitStore =
  globalThis.__gatolingWaitlistRateLimit || (globalThis.__gatolingWaitlistRateLimit = new Map())

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }

  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(ip) {
  const now = Date.now()
  const current = rateLimitStore.get(ip)

  if (!current || now - current.startedAt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, startedAt: now })

    if (rateLimitStore.size > 1000) {
      for (const [key, value] of rateLimitStore) {
        if (now - value.startedAt > RATE_LIMIT_WINDOW_MS) {
          rateLimitStore.delete(key)
        }
      }
    }

    return false
  }

  current.count += 1
  return current.count > RATE_LIMIT_MAX
}

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(
    /\/$/,
    ''
  )
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ''

  return { url, key }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const payload = typeof req.body === 'string' ? safeParse(req.body) : req.body

  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ error: 'Invalid request body.' })
  }

  // Honeypot field: real users never fill this in.
  if (typeof payload.website === 'string' && payload.website.trim() !== '') {
    return res.status(200).json({ ok: true })
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return res
      .status(400)
      .json({ error: 'Please enter a valid email address, e.g. you@example.com.' })
  }

  const ip = getClientIp(req)
  if (isRateLimited(ip)) {
    res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)))
    return res.status(429).json({ error: 'Too many attempts. Please try again a little later.' })
  }

  const { url, key } = getSupabaseConfig()

  if (!url || !key) {
    console.error('[waitlist] Supabase environment variables are not configured.')
    return res.status(500).json({
      error: 'The waitlist is not configured yet. Please try again later.',
    })
  }

  const source =
    typeof payload.source === 'string' && payload.source.trim()
      ? payload.source.trim().slice(0, 64)
      : 'waitlist-page'

  const userAgent =
    typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'].slice(0, 512) : null

  try {
    const response = await fetch(`${url}/rest/v1/waitlist`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify([
        {
          email,
          source,
          user_agent: userAgent,
        },
      ]),
    })

    if (response.ok) {
      return res.status(200).json({ ok: true, duplicate: false })
    }

    if (response.status === 409) {
      return res.status(200).json({ ok: true, duplicate: true })
    }

    console.error('[waitlist] Supabase rejected the signup with status', response.status)
    return res.status(502).json({
      error: 'We could not save your email right now. Please try again in a moment.',
    })
  } catch (error) {
    console.error('[waitlist] Supabase request failed:', error instanceof Error ? error.message : error)
    return res.status(502).json({
      error: 'We could not reach the waitlist service. Please try again in a moment.',
    })
  }
}

function safeParse(value) {
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}
