import { useTranslation } from 'react-i18next'

function About() {
  const { t } = useTranslation()
  const paragraphs = t('about.paragraphs', { returnObjects: true })

  return (
    <section id="nosotros" className="border-t border-[#5C6F9E]/20 bg-[#FFFFFF] py-28 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5C6F9E]">{t('about.eyebrow')}</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#002F63] md:text-5xl lg:text-6xl">
            {t('about.title')}
          </h2>
        </div>
        <div className="space-y-8">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-8 text-[#5C6F9E] md:text-xl md:leading-9">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
