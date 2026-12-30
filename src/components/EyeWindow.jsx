import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import heroCatImage from '../assets/stock/hero-cat.webp'
import heroCowImage from '../assets/stock/hero-cow.webp'
import heroDogImage from '../assets/stock/hero-dog.webp'
import heroHorseImage from '../assets/stock/hero-horse.webp'

// Coordinates of the logo. The iris is larger than there, so the lids cut it and the photo has more room.
const iris = { x: 478, y: 441, radius: 212 }

// focus: point of the photo, in fractions, that goes to the center of the iris.
const slides = [
  { id: 'horse', image: heroHorseImage, width: 500, height: 500, focus: [0.46, 0.45] },
  { id: 'dog', image: heroDogImage, width: 500, height: 500, focus: [0.48, 0.36] },
  { id: 'cow', image: heroCowImage, width: 537, height: 340, focus: [0.5, 0.5] },
  { id: 'cat', image: heroCatImage, width: 500, height: 500, focus: [0.5, 0.48] },
].map(({ width, height, focus, ...slide }) => ({
  ...slide,
  frame: { x: iris.x - focus[0] * width, y: iris.y - focus[1] * height, width, height },
}))
const slideDuration = 6000
const closeDuration = 190
const openDuration = 340

// Both lids go from the left corner to the right one.
const upperLid = [240, 338, 345, 287, 455, 287, 575, 287, 680, 345]
const lowerLid = [235, 545, 340, 595, 455, 595, 575, 595, 672, 545]

// closed: 0 is wide open, 1 is the upper lid resting on the lower one.
function getEyePath(closed) {
  const lid = upperLid.map((value, index) => (value + (lowerLid[index] - value) * closed).toFixed(1))
  return `M141 443C${lid.join(' ')} 772 443 672 545 575 595 455 595 340 595 235 545 141 443Z`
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
    <svg
      viewBox="54 202 855 594"
      role="img"
      aria-label={t('hero.eyeAlt')}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="block w-full"
    >
      <clipPath id="eye-opening">
        <path ref={openingRef} d={getEyePath(0)} />
      </clipPath>
      <clipPath id="eye-iris">
        <circle cx={iris.x} cy={iris.y} r={iris.radius} />
      </clipPath>
      <radialGradient id="eye-tint">
        <stop offset="0.6" stopColor="#fff" />
        <stop offset="1" stopColor="#9DB5DC" />
      </radialGradient>

      {/* White shadow of the eye: the white curves of the logo joined in one piece that goes around it in a continuous curve: only the eye has the step, two of them looked like a lightning bolt. On the left it is as in the logo: cut straight on top and starting from a point below. On the right it thins out until it disappears at the tip. */}
      <path
        fill="#fff"
        d="M57 405V338C150 256 285 209 418 209 474 209 522 221 565 234 690 272 806 351 906 438L780 480 851 477C780 540 730 660 722 802H650V700H200V802H86C121 766 135 736 134 692 131 596 100 500 57 405Z"
      />
      {/* Dark shape of the logo, in the blue of the background. It runs past the bottom so no white line shows between the legs. */}
      <path
        fill="#002F63"
        d="M57 405C150 290 290 232 450 232 487 232 524 235 560 240L552 260C675 293 795 350 906 438 868 458 832 494 800 520 710 590 678 680 667 796V810H173V796C184 768 189 742 188 710 185 605 130 495 57 405Z"
      />

      <g clipPath="url(#eye-opening)">
        <path fill="#fff" d={getEyePath(0)} />
        <g clipPath="url(#eye-iris)">
          {slides.map((slide, index) => (
            <image
              key={slide.id}
              href={slide.image}
              {...slide.frame}
              preserveAspectRatio="none"
              className={active === index ? '' : 'invisible'}
            />
          ))}
          {/* Light photos would blend into the white of the eye without this tint on the edge. */}
          <circle cx={iris.x} cy={iris.y} r={iris.radius} fill="url(#eye-tint)" className="mix-blend-multiply" />
        </g>
      </g>
    </svg>
  )
}

export default EyeWindow
