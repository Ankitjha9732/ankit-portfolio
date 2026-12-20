import { Link, useParams } from 'react-router-dom'

export default function CaseStudy() {
  const { slug } = useParams()

  return (
    <section className="container-port py-20">
      <p className="kicker">Case Study</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-text">{slug}</h1>
      <p className="mt-3 text-muted">Case study template will be implemented in Phase 4.</p>
      <Link
        to="/work"
        className="mt-8 inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-accent"
      >
        ← Back to work
      </Link>
    </section>
  )
}
