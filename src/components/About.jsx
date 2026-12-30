import { Trans, useTranslation } from 'react-i18next'

const highlight = { strong: <strong className="font-bold text-[#002F63]" /> }

function About() {
  const { t } = useTranslation()

  return (
    <section id="nosotros" className="border-t border-[#5C6F9E]/25 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-4xl lg:leading-[1.1] xl:text-5xl xl:leading-[1.1]">
          {t('about.title')}
        </h2>
        <div className="space-y-7 text-pretty text-xl leading-8 text-[#5C6F9E] md:text-2xl md:leading-10">
          <p>{t('about.description')}</p>
          <p>
            <Trans t={t} i18nKey="about.story" components={highlight} />
          </p>
          <p>
            <Trans t={t} i18nKey="about.quality" components={highlight} />
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
