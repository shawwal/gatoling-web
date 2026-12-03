import React from 'react'
import styles from './cat-mascot.module.css'

export default function CatMascot() {
  return (
    <div className={styles.stage} role="img" aria-label="Gatoling, the animated travelling cat mascot">
      <span className={`${styles.chip} ${styles.chipOne}`}>Hello</span>
      <span className={`${styles.chip} ${styles.chipTwo}`}>Halo</span>
      <span className={`${styles.chip} ${styles.chipThree}`}>Привет</span>
      <span className={`${styles.chip} ${styles.chipFour}`}>Apa khabar</span>

      <svg
        className={styles.cat}
        viewBox="0 0 420 400"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="goggleGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8f6ff" />
            <stop offset="48%" stopColor="#8bd3f5" />
            <stop offset="100%" stopColor="#4aa8df" />
          </linearGradient>
          <linearGradient id="scarfGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b8c9ae" />
            <stop offset="100%" stopColor="#7d987c" />
          </linearGradient>
        </defs>

        <ellipse className={styles.shadow} cx="210" cy="367" rx="108" ry="15" fill="#020a18" opacity="0.5" />

        <g className={styles.catBob}>
          <g className={styles.tail}>
            <path
              d="M292 292c54 11 92-24 77-61-10-24-40-29-49-10-8 16 6 32 22 24"
              fill="none"
              stroke="#5b351f"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <path
              d="M292 292c54 11 92-24 77-61-10-24-40-29-49-10-8 16 6 32 22 24"
              fill="none"
              stroke="#fff2d8"
              strokeWidth="21"
              strokeLinecap="round"
            />
          </g>

          <ellipse cx="210" cy="292" rx="88" ry="83" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />
          <ellipse cx="210" cy="308" rx="55" ry="50" fill="#f6dcc0" opacity="0.72" />

          <path d="M148 246c8 24 32 40 62 40s54-16 62-40" fill="none" stroke="#e3c19e" strokeWidth="4" opacity="0.7" />

          <ellipse cx="165" cy="349" rx="37" ry="23" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />
          <ellipse cx="255" cy="349" rx="37" ry="23" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />
          <path d="M151 353h28M241 353h28" stroke="#5b351f" strokeWidth="4" strokeLinecap="round" opacity="0.45" />

          <g className={styles.pawWave}>
            <ellipse cx="286" cy="300" rx="20" ry="31" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" transform="rotate(-12 286 300)" />
            <path d="M280 293v13M291 291v14" stroke="#5b351f" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          </g>

          <ellipse cx="164" cy="317" rx="21" ry="30" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" transform="rotate(8 164 317)" />
          <path d="M158 310v13M169 308v13" stroke="#5b351f" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />

          <path
            d="M143 246c20 24 47 37 67 37s47-13 67-37c-8 23-32 44-67 44s-59-21-67-44Z"
            fill="url(#scarfGreen)"
            stroke="#4d3b2a"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <g className={styles.scarfTail}>
            <path
              d="M269 268c22 4 38 15 46 31-17 1-32-4-45-15-7-6-9-11-1-16Z"
              fill="url(#scarfGreen)"
              stroke="#4d3b2a"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </g>

          <g className={styles.head}>
            <g className={styles.earLeft}>
              <path d="M146 128c-12-32-12-61 3-74 20 10 37 36 45 58Z" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" strokeLinejoin="round" />
              <path d="M157 113c-6-22-6-37 1-46 12 10 21 26 25 39Z" fill="#f28ca2" opacity="0.8" />
            </g>
            <g className={styles.earRight}>
              <path d="M274 128c12-32 12-61-3-74-20 10-37 36-45 58Z" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" strokeLinejoin="round" />
              <path d="M263 113c6-22 6-37-1-46-12 10-21 26-25 39Z" fill="#f28ca2" opacity="0.8" />
            </g>

            <circle cx="210" cy="170" r="91" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />

            <path
              d="M123 146c4-56 38-85 87-85s83 29 87 85c-22-14-49-20-87-20s-65 6-87 20Z"
              fill="#bd8049"
              stroke="#5b351f"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path d="M210 63v82" stroke="#5b351f" strokeWidth="3" opacity="0.18" />
            <path d="M123 146c24-12 52-18 87-18s63 6 87 18" fill="none" stroke="#8b5730" strokeWidth="8" strokeLinecap="round" />

            <path d="M126 127c28-15 140-15 168 0" fill="none" stroke="#4a2c18" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="168" cy="119" rx="35" ry="25" fill="url(#goggleGlass)" stroke="#5b351f" strokeWidth="8" />
            <ellipse cx="252" cy="119" rx="35" ry="25" fill="url(#goggleGlass)" stroke="#5b351f" strokeWidth="8" />
            <path d="M203 119h14" stroke="#5b351f" strokeWidth="9" strokeLinecap="round" />
            <path d="M151 108c7-7 18-11 29-10" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
            <path d="M235 108c7-7 18-11 29-10" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.65" />

            <g className={styles.eye}>
              <ellipse cx="177" cy="176" rx="13" ry="17" fill="#2c1a10" />
              <circle cx="181" cy="170" r="4.5" fill="#ffffff" />
            </g>
            <g className={styles.eye}>
              <ellipse cx="243" cy="176" rx="13" ry="17" fill="#2c1a10" />
              <circle cx="247" cy="170" r="4.5" fill="#ffffff" />
            </g>

            <ellipse cx="145" cy="205" rx="18" ry="10" fill="#f28ca2" opacity="0.42" />
            <ellipse cx="275" cy="205" rx="18" ry="10" fill="#f28ca2" opacity="0.42" />

            <path d="M210 201l-8-6h16Z" fill="#ee819c" stroke="#5b351f" strokeWidth="3" strokeLinejoin="round" />
            <path d="M210 203c-4 8-11 12-19 8M210 203c4 8 11 12 19 8" fill="none" stroke="#5b351f" strokeWidth="4" strokeLinecap="round" />

            <path d="M142 196l-24-5M143 205l-22 6M278 196l24-5M277 205l22 6" stroke="#5b351f" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          </g>
        </g>
      </svg>
    </div>
  )
}
