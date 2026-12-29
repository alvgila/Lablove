import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import heroCatImage from '../assets/stock/hero-cat.webp'
import heroCowImage from '../assets/stock/hero-cow.webp'
import heroDogImage from '../assets/stock/hero-dog.webp'
import heroHorseImage from '../assets/stock/hero-horse.webp'

const slides = [
  { id: 'horse', image: heroHorseImage, position: '50% 38%' },
  { id: 'dog', image: heroDogImage, position: '50% 8%' },
  { id: 'cow', image: heroCowImage, position: '50% 50%' },
  { id: 'cat', image: heroCatImage, position: '50% 45%' },
]
const slideDuration = 6000
const closeDuration = 190
const openDuration = 340

// Both lids go from the left corner to the right one, in fractions of the box.
const upperLid = [0.17, 0.2, 0.36, 0, 0.55, 0, 0.73, 0, 0.88, 0.22]
const lowerLid = [0.13, 0.8, 0.3, 1, 0.5, 1, 0.69, 1, 0.85, 0.78]

// closed: 0 is wide open, 1 is the upper lid resting on the lower one.
function getEyePath(closed) {
  const lid = upperLid.map((value, index) => (value + (lowerLid[index] - value) * closed).toFixed(4))
  return `M0 .52C${lid.join(' ')} 1 .5 .85 .78 .69 1 .5 1 .3 1 .13 .8 0 .52Z`
}

function EyeWindow() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const openingRef = useRef(null)

  // The photo changes behind the closed lid, in the middle of a blink.
  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const opening = openingRef.current
    let frame

    const blink = () => {
      const start = performance.now()
      let changed = false

      const step = (now) => {
        const elapsed = now - start

        if (elapsed >= closeDuration && !changed) {
          changed = true
          setActive((current) => (current + 1) % slides.length)
        }

        const closing = Math.min(elapsed / closeDuration, 1)
        const reopening = Math.max(0, Math.min((elapsed - closeDuration) / openDuration, 1))
        opening.setAttribute('d', getEyePath(closing ** 2 * (1 - reopening) ** 3))

        if (reopening < 1) frame = requestAnimationFrame(step)
      }

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(step)
    }

    const interval = window.setInterval(blink, slideDuration)

    return () => {
      window.clearInterval(interval)
      cancelAnimationFrame(frame)
      opening.setAttribute('d', getEyePath(0))
    }
  }, [isPaused])

  return (
    <div className="mx-auto w-full max-w-xl pt-[10.67%] lg:max-w-none">
      <div className="relative">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="eye-clip" clipPathUnits="objectBoundingBox">
            <path d={getEyePath(0)} />
          </clipPath>
          <clipPath id="eye-opening" clipPathUnits="objectBoundingBox">
            <path ref={openingRef} d={getEyePath(0)} />
          </clipPath>
        </svg>
        {/* Fold of the lid: it starts and ends at the corners of the eye, as in the logo. */}
        <svg
          viewBox="0 -64 600 264"
          className="pointer-events-none absolute -top-[16.84%] left-0 w-full"
          fill="#5C6F9E"
          aria-hidden="true"
        >
          <path d="M0 194C88 40 210-62 334-62 452-62 544 44 600 186 526 70 438-20 330-20 214-20 98 68 0 194Z" />
        </svg>
        <div
          role="img"
          aria-label={t('hero.eyeAlt')}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="eye-shape relative aspect-[600/380] bg-[#24477F]"
        >
          <div className="absolute inset-0 [clip-path:url(#eye-opening)]">
            {slides.map((slide, index) => (
              <img
                key={slide.id}
                src={slide.image}
                alt=""
                style={{ objectPosition: slide.position }}
                className={`absolute inset-0 h-full w-full object-cover ${active === index ? '' : 'invisible'}`}
              />
            ))}
            {/* Soft shade the lid casts on the eye. */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#002F63]/45 to-transparent to-30%" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default EyeWindow
