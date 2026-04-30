import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-[#5C6F9E]/20 bg-[#FFFFFF] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm font-medium text-[#5C6F9E] md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="font-bold text-[#003F7D]">{t('brand.name')}</p>
        <p>{t('footer.description')}</p>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  )
}

export default Footer
