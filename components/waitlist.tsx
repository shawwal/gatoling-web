'use client'

import React, { useEffect, useState } from 'react'
import { createClient, SupabaseClient } from '@supabase/supabase-js'
import styles from './waitlist.module.css'

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Fredoka:wght@500;600;700&display=swap'

const IMG = '/images/waitlist'

type Status = 'idle' | 'loading' | 'success' | 'duplicate' | 'error'

let supabase: SupabaseClient | null = null
function getSupabase() {
  if (!supabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) {
      throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY')
    }
    supabase = createClient(url, key)
  }
  return supabase
}

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

const MESSAGES: Record<Status, string> = {
  idle: '',
  loading: 'Saving…',
  success: "You're on the list! We'll email you when Gatoling is ready.",
  duplicate: "You're already on the list. See you soon!",
  error: 'Something went wrong. Please try again.',
}

// What the cat says while it walks
const GREETINGS = ['Hello!', 'How do you do?', 'Cheers!', 'Lovely day!', 'Brilliant!']

const CONFETTI_COLORS = ['#ef7d57', '#ffd45c', '#4d5b86', '#9fd18b', '#e8607a']
const CONFETTI = Array.from({ length: 20 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: (i % 7) * 0.06,
  dur: 1.2 + (i % 5) * 0.18,
  rot: (i * 53) % 360,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
}))

function Cloud({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 62" aria-hidden="true">
      <path
        d="M20 56 C4 56 4 34 20 33 C18 17 39 11 47 22 C53 5 82 5 85 24 C99 19 114 30 105 44 C117 48 111 59 100 56 Z"
        fill="#fff"
        stroke="#5a3a22"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [inputError, setInputError] = useState('')
  const [greeting, setGreeting] = useState(0)
  const [burst, setBurst] = useState(0)

  // Change the cat's greeting every few seconds
  useEffect(() => {
    const id = setInterval(() => setGreeting((g) => (g + 1) % GREETINGS.length), 2600)
    return () => clearInterval(id)
  }, [])

  // Load the fonts once, in the browser
  useEffect(() => {
    if (document.getElementById('waitlist-fonts')) return
    const link = document.createElement('link')
    link.id = 'waitlist-fonts'
    link.rel = 'stylesheet'
    link.href = FONTS_URL
    document.head.appendChild(link)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleanEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setInputError('Please enter a valid email address.')
      return
    }
    setInputError('')
    setStatus('loading')

    try {
      const { error } = await getSupabase().from('waitlist').insert({ email: cleanEmail })

      if (!error) {
        setStatus('success')
        setEmail('')
        setBurst((b) => b + 1)
      } else if (error.code === '23505') {
        // 23505 = unique violation: this email is already saved
        setStatus('duplicate')
        setBurst((b) => b + 1)
      } else {
        console.error(error)
        setStatus('error')
      }
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const celebrating = status === 'success' || status === 'duplicate'
  const bubbleText = celebrating ? 'Brilliant! See you soon!' : GREETINGS[greeting]

  return (
    <section className={styles.page}>
      <div className={`${styles.hero} ${celebrating ? styles.celebrating : ''}`}>
        {/* ---------- Sky ---------- */}
        <div className={styles.sun} aria-hidden="true" />
        <Cloud className={`${styles.cloud} ${styles.cloud1}`} />
        <Cloud className={`${styles.cloud} ${styles.cloud2}`} />

        {/* ---------- Text + form ---------- */}
        <div className={styles.heroText}>
          <h1 className={styles.title}>
            Learn <span className={styles.mark}>English</span> with a little travel buddy
          </h1>
          <p className={styles.subtitle}>
            Gatoling focuses on one language only, so every lesson goes into everyday British English.
            Join the waitlist and we&apos;ll let you know when it&apos;s ready.
          </p>

          <div className={styles.formWrap}>
            <img src={`${IMG}/cat-head.png`} alt="" className={styles.peek} aria-hidden="true" />

            <div className={styles.formCard}>
              {celebrating && (
                <div key={burst} className={styles.confetti} aria-hidden="true">
                  {CONFETTI.map((c, i) => (
                    <span
                      key={i}
                      style={
                        {
                          '--x': `${c.x}%`,
                          '--delay': `${c.delay}s`,
                          '--dur': `${c.dur}s`,
                          '--rot': `${c.rot}deg`,
                          '--color': c.color,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              )}

              <h2 className={styles.formTitle}>Save your spot!</h2>

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <label htmlFor="waitlist-email" className={styles.srOnly}>
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={styles.input}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (inputError) setInputError('')
                  }}
                  disabled={status === 'loading'}
                  aria-invalid={inputError ? true : undefined}
                  aria-describedby="waitlist-message"
                />
                <button type="submit" className={styles.button} disabled={status === 'loading'}>
                  {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
                </button>
              </form>

              <p
                id="waitlist-message"
                role="status"
                className={`${styles.message} ${
                  inputError || status === 'error' ? styles.messageError : styles.messageOk
                }`}
              >
                {inputError || MESSAGES[status] || 'One email when we launch. No spam.'}
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Hills, road and the walking cat ---------- */}
        <div className={styles.scene}>
          <svg className={styles.hills} viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70 C 200 20, 420 100, 640 60 S 1020 15, 1200 65 L1200 220 L0 220 Z" fill="#c8e6a8" />
            <path d="M0 110 C 260 75, 470 130, 720 102 S 1060 86, 1200 106 L1200 220 L0 220 Z" fill="#9fd18b" />
            <path d="M0 150 C 300 140, 900 140, 1200 150 L1200 185 C 900 177, 300 177, 0 185 Z" fill="#f3d9a6" />
            <path d="M0 185 C 300 177, 900 177, 1200 185 L1200 220 L0 220 Z" fill="#86c277" />
            <g fill="none" stroke="#5a3a22" strokeWidth="3">
              <path d="M0 70 C 200 20, 420 100, 640 60 S 1020 15, 1200 65" vectorEffect="non-scaling-stroke" />
              <path d="M0 110 C 260 75, 470 130, 720 102 S 1060 86, 1200 106" vectorEffect="non-scaling-stroke" />
              <path d="M0 150 C 300 140, 900 140, 1200 150" vectorEffect="non-scaling-stroke" />
              <path d="M0 185 C 300 177, 900 177, 1200 185" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>

          <div className={styles.walker} aria-hidden="true">
            <div key={bubbleText} className={styles.bubble}>
              {bubbleText}
            </div>
            <div className={styles.hop}>
              <div className={styles.flip}>
                <div className={styles.cat} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
