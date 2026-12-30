// By the "icon" of each category in the locale files.
const icons = {
  // Drop
  lubricants: (
    <>
      <path d="M24 5C18 14 11 21 11 30a13 13 0 0 0 26 0C37 21 30 14 24 5Z" />
      <path d="M18 30a6 6 0 0 0 6 6" />
    </>
  ),
  // Crossed-out germ
  antibiotics: (
    <>
      <mask id="germ-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
        <path d="M0 0h48v48H0Z" fill="#fff" stroke="none" />
        <path d="M8 8l32 32" stroke="#000" strokeWidth="8" />
      </mask>
      <g mask="url(#germ-gap)">
        <circle cx="24" cy="24" r="11" />
        <path d="M24 13V6M24 42v-7M13 24H6M42 24h-7M31.8 16.2l4.9-4.9M11.3 36.7l4.9-4.9" />
        <path d="M28 20h.01M20 28h.01" strokeWidth="3.5" />
      </g>
      <path d="M8 8l32 32" />
    </>
  ),
  // Flame going down
  antiInflammatory: (
    <>
      <path d="M19 4c2 9 12 13 12 25a13 13 0 0 1-26 0c0-6 3-10 6-14 .5 3 1.5 5 3.5 6C13 15 15 9 19 4Z" />
      <path d="M18 27c3 3 5 5 5 9a5 5 0 0 1-10 0c0-4 3-5 5-9Z" />
      <path d="M40 14v20M34.5 28.5 40 34l5.5-5.5" />
    </>
  ),
  // Wash bottle with bubbles
  hygiene: (
    <>
      <path d="M14 5h6v8h-6ZM10 13h14v5H10ZM10 18c-3 2-4 4-4 7v15a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V25c0-3-1-5-4-7" />
      <path d="M6 31c4-3 7-3 11 0s7 3 11 0" />
      <circle cx="38" cy="27" r="4.5" />
      <circle cx="34" cy="13" r="3" />
      <circle cx="42" cy="8" r="2" />
    </>
  ),
  // Schirmer test: graduated strip on the lower lid
  diagnostics: (
    <>
      <path d="M20 25.7C13.5 24.6 8.5 21.6 4 16 10 8.5 16.5 5 24 5s14 3.5 20 11c-3.5 4.4-7.2 7.4-11.5 9.2" />
      <circle cx="24" cy="15" r="5" />
      <path d="M21 25h10v20H21ZM21 31h4M21 35.5h4M21 40h4" />
    </>
  ),
  // Medical cross
  complementary: <path d="M18 6h12v12h12v12H30v12H18V30H6V18h12Z" />,
}

function ProductLineIcon({ name, className }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

export default ProductLineIcon
