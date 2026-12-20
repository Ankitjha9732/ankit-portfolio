import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-port flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="kicker">404</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-text md:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent"
      >
        Back home
      </Link>
    </section>
  )
}
