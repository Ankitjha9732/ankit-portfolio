export default function Flows({ flows }) {
  if (!flows || flows.length === 0) return null

  return (
    <section aria-labelledby="flows-heading" className="border-b border-border py-12">
      <p className="kicker">Flows</p>
      <h2 id="flows-heading" className="mt-2 font-display text-2xl font-bold text-text md:text-3xl">
        Key user flows
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {flows.map((flow, index) => (
          <div key={flow.title} className="rounded-md border border-border bg-surface p-5">
            <span className="font-mono text-xs text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2 font-display text-lg font-bold text-text">{flow.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{flow.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
