import { useTranslation } from 'react-i18next'
import BrandFacts from './BrandFacts'
import EyeWindow from './EyeWindow'
import ProductArc from './ProductArc'

function Hero() {
  const { t } = useTranslation()

  return (
    <section id="inicio" className="bg-white">
      <div className="relative overflow-x-clip bg-[#002F63] pb-[104px] text-white sm:pb-[128px] lg:pb-[164px]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 lg:min-h-[calc(min(41vw,643px)-6rem)] lg:px-8 lg:pb-6 lg:pt-20 xl:pt-24 2xl:pt-[7.5rem]">
          {/* The tip of the eye runs off the right edge and its base sits on the white curve. On small screens it is whole, centered above the text. */}
          <div className="-mx-3 sm:mx-auto sm:w-full sm:max-w-xl lg:absolute lg:bottom-0 lg:right-0 lg:w-[58.9vw] lg:max-w-[924px] lg:translate-x-[13.45%]">
            <EyeWindow />
          </div>
          <div className="lg:w-[44%]">
            <h1 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight md:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-xl lg:mt-8 text-lg leading-8 text-[#D5DFF2]">{t('hero.description')}</p>
            <div className="mt-8 flex flex-wrap lg:mt-10 gap-3">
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
        </div>

        {/* The white is painted over the eye: clipping the blue instead leaves a thin line where both whites meet. */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[104px] w-full overflow-visible sm:h-[128px] lg:h-[164px]"
        >
          <path fill="#fff" d="M0 0A50 99 0 0 0 100 0H101V104H-1V0Z" />
        </svg>
      </div>

      <ProductArc />

      <BrandFacts />
    </section>
  )
}

export default Hero
