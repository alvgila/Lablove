import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { address, contactEmail, exportEmail, phone } from '../data/site'

const inputClass = 'h-12 w-full rounded-xl border border-[#5C6F9E]/50 bg-white px-4 text-lg font-normal'

// With isExport, it asks for company and country and writes to the foreign trade team.
function Contact({ isExport = false }) {
  const { t } = useTranslation()
  const texts = isExport ? 'export.form' : 'contact'
  const email = isExport ? exportEmail : contactEmail
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const roles = t('contact.roles', { returnObjects: true })

  const slug = new URLSearchParams(window.location.search).get('producto')
  const product = t('products.items', { returnObjects: true }).find((item) => item.slug === slug)

  const handleSubmit = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (data.website) {
      return
    }

    const name = `${data.nombre || ''} ${data.apellido || ''}`.trim()
    const selectedRole = roles.find((role) => role.value === data.rol)?.label || data.rol || ''
    const subject = `${t(`${texts}.subject`)}${product ? ` - ${product.name}` : ''} - ${name || t('contact.subjectFallback')}`
    const details = isExport
      ? [`${t('export.form.company')}: ${data.empresa}`, `${t('export.form.country')}: ${data.pais}`]
      : [
          `${t('contact.mailLabels.role')}: ${selectedRole}`,
          `${t('contact.mailLabels.organization')}: ${data.clinica || ''}`,
        ]
    const body = [
      `${t('contact.mailLabels.name')}: ${name}`,
      `${t('contact.mailLabels.email')}: ${data.email || ''}`,
      ...details,
      '',
      `${t('contact.mailLabels.message')}:`,
      data.mensaje || '',
    ].join('\n')

    setDraft(body)
    setCopyStatus('')
    window.location.assign(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('copyError')
    }
  }

  return (
    <section id="contacto" className="bg-[#EAEFF8] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">{t(`${texts}.title`)}</h2>
          <p className="mt-6 text-lg leading-8 text-[#4A5C8A]">{t(`${texts}.description`)}</p>
          {isExport && (
            <ol className="mt-8 grid gap-6">
              {t('export.steps', { returnObjects: true }).map((step, index) => (
                <li key={step.title} className="flex gap-5">
                  <span className="w-7 shrink-0 text-4xl font-bold leading-none" aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">{step.title}</h3>
                    <p className="mt-1 leading-7 text-[#4A5C8A]">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-8 text-[#4A5C8A]">{t('contact.directTitle')}</p>
          <a href={`mailto:${email}`} className="mt-1 inline-block text-lg font-bold break-all underline-offset-4 hover:underline">
            {email}
          </a>
          {!isExport && (
            <>
              <p className="mt-5 text-[#4A5C8A]">{t('contact.phoneTitle')}</p>
              <a href={phone.href} className="mt-1 inline-block text-lg font-bold underline-offset-4 hover:underline">
                {phone.label}
              </a>
              <p className="mt-5 text-[#4A5C8A]">{t('contact.addressTitle')}</p>
              <p className="mt-1 text-lg font-bold">{address}</p>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl bg-white p-6 md:p-9">
          <label className="hidden">
            {t('contact.fields.website')}
            <input type="text" name="website" tabIndex="-1" autoComplete="off" />
          </label>
          {!isExport && (
            <label className="grid gap-1.5 font-semibold">
              {t('contact.fields.role')}
              <select
                className={inputClass}
                name="rol"
                defaultValue=""
                required
              >
                <option value="" disabled>{t('contact.fields.rolePlaceholder')}</option>
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>{role.label}</option>
                ))}
              </select>
            </label>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-1.5 font-semibold">
              {t('contact.fields.firstName')}
              <input className={inputClass} type="text" name="nombre" required />
            </label>
            <label className="grid gap-1.5 font-semibold">
              {t('contact.fields.lastName')}
              <input className={inputClass} type="text" name="apellido" />
            </label>
          </div>
          <label className="grid gap-1.5 font-semibold">
            {t('contact.fields.email')}
            <input className={inputClass} type="email" name="email" required />
          </label>
          {isExport ? (
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-1.5 font-semibold">
                {t('export.form.company')}
                <input className={inputClass} type="text" name="empresa" autoComplete="organization" required />
              </label>
              <label className="grid gap-1.5 font-semibold">
                {t('export.form.country')}
                <input className={inputClass} type="text" name="pais" autoComplete="country-name" required />
              </label>
            </div>
          ) : (
            <label className="grid gap-1.5 font-semibold">
              {t('contact.fields.clinic')}
              <input className={inputClass} type="text" name="clinica" />
            </label>
          )}
          <label className="grid gap-1.5 font-semibold">
            {t(isExport ? 'export.form.message' : 'contact.fields.message')}
            <textarea className="min-h-32 w-full rounded-xl border border-[#5C6F9E]/50 bg-white px-4 py-3 text-lg font-normal" name="mensaje" required
              key={product?.name}
              defaultValue={product ? `${t('contact.productMessage', { product: product.name })}\n` : ''}
            />
          </label>
          <label className="flex items-start gap-3 leading-6 text-[#5C6F9E]">
            <input
              type="checkbox"
              name="privacidad"
              required
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#003F7D]"
            />
            <span>{t('contact.privacy')}</span>
          </label>
          <button
            type="submit"
            className="min-h-12 rounded-full bg-[#003F7D] px-7 font-bold text-white transition-colors hover:bg-[#002F63]"
          >
            {t(`${texts}.submit`)}
          </button>
          <div role="status">
            {draft && (
              <div className="rounded-xl bg-[#F4F7FB] p-5">
                <p className="text-lg font-bold">{t('contact.sentTitle')}</p>
                <p className="mt-2 leading-7 text-[#5C6F9E]">{t('contact.sentDescription', { email })}</p>
                <pre className="mt-4 max-h-48 overflow-auto rounded-lg border border-[#5C6F9E]/25 bg-white p-4 font-sans text-sm leading-6 whitespace-pre-wrap">{draft}</pre>
                <button
                  type="button"
                  onClick={copyDraft}
                  className="mt-4 min-h-11 rounded-full border border-[#003F7D] bg-white px-5 font-bold text-[#003F7D] transition-colors hover:bg-[#003F7D] hover:text-white"
                >
                  {t('contact.copy')}
                </button>
                {copyStatus && <p className="mt-3 font-semibold">{t(`contact.${copyStatus}`)}</p>}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
