import { useTranslation } from 'react-i18next'
import logo from '../assets/love-logo.webp'
import { contactEmail, exportEmail } from '../data/site'

const siteLinks = [
  { labelKey: 'nav.about', href: '/#nosotros' },
  { labelKey: 'nav.products', href: '/productos' },
  { labelKey: 'nav.distributors', href: '/distribuidores' },
  { labelKey: 'nav.export', href: '/comercio-exterior' },
  { labelKey: 'nav.contact', href: '/#contacto' },
]

const linkClass = 'inline-block py-1.5 text-[#D5DFF2] transition-colors hover:text-white hover:underline'

function Footer() {
  const { t } = useTranslation()
  const categories = t('products.categories', { returnObjects: true })

  return (
    <footer className="border-t border-white/15 bg-[#002F63] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.3fr] lg:px-8">
        <div>
          <img src={logo} alt={t('brand.name')} width="84" height="81" loading="lazy" className="h-20 w-auto" />
          <p className="mt-5 max-w-xs leading-7 text-[#D5DFF2]">{t('footer.description')}</p>
        </div>

        <div>
          <h2 className="text-lg font-bold">{t('footer.explore')}</h2>
          <ul className="mt-3">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>{t(link.labelKey)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold">{t('footer.lines')}</h2>
          <ul className="mt-3">
            {categories.map((category) => (
              <li key={category.id}>
                <a href={category.href} className={linkClass}>{category.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold">{t('footer.contact')}</h2>
          <p className="mt-4 text-[#D5DFF2]">{t('footer.general')}</p>
          <a href={`mailto:${contactEmail}`} className="font-semibold break-words hover:underline">{contactEmail}</a>
          <p className="mt-4 text-[#D5DFF2]">{t('footer.export')}</p>
          <a href={`mailto:${exportEmail}`} className="font-semibold break-words hover:underline">{exportEmail}</a>
        </div>
      </div>
      <p className="mx-auto max-w-7xl border-t border-white/15 px-6 py-6 text-sm text-[#D5DFF2] lg:px-8">
        {t('footer.copyright')}
      </p>
    </footer>
  )
}

export default Footer
