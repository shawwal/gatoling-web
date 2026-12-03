import React from 'react'
import styles from './cat-mascot.module.css'

export default function CatMascot() {
  return (
    <div className={styles.stage} role="img" aria-label="Gatoling, the animated travelling cat mascot">
      <span className={`${styles.chip} ${styles.chipOne}`} aria-hidden="true">Hello</span>
      <span className={`${styles.chip} ${styles.chipTwo}`} aria-hidden="true">Halo</span>
      <span className={`${styles.chip} ${styles.chipThree}`} aria-hidden="true">Привет</span>
      <span className={`${styles.chip} ${styles.chipFour}`} aria-hidden="true">Apa khabar</span>

      <svg
        className={styles.cat}
        viewBox="0 0 480 440"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="goggleGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f8ff" />
            <stop offset="42%" stopColor="#8fd8f8" />
            <stop offset="100%" stopColor="#3d9ed9" />
          </linearGradient>
          <linearGradient id="bedrollBlue" x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0%" stopColor="#a9b5dd" />
            <stop offset="48%" stopColor="#7482b2" />
            <stop offset="100%" stopColor="#515f91" />
          </linearGradient>
          <linearGradient id="jacketTan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2b47f" />
            <stop offset="100%" stopColor="#c08a55" />
          </linearGradient>
          <linearGradient id="shirtGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b5c7ad" />
            <stop offset="100%" stopColor="#7f9c7d" />
          </linearGradient>
          <linearGradient id="packBrown" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9b6035" />
            <stop offset="100%" stopColor="#6d3f21" />
          </linearGradient>
        </defs>

        <ellipse className={styles.shadow} cx="240" cy="411" rx="132" ry="17" fill="#020a18" opacity="0.5" />

        <g className={styles.catBob}>
          <g className={styles.backpack}>
            <g className={styles.bedroll}>
              <rect x="51" y="58" width="354" height="164" rx="82" fill="url(#bedrollBlue)" stroke="#4c3a2f" strokeWidth="6" />
              <ellipse cx="405" cy="140" rx="39" ry="82" fill="#6170a0" stroke="#4c3a2f" strokeWidth="6" />
              <path d="M405 58c-22 18-22 146 0 164" fill="none" stroke="#45537f" strokeWidth="5" opacity="0.8" />
              <path d="M405 122c-11 3-18 9-18 18s7 15 18 18" fill="none" stroke="#45537f" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
              <path d="M86 92c30-18 70-26 112-26" fill="none" stroke="#d6ddff" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
              <path d="M125 58v164M339 58v164" stroke="#5b4a78" strokeWidth="8" opacity="0.38" />
            </g>

            <path
              d="M107 207c2-36 29-57 70-63h126c41 6 68 27 70 63l19 174c2 20-13 32-34 32H122c-21 0-36-12-34-32Z"
              fill="url(#packBrown)"
              stroke="#4c2c17"
              strokeWidth="6"
            />
            <path d="M104 264c-23 0-36 19-30 44l12 41c5 17 18 24 34 19l21-7-15-94Z" fill="#7d4a29" stroke="#4c2c17" strokeWidth="5" />
            <path d="M376 264c23 0 36 19 30 44l-12 41c-5 17-18 24-34 19l-21-7 15-94Z" fill="#7d4a29" stroke="#4c2c17" strokeWidth="5" />
            <path d="M132 247c48 18 168 18 216 0" fill="none" stroke="#52301a" strokeWidth="7" opacity="0.55" />
            <path d="M130 389h220" stroke="#52301a" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
          </g>

          <g className={styles.tail}>
            <path
              d="M318 356c61 12 108-20 103-64-4-36-44-48-60-25-13 19 0 43 23 43 16 0 27-10 29-23"
              fill="none"
              stroke="#5b351f"
              strokeWidth="34"
              strokeLinecap="round"
            />
            <path
              d="M318 356c61 12 108-20 103-64-4-36-44-48-60-25-13 19 0 43 23 43 16 0 27-10 29-23"
              fill="none"
              stroke="#fff2d8"
              strokeWidth="24"
              strokeLinecap="round"
            />
          </g>

          <path d="M180 249c-18 38-22 91-14 145 35 19 113 19 148 0 8-54 4-107-14-145Z" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />

          <path d="M207 266c22-7 44-7 66 0l13 116c-28 13-64 13-92 0Z" fill="url(#shirtGreen)" stroke="#4d3b2a" strokeWidth="5" />
          <path d="M210 280c19 6 41 6 60 0M208 307c22 6 45 6 64 0M205 334c24 6 49 6 68 0" fill="none" stroke="#6f896d" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

          <path
            d="M181 248c-20 34-27 83-21 135l43 15 15-139Z"
            fill="url(#jacketTan)"
            stroke="#5b351f"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M299 248c20 34 27 83 21 135l-43 15-15-139Z"
            fill="url(#jacketTan)"
            stroke="#5b351f"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M214 261l-33 22 18 30 27-24ZM266 261l33 22-18 30-27-24Z" fill="#f0c793" stroke="#5b351f" strokeWidth="4" strokeLinejoin="round" />

          <path d="M191 255c-10 34-13 82-8 128M304 255c10 34 13 82 8 128" fill="none" stroke="#6b3f22" strokeWidth="15" strokeLinecap="round" opacity="0.92" />
          <path d="M191 255c-10 34-13 82-8 128M304 255c10 34 13 82 8 128" fill="none" stroke="#b97b45" strokeWidth="8" strokeLinecap="round" />

          <path d="M192 370c27 9 69 9 96 0l8 27c-31 12-81 12-112 0Z" fill="#5d4a39" stroke="#5b351f" strokeWidth="5" />

          <g className={styles.pawWave}>
            <ellipse cx="316" cy="348" rx="27" ry="35" fill="#6b3f22" stroke="#4c2c17" strokeWidth="6" transform="rotate(-12 316 348)" />
            <path d="M306 338c-3 7-3 15 0 22M320 337c-3 7-3 15 0 22" stroke="#3f2412" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          </g>
          <ellipse cx="164" cy="348" rx="27" ry="35" fill="#6b3f22" stroke="#4c2c17" strokeWidth="6" transform="rotate(10 164 348)" />
          <path d="M156 338c3 7 3 15 0 22M170 337c3 7 3 15 0 22" stroke="#3f2412" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

          <ellipse cx="163" cy="397" rx="41" ry="21" fill="#7b4a26" stroke="#4c2c17" strokeWidth="6" />
          <ellipse cx="317" cy="397" rx="41" ry="21" fill="#7b4a26" stroke="#4c2c17" strokeWidth="6" />
          <path d="M140 399h44M294 399h44" stroke="#4c2c17" strokeWidth="4" strokeLinecap="round" opacity="0.55" />

          <g className={styles.head}>
            <g className={styles.earLeft}>
              <path d="M157 137c-20-36-22-69-5-84 24 9 45 37 57 66Z" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" strokeLinejoin="round" />
              <path d="M166 124c-11-25-12-45-4-56 14 10 27 29 34 47Z" fill="#f28ca2" opacity="0.78" />
            </g>
            <g className={styles.earRight}>
              <path d="M323 137c20-36 22-69 5-84-24 9-45 37-57 66Z" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" strokeLinejoin="round" />
              <path d="M314 124c11-25 12-45 4-56-14 10-27 29-34 47Z" fill="#f28ca2" opacity="0.78" />
            </g>

            <circle cx="240" cy="192" r="106" fill="#fff2d8" stroke="#5b351f" strokeWidth="6" />

            <path
              d="M136 171c4-65 43-100 104-100s100 35 104 100c-27-17-60-25-104-25s-77 8-104 25Z"
              fill="#bd8049"
              stroke="#5b351f"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path d="M240 72v96" stroke="#5b351f" strokeWidth="3" opacity="0.16" />
            <path d="M136 171c29-15 63-23 104-23s75 8 104 23" fill="none" stroke="#8b5730" strokeWidth="9" strokeLinecap="round" />

            <path d="M139 150c33-18 169-18 202 0" fill="none" stroke="#4a2c18" strokeWidth="11" strokeLinecap="round" />
            <ellipse cx="194" cy="140" rx="43" ry="31" fill="url(#goggleGlass)" stroke="#5b351f" strokeWidth="9" />
            <ellipse cx="286" cy="140" rx="43" ry="31" fill="url(#goggleGlass)" stroke="#5b351f" strokeWidth="9" />
            <path d="M235 140h10" stroke="#5b351f" strokeWidth="10" strokeLinecap="round" />
            <path className={styles.goggleGlint} d="M173 127c8-8 21-13 34-12" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
            <path className={styles.goggleGlint} d="M265 127c8-8 21-13 34-12" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />

            <g className={styles.eyeSmile}>
              <path d="M181 204c13-17 33-17 46 0" fill="none" stroke="#2c1a10" strokeWidth="8" strokeLinecap="round" />
              <path d="M253 204c13-17 33-17 46 0" fill="none" stroke="#2c1a10" strokeWidth="8" strokeLinecap="round" />
            </g>

            <g className={styles.cheeks}>
              <ellipse cx="163" cy="232" rx="21" ry="11" fill="#f28ca2" opacity="0.46" />
              <ellipse cx="317" cy="232" rx="21" ry="11" fill="#f28ca2" opacity="0.46" />
            </g>

            <path d="M240 220l-9-7h18Z" fill="#ee819c" stroke="#5b351f" strokeWidth="3" strokeLinejoin="round" />
            <path
              d="M240 223c-24 0-34 20-24 35 8 12 40 12 48 0 10-15 0-35-24-35Z"
              fill="#ee6f94"
              stroke="#5b351f"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <ellipse cx="240" cy="254" rx="15" ry="8" fill="#ff9fb3" opacity="0.9" />

            <path d="M145 218l-27-6M147 229l-25 7M335 218l27-6M333 229l25 7" stroke="#5b351f" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          </g>
        </g>
      </svg>
    </div>
  )
}
