import { useTranslation } from 'react-i18next'

function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-[#5C6F9E]/20 bg-[#002F63] py-28 text-[#FFFFFF] md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,#5C6F9E33,transparent_30%),linear-gradient(135deg,#003F7D_0%,#002F63_62%,#002F63_100%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">{t('contact.eyebrow')}</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t('contact.title')}
          </h2>
          <p className="mt-7 text-lg leading-8 text-[#FFFFFF] md:text-xl md:leading-9">
            {t('contact.description')}
          </p>
          <div className="mt-10 space-y-3 text-sm font-medium text-[#FFFFFF]">
            <p>{t('contact.email')}</p>
            <p>{t('contact.region')}</p>
          </div>
        </div>

        <form className="grid gap-5 rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF] p-6 text-[#002F63] shadow-2xl shadow-[#002F63]/30 md:p-9">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              {t('contact.fields.firstName')}
              <input className="rounded-xl border border-[#5C6F9E]/25 bg-[#F4F7FB] px-4 py-3 font-normal outline-none transition duration-300 focus:border-[#003F7D] focus:bg-[#FFFFFF] focus:ring-4 focus:ring-[#5C6F9E]/20" type="text" name="nombre" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              {t('contact.fields.lastName')}
              <input className="rounded-xl border border-[#5C6F9E]/25 bg-[#F4F7FB] px-4 py-3 font-normal outline-none transition duration-300 focus:border-[#003F7D] focus:bg-[#FFFFFF] focus:ring-4 focus:ring-[#5C6F9E]/20" type="text" name="apellido" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold">
            {t('contact.fields.email')}
            <input className="rounded-xl border border-[#5C6F9E]/25 bg-[#F4F7FB] px-4 py-3 font-normal outline-none transition duration-300 focus:border-[#003F7D] focus:bg-[#FFFFFF] focus:ring-4 focus:ring-[#5C6F9E]/20" type="email" name="email" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {t('contact.fields.clinic')}
            <input className="rounded-xl border border-[#5C6F9E]/25 bg-[#F4F7FB] px-4 py-3 font-normal outline-none transition duration-300 focus:border-[#003F7D] focus:bg-[#FFFFFF] focus:ring-4 focus:ring-[#5C6F9E]/20" type="text" name="clinica" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            {t('contact.fields.message')}
            <textarea className="min-h-32 rounded-xl border border-[#5C6F9E]/25 bg-[#F4F7FB] px-4 py-3 font-normal outline-none transition duration-300 focus:border-[#003F7D] focus:bg-[#FFFFFF] focus:ring-4 focus:ring-[#5C6F9E]/20" name="mensaje" />
          </label>
          <button
            type="submit"
            className="rounded-full bg-[#003F7D] px-7 py-4 text-sm font-bold text-[#FFFFFF] shadow-lg shadow-[#003F7D]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#002F63] hover:shadow-xl"
          >
            {t('contact.submit')}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
