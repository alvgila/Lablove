import { useTranslation } from 'react-i18next'
import BrandFacts from './BrandFacts'
import EyeWindow from './EyeWindow'
import ProductArc from './ProductArc'

function Hero() {
  const { t } = useTranslation()

  return (
    <section id="inicio" className="bg-white">
      <div className="overflow-hidden bg-[#002F63] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
          {/* On small screens the eye goes above the text. */}
          <div className="-mx-4 sm:mx-auto sm:w-full sm:max-w-xl lg:order-last lg:max-w-none">
            <EyeWindow />
          </div>
          <div>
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
      </div>

      <ProductArc />

      <BrandFacts />
    </section>
  )
}

export default Hero
