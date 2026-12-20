import { Link } from 'react-router-dom'

const PLACEHOLDER_SLUGS = [
  { slug: 'repoready', title: 'RepoReady' },
  { slug: 'kashied', title: 'KashiED' },
  { slug: 'syllabus-tracker', title: 'Syllabus Tracker' },
  { slug: 'restroorder', title: 'RestroOrder' },
]

export default function Work() {
  return (
    <section className="container-port py-20">
      <p className="kicker">Selected Work</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-text">Work</h1>
      <p className="mt-3 text-muted">Case studies will be built out in Phase 4.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {PLACEHOLDER_SLUGS.map((item) => (
          <li key={item.slug}>
            <Link
              to={`/work/${item.slug}`}
              className="flex min-h-[44px] items-center justify-between rounded-md border border-border bg-surface p-5 transition-colors duration-fast hover:border-accent"
            >
              <span className="font-display text-lg font-medium text-text">{item.title}</span>
              <span className="font-mono text-xs text-muted">/work/{item.slug}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
