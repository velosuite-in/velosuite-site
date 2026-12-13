// Plain light header used at the top of inner pages.
export default function PageHero({ title, children }) {
  return (
    <section className="border-b border-line bg-paper-2">
      <div className="wrap py-12 sm:py-16">
        <h1 className="h-display max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {children ? <p className="lead mt-4">{children}</p> : null}
      </div>
    </section>
  )
}
