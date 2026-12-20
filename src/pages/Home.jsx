import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="container-port py-20">
      <p className="kicker">Phase 1 · Foundation</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-text md:text-6xl">
        Ankit Jha
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        I build responsive, motion-rich web apps and ship them full-stack with the MERN stack.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/work"
          className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface"
        >
          View work
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text"
        >
          Get in touch
        </Link>
      </div>
    </section>
  )
}
