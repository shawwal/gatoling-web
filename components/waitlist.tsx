import React, { useRef, useState } from 'react'
import CatMascot from './cat-mascot'
import styles from './waitlist.module.css'

type Status = 'idle' | 'loading' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (status === 'loading' || status === 'success') return

    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus('error')
      setMessage('Please enter a valid email address, e.g. you@example.com.')
      inputRef.current?.focus()
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          website,
          source: 'waitlist-page',
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again in a moment.')
      }

      setStatus('success')
      setEmail('')
      setMessage(
        data.duplicate
          ? "You're already on the list. We'll be in touch!"
          : "You're on the list! Keep an eye on your inbox."
      )
    } catch (error) {
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again in a moment.'
      )
    }
  }

  const isBusy = status === 'loading'
  const isDone = status === 'success'
  const messageClass =
    status === 'error' ? styles.error : status === 'success' ? styles.success : styles.helper

  return (
    <section className={styles.page}>
      <div className={styles.orbOne} aria-hidden="true" />
      <div className={styles.orbTwo} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Early access waitlist
          </span>

          <h1 className={styles.title}>
            Learn a language with a <span className={styles.titleAccent}>cat</span> by your side.
          </h1>

          <p className={styles.subtitle}>
            Gatoling is getting ready to launch. Join the waitlist and be the first to know when
            the adventure begins — with 850 common words across Russian, English, Malay, and
            Indonesian.
          </p>

          <div className={styles.formCard}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <label className={styles.label} htmlFor="waitlist-email">
                Email address
              </label>

              <div className={styles.row}>
                <input
                  ref={inputRef}
                  id="waitlist-email"
                  className={styles.input}
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status === 'error') {
                      setStatus('idle')
                      setMessage('')
                    }
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  inputMode="email"
                  aria-describedby="waitlist-message"
                  disabled={isBusy || isDone}
                />

                <button className={styles.button} type="submit" disabled={isBusy || isDone}>
                  {isBusy ? 'Joining…' : isDone ? "You're in!" : 'Join the waitlist'}
                </button>
              </div>

              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="waitlist-website">Website</label>
                <input
                  id="waitlist-website"
                  name="website"
                  type="text"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <p
                id="waitlist-message"
                className={messageClass}
                role={status === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {message || 'Be first in line when Gatoling opens its doors.'}
              </p>

              <p className={styles.note}>
                No spam — just the occasional launch update. Unsubscribe any time.
              </p>
            </form>
          </div>

          <ul className={styles.stats} aria-label="What Gatoling offers">
            <li>
              <strong>4</strong> languages
            </li>
            <li>
              <strong>850</strong> common words
            </li>
            <li>
              <strong>1</strong> curious cat
            </li>
          </ul>
        </div>

        <div className={styles.visual}>
          <CatMascot />
        </div>
      </div>
    </section>
  )
}
