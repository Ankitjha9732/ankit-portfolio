import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta({
    title: '404 — Page Not Found — Ankit Jha',
    description: 'The requested page could not be found.',
    path: '/404',
  })
  return (
    <section className="container-port flex min-h-[60vh] flex-col items-start justify-center py-28 md:py-32">
      <p className="kicker">404</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-text md:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[44px] items-center rounded-full bg-[#111111] px-6 font-mono text-xs uppercase tracking-wider text-white transition-transform duration-fast hover:-translate-y-0.5"
      >
        Back home
      </Link>
    </section>
  )
}
