import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import heroCatImage from '../assets/stock/hero-cat.jpeg'
import heroDogImage from '../assets/stock/hero-dog.jpeg'
import heroHorseImage from '../assets/stock/hero-horse.jpeg'

const heroSlides = [
  { image: heroDogImage, altKey: 'hero.imageAlt', position: 'object-[42%_50%]' },
  { image: heroCatImage, altKey: 'hero.catImageAlt', position: 'object-center' },
  { image: heroHorseImage, altKey: 'hero.horseImageAlt', position: 'object-center' },
]

function Hero() {
  const { t } = useTranslation()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#F4F7FB]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,#5C6F9E33,transparent_34%),radial-gradient(circle_at_86%_16%,#003F7D1F,transparent_32%),linear-gradient(135deg,#FFFFFF_0%,#F4F7FB_52%,#FFFFFF_100%)]" />
      <div className="absolute left-0 top-0 h-px w-full bg-[#5C6F9E]/20" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 md:py-36 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <p className="mb-7 inline-flex rounded-full border border-[#5C6F9E]/30 bg-[#FFFFFF]/90 px-5 py-2.5 text-sm font-bold uppercase tracking-[0.18em] text-[#003F7D] shadow-sm">
            {t('hero.eyebrow')}
          </p>
          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-[#002F63] md:text-6xl lg:text-7xl xl:text-8xl">
            {t('hero.title')}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
            {t('hero.description')}
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a
              href="/productos"
              className="inline-flex justify-center rounded-full bg-[#003F7D] px-8 py-4 text-sm font-bold text-[#FFFFFF] shadow-xl shadow-[#003F7D]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63] hover:shadow-2xl hover:shadow-[#003F7D]/30"
            >
              {t('hero.primaryCta')}
            </a>
            <a
              href="#area-profesional"
              className="inline-flex justify-center rounded-full border border-[#5C6F9E]/40 bg-[#FFFFFF]/90 px-8 py-4 text-sm font-bold text-[#003F7D] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#003F7D] hover:bg-[#FFFFFF] hover:shadow-lg"
            >
              {t('hero.secondaryCta')}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-[#003F7D]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-[#FFFFFF] bg-[#F4F7FB] shadow-2xl shadow-[#002F63]/20">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.altKey}
                src={slide.image}
                alt={t(slide.altKey)}
                className={`h-[420px] w-full object-cover transition-opacity duration-700 md:h-[560px] ${slide.position} ${
                  activeSlide === index ? 'opacity-100' : 'absolute inset-0 opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#002F63]/30 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 hidden max-w-[20rem] gap-2 rounded-2xl border border-[#FFFFFF]/30 bg-[#002F63]/92 p-5 text-[#FFFFFF] shadow-[0_18px_50px_#002F6340] backdrop-blur md:grid">
              <p className="text-lg font-bold leading-6">{t('hero.cardTitle')}</p>
              <p className="text-sm leading-6 text-[#E7EEF8]">
                {t('hero.cardDescription')}
              </p>
            </div>
            <div className="absolute bottom-5 right-5 flex items-end justify-end">
              <div className="flex rounded-full border border-[#FFFFFF]/60 bg-[#FFFFFF]/85 p-1.5 shadow-sm backdrop-blur">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.altKey}
                    type="button"
                    aria-label={t('hero.slideButton', { number: index + 1 })}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeSlide === index ? 'w-7 bg-[#003F7D]' : 'w-2.5 bg-[#5C6F9E]/35 hover:bg-[#5C6F9E]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-[#5C6F9E]/20 bg-[#002F63] p-5 text-[#FFFFFF] shadow-[0_18px_50px_#002F6320] md:hidden">
            <p className="text-lg font-bold leading-6">{t('hero.cardTitle')}</p>
            <p className="mt-2 text-sm leading-6 text-[#E7EEF8]">
              {t('hero.cardDescription')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
