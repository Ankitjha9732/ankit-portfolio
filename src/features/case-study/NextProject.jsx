import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { getProjectBySlug } from '../../data/projects'

export default function NextProject({ prevSlug, nextSlug }) {
  const prevProject = prevSlug ? getProjectBySlug(prevSlug) : null
  const nextProject = nextSlug ? getProjectBySlug(nextSlug) : null

  if (!prevProject && !nextProject) return null

  return (
    <nav aria-label="Project navigation" className="grid gap-4 pt-12 sm:grid-cols-2">
      {prevProject ? (
        <Link
          to={`/work/${prevProject.slug}`}
          className="group flex min-h-[88px] flex-col justify-between rounded-md border border-border bg-surface p-5 transition-colors duration-fast hover:border-accent active:border-accent"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
            <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous project
          </span>
          <span className="mt-2 break-words font-display text-xl font-bold text-text group-hover:text-accent group-active:text-accent">
            {prevProject.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextProject && (
        <Link
          to={`/work/${nextProject.slug}`}
          className="group flex min-h-[88px] flex-col items-end justify-between rounded-md border border-border bg-surface p-5 text-right transition-colors duration-fast hover:border-accent active:border-accent"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
            Next project
            <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-2 break-words font-display text-xl font-bold text-text group-hover:text-accent group-active:text-accent">
            {nextProject.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
