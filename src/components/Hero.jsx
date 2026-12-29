import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import heroCatImage from '../assets/stock/hero-cat.webp'
import heroCowImage from '../assets/stock/hero-cow.webp'
import heroDogImage from '../assets/stock/hero-dog.webp'
import heroHorseImage from '../assets/stock/hero-horse.webp'
import BrandFacts from './BrandFacts'
import ProductArc from './ProductArc'

const slides = [
  { id: 'horse', image: heroHorseImage, position: '50% 38%' },
  { id: 'dog', image: heroDogImage, position: '50% 8%' },
  { id: 'cow', image: heroCowImage, position: '50% 50%' },
  { id: 'cat', image: heroCatImage, position: '50% 45%' },
]
const slideDuration = 6000

function EyeWindow() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const interval = window.setInterval(() => setActive((current) => (current + 1) % slides.length), slideDuration)
    return () => window.clearInterval(interval)
  }, [isPaused])

  return (
    <div className="mx-auto w-full max-w-xl lg:max-w-none">
      <div className="relative">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="eye-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 .52C.17 .2 .36 0 .55 0 .73 0 .88 .22 1 .5 .85 .78 .69 1 .5 1 .3 1 .13 .8 0 .52Z" />
          </clipPath>
        </svg>
        <svg
          viewBox="0 0 600 380"
          className="pointer-events-none absolute -top-[13%] left-0 w-full"
          fill="#5C6F9E"
          aria-hidden="true"
        >
          <path d="M0 196C92 62 206 0 326 0c110 0 208 82 274 190C528 92 432 34 328 34 206 34 98 92 0 196Z" />
        </svg>
        <div
          role="img"
          aria-label={t('hero.eyeAlt')}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="eye-shape relative aspect-[600/380] bg-[#5C6F9E]"
        >
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt=""
              style={{ objectPosition: slide.position }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
                active === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const { t } = useTranslation()

  return (
    <section id="inicio" className="bg-white">
      <div className="overflow-hidden bg-[#002F63] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-10 pt-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-8 lg:pb-10 lg:pt-16">
          <div>
            <h1 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight md:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#D5DFF2]">{t('hero.description')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/productos"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-[#002F63] transition-colors hover:bg-[#D5DFF2]"
              >
                {t('hero.primaryCta')}
              </a>
              <a
                href="#contacto"
                className="rounded-full border border-white/50 px-7 py-3.5 font-bold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {t('professionalArea.cta')}
              </a>
            </div>
          </div>
          <EyeWindow />
        </div>
      </div>

      <ProductArc />

      <BrandFacts />
    </section>
  )
}

export default Hero
