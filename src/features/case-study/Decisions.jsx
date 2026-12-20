export default function Decisions({ decisions }) {
  if (!decisions || decisions.length === 0) return null

  return (
    <section aria-labelledby="decisions-heading" className="border-b border-border py-12">
      <p className="kicker">Design decisions</p>
      <h2
        id="decisions-heading"
        className="mt-2 font-display text-2xl font-bold text-text md:text-3xl"
      >
        Decisions &amp; implementation
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {decisions.map((item) => (
          <div key={item.title} className="rounded-md border border-border bg-surface p-5">
            <h3 className="font-display text-lg font-bold text-text">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
