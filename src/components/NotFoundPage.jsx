import { useTranslation } from 'react-i18next'
import PageHeader from './PageHeader'

function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="bg-white pb-16 md:pb-24">
      <PageHeader title={t('notFound.title')} description={t('notFound.description')}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="inline-flex min-h-12 items-center rounded-full bg-white px-7 font-bold text-[#002F63] transition-colors hover:bg-[#D5DFF2]">
            {t('notFound.home')}
          </a>
          <a href="/productos" className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-7 font-bold transition-colors hover:border-white hover:bg-white/10">
            {t('hero.primaryCta')}
          </a>
        </div>
      </PageHeader>
    </main>
  )
}

export default NotFoundPage
