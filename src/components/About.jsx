import { useTranslation } from 'react-i18next'

function About() {
  const { t } = useTranslation()
  const paragraphs = t('about.paragraphs', { returnObjects: true })

  return (
    <section id="nosotros" className="border-t border-[#5C6F9E]/25 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
        <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">{t('about.title')}</h2>
        <div className="space-y-6">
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
