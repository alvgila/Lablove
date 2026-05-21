const iconStyles = {
  lubricants: { bg: '#EAF3FF', stroke: '#1E7BD8' },
  antibiotics: { bg: '#EAF8EF', stroke: '#35A864' },
  antiInflammatory: { bg: '#F0EEFF', stroke: '#6256CC' },
  hygiene: { bg: '#E9FBFA', stroke: '#24B8B2' },
  diagnostics: { bg: '#EAF3FF', stroke: '#245FB8' },
  complementary: { bg: '#F0EEFF', stroke: '#6256CC' },
}

function IconShape({ type }) {
  switch (type) {
    case 'antibiotics':
      return (
        <>
          <path d="M32 16.5 44 21.2v9.6c0 7.2-4.9 13.7-12 16.7-7.1-3-12-9.5-12-16.7v-9.6l12-4.7Z" />
          <path d="m26.8 31.7 3.7 3.8 7.6-8" />
        </>
      )
    case 'antiInflammatory':
      return (
        <>
          <path d="M15.5 32s6.2-9.5 16.5-9.5S48.5 32 48.5 32 42.3 41.5 32 41.5 15.5 32 15.5 32Z" />
          <circle cx="32" cy="32" r="5.7" />
          <path d="M32 14.5v4.7" />
          <path d="M32 44.8v4.7" />
          <path d="m20.8 19.8 2.5 3.8" />
          <path d="m43.2 40.4 2.5 3.8" />
          <path d="m43.2 23.6 2.5-3.8" />
          <path d="m20.8 44.2 2.5-3.8" />
        </>
      )
    case 'hygiene':
      return (
        <>
          <path d="M31.5 16.5c-5.4 7.2-9.4 12.4-9.4 18a9.4 9.4 0 0 0 18.8 0c0-5.6-4-10.8-9.4-18Z" />
          <path d="M27.7 37.3a5 5 0 0 0 5.3 3.2" />
          <path d="M48 20.5v8" />
          <path d="M44 24.5h8" />
          <path d="M17 40.5v7" />
          <path d="M13.5 44h7" />
        </>
      )
    case 'diagnostics':
      return (
        <>
          <path d="M28 16.5h8" />
          <path d="M30 16.5v14.2l-8.3 13.8a2 2 0 0 0 1.7 3h17.2a2 2 0 0 0 1.7-3L34 30.7V16.5" />
          <path d="M25.8 38.5h12.4" />
          <path d="M43.5 18.5v8" />
          <path d="M39.5 22.5h8" />
        </>
      )
    case 'complementary':
      return (
        <>
          <circle cx="32" cy="32" r="14.5" />
          <path d="M32 23.5v17" />
          <path d="M23.5 32h17" />
        </>
      )
    case 'lubricants':
    default:
      return (
        <>
          <path d="M32 16.5c-5.6 7.3-9.9 12.9-9.9 18.4a9.9 9.9 0 0 0 19.8 0c0-5.5-4.3-11.1-9.9-18.4Z" />
          <path d="M27.7 37a5.1 5.1 0 0 0 5.5 3.5" />
        </>
      )
  }
}

function CategoryIcon({ type, size = 'md' }) {
  const icon = iconStyles[type] ?? iconStyles.lubricants
  const sizeClass = size === '2xs' ? 'h-8 w-8' : size === 'xs' ? 'h-12 w-12' : size === 'sm' ? 'h-14 w-14' : 'h-16 w-16'

  return (
    <svg className={sizeClass} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill={icon.bg} />
      <g
        fill="none"
        stroke={icon.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      >
        <IconShape type={type} />
      </g>
    </svg>
  )
}

export default CategoryIcon
