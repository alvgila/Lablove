import { useTranslation } from 'react-i18next'
import PageHeader from './PageHeader'

function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="bg-white pb-16 md:pb-24">
      <PageHeader title={t('notFound.title')} description={t('notFound.description')}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="btn btn-white">
            {t('notFound.home')}
          </a>
          <a href="/productos" className="btn btn-white btn-soft">
            {t('hero.primaryCta')}
          </a>
        </div>
      </PageHeader>
    </main>
  )
}

export default NotFoundPage
