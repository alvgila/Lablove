// Navy opening shared by the inner pages, with the same curve as the home page.
function PageHeader({ title, description, picture, children }) {
  return (
    <section className="rounded-b-[50%_2rem] bg-[#002F63] text-white md:rounded-b-[50%_4rem]">
      <div className={`mx-auto max-w-7xl px-6 pt-12 md:pt-16 lg:px-8 ${picture ? 'grid gap-10 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-12' : ''}`}>
        <div className={picture ? 'lg:pb-24' : 'pb-16 md:pb-24'}>
          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl lg:leading-[1.05]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#D5DFF2]">{description}</p>
          {children}
        </div>
        {picture}
      </div>
    </section>
  )
}

export default PageHeader
