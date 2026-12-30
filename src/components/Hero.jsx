import { useTranslation } from 'react-i18next'
import BrandFacts from './BrandFacts'
import EyeWindow from './EyeWindow'
import ProductArc from './ProductArc'

function Hero() {
  const { t } = useTranslation()

  return (
    <section id="inicio" className="bg-white">
      <div className="relative overflow-x-clip bg-[#002F63] pb-[104px] text-white sm:pb-[128px] lg:pb-[164px]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 lg:items-end lg:min-h-[calc(min(41vw,643px)-6rem)] lg:px-8 lg:pb-0 lg:pt-16 xl:pt-20">
          {/* The tip of the eye runs off the right edge and its base sits on the white curve. On small screens it is whole, centered above the text. */}
          <div className="-mx-3 sm:mx-auto sm:w-full sm:max-w-xl lg:absolute lg:bottom-0 lg:right-0 lg:w-[56.3vw] lg:max-w-[883px] lg:translate-x-[13.45%]">
            <EyeWindow />
          </div>
          {/* On large screens the title takes two lines, as wide as the space the eye leaves free. */}
          <div className="lg:w-1/2 lg:text-lg">
            <h1 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight md:text-6xl lg:w-[11em] lg:text-[min(4.2vw,3.5rem)] min-[106rem]:text-[min(3.6vw,4.5rem)]">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#D5DFF2] lg:mt-7 lg:text-balance lg:max-w-[min(42vw,36rem)] lg:text-xl lg:leading-8 xl:text-[1.375rem] xl:leading-9 min-[106rem]:mt-8 min-[106rem]:max-w-[41rem] min-[106rem]:text-2xl min-[106rem]:leading-10">{t('hero.description')}</p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <a
                href="/productos"
                className="btn btn-white"
              >
                {t('hero.primaryCta')}
              </a>
              <a
                href="#contacto"
                className="btn btn-white btn-soft"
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
