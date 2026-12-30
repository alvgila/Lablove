// Navy opening shared by the inner pages, with the same curve as the home page.
function PageHeader({ title, description, picture, showEye, children }) {
  return (
    <section className="relative overflow-hidden rounded-b-[50%_2rem] bg-[#002F63] text-white md:rounded-b-[50%_4rem]">
      {/* Eye of the logo in a blue barely lighter than the background, resting on the curve like in the home page. */}
      {showEye && (
        <svg viewBox="54 230 855 566" className="absolute bottom-0 right-0 hidden h-[92%] translate-x-[12%] lg:block" aria-hidden="true">
          <path
            fill="#09386C"
            d="M57 405C150 290 290 232 450 232 487 232 524 235 560 240L552 260C675 293 795 350 906 438 868 458 832 494 800 520 710 590 678 680 667 796H173C184 768 189 742 188 710 185 605 130 495 57 405Z"
          />
          <path fill="#002F63" d="M141 443C240 338 345 287 455 287 575 287 680 345 772 443 672 545 575 595 455 595 340 595 235 545 141 443Z" />
          <circle cx="478" cy="441" r="154" fill="#09386C" />
        </svg>
      )}
      {/* With a picture, the text starts under the logo of the menu and both halves share the rest of the window. */}
      <div
        className={`relative mx-auto px-6 pt-12 md:pt-16 ${
          picture
            ? 'grid max-w-7xl gap-10 lg:max-w-none lg:grid-cols-2 lg:pt-20 lg:items-center lg:gap-12 lg:pl-[max(2rem,calc(50%-38rem))] lg:pr-[max(2rem,calc(20%-15.2rem))] 2xl:gap-16'
            : 'max-w-7xl lg:px-8'
        }`}
      >
        <div className={picture ? 'lg:pb-24' : 'pb-16 md:pb-24'}>
          <h1
            className={`max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:leading-[1.05] ${
              picture ? 'lg:text-[min(3.7vw,3.5rem)] min-[106rem]:text-[clamp(3.5rem,3.4vw,4.5rem)]' : 'lg:text-6xl'
            }`}
          >
            {title}
          </h1>
          <p className={`mt-5 max-w-2xl text-lg leading-8 text-[#D5DFF2] lg:text-balance lg:text-xl lg:leading-8 ${picture ? 'lg:mt-7 min-[118rem]:text-[1.375rem] min-[118rem]:leading-9' : 'xl:text-[1.375rem] xl:leading-9'}`}>
            {description}
          </p>
          {children}
        </div>
        {picture}
      </div>
    </section>
  )
}

export default PageHeader
