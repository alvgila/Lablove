import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import logo from '../assets/love-logo.webp'
import LanguageSwitcher from './LanguageSwitcher'

const navItems = [
  { labelKey: 'nav.home', href: '/', pages: ['home'] },
  { labelKey: 'nav.products', href: '/productos', pages: ['catalog', 'product'] },
  { labelKey: 'nav.distributors', href: '/distribuidores', pages: ['distributors'] },
  { labelKey: 'nav.export', href: '/comercio-exterior', pages: ['export'] },
  { labelKey: 'nav.contact', href: '/#contacto', pages: [] },
]

function Navbar({ currentPage }) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-[#5C6F9E]/20 bg-white">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label={t('nav.main')}>
        <div className="flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <a href="/" className="flex items-center gap-3" aria-label={t('brand.aria')}>
            <img src={logo} alt="" width="56" height="54" className="h-12 w-auto lg:h-14" />
            <span className="leading-tight max-[359px]:hidden">
              <span className="block font-bold text-[#002F63] lg:text-lg">{t('brand.name')}</span>
              <span className="hidden text-sm text-[#5C6F9E] sm:block">{t('brand.tagline')}</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isCurrent = item.pages.includes(currentPage)

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`border-b-2 py-1 font-semibold transition-colors hover:text-[#003F7D] ${
                    isCurrent ? 'border-[#003F7D] text-[#003F7D]' : 'border-transparent text-[#5C6F9E]'
                  }`}
                >
                  {t(item.labelKey)}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-[#002F63] transition-colors hover:bg-[#F4F7FB] lg:hidden"
              aria-label={t(isOpen ? 'nav.menuClose' : 'nav.menuOpen')}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d={isOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!isOpen} className="border-t border-[#5C6F9E]/20 pb-4 lg:hidden">
          {navItems.map((item) => {
            const isCurrent = item.pages.includes(currentPage)

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
                className={`block border-b border-[#5C6F9E]/15 py-3.5 text-lg font-semibold last:border-b-0 ${
                  isCurrent ? 'text-[#003F7D]' : 'text-[#5C6F9E]'
                }`}
              >
                {t(item.labelKey)}
              </a>
            )
          })}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
