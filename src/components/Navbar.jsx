import { useTranslation } from 'react-i18next'
import logo from '../assets/love-logo.png'
import LanguageSwitcher from './LanguageSwitcher'

const navItems = [
  { labelKey: 'nav.home', href: '/#inicio' },
  { labelKey: 'nav.products', href: '/productos' },
  { labelKey: 'nav.distributors', href: '/distribuidores' },
  { labelKey: 'nav.export', href: '/comercio-exterior' },
  { labelKey: 'nav.contact', href: '/#contacto' },
]

function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-[#5C6F9E]/20 bg-[#FFFFFF]/95 shadow-[0_10px_30px_#002F6312] backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between">
          <a href="/#inicio" className="flex items-center gap-3" aria-label={t('brand.aria')}>
            <img
              src={logo}
              alt=""
              className="h-14 w-14 object-contain"
            />
            <span className="leading-tight">
              <span className="block text-base font-bold tracking-wide text-[#002F63]">
                {t('brand.name')}
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6F9E]">
                {t('brand.tagline')}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-5 xl:gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#5C6F9E] transition duration-300 hover:text-[#003F7D]"
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />
          </div>
        </div>

        <div className="flex items-center gap-5 overflow-x-auto border-t border-[#5C6F9E]/15 py-3 lg:hidden">
          <div className="flex gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 text-sm font-semibold text-[#5C6F9E] transition duration-300 hover:text-[#003F7D]"
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>
          <div className="ml-auto md:hidden">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
