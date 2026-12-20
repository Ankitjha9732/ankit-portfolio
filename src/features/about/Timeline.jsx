import { journey } from '../../data/journey'
import { education } from '../../data/education'

export default function Timeline() {
  return (
    <section aria-labelledby="journey-heading" className="py-14">
      <p className="kicker">Journey</p>
      <h2
        id="journey-heading"
        className="mt-2 font-display font-bold text-text"
        style={{ fontSize: 'var(--text-h2)' }}
      >
        Experience &amp; education
      </h2>

      <ol className="mt-8 space-y-6 border-l border-border pl-6">
        {journey.map((entry) => (
          <li key={`${entry.when}-${entry.where}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
            />
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {entry.when}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-text">{entry.what}</h3>
            <p className="mt-1 text-sm text-muted">{entry.where}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {education.map((edu) => (
          <div key={edu.id} className="rounded-md border border-border bg-surface p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-accent">{edu.period}</span>
              <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
                {edu.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-text">{edu.degree}</h3>
            <p className="mt-1 text-sm text-muted">{edu.institution}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
