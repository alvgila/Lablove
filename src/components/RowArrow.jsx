// The arrow of a row that leads to another page; it moves forward when the row (a "group") is hovered.
function RowArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mr-3 h-6 w-6 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-2.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  )
}

export default RowArrow
