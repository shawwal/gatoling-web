import React, { useState } from 'react'
import { createClient, SupabaseClient } from '@supabase/supabase-js'
import styles from './waitlist.module.css'

// Change this if your cat logo has a different file name in /public/images
const CAT_IMAGE = '/images/icon.png'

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
  success: "You're on the list! We'll email you when Gatoling is ready. 🎉",
  duplicate: "You're already on the list. See you soon! 😺",
  error: 'Something went wrong. Please try again.',
}

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [inputError, setInputError] = useState('')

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
      } else if (error.code === '23505') {
        // 23505 = unique violation: this email is already saved
        setStatus('duplicate')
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

  return (
    <section className={styles.wrapper}>
      <div className={styles.catStage} aria-hidden="true">
        <div className={`${styles.catMover} ${celebrating ? styles.celebrate : ''}`}>
          <img src={CAT_IMAGE} alt="" className={styles.cat} draggable={false} />
        </div>
        <div className={`${styles.shadow} ${celebrating ? styles.shadowCelebrate : ''}`} />
        {celebrating && (
          <div className={styles.sparkles}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className={styles.sparkle} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
        )}
      </div>

      <h1 className={styles.title}>Join the Gatoling waitlist</h1>
      <p className={styles.subtitle}>
        Be the first to know when new features launch. No spam, just one email when it's ready.
      </p>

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
        {inputError || MESSAGES[status]}
      </p>
    </section>
  )
}