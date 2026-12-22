import { Link } from 'react-router-dom'
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi'

export default function Overview({ project }) {
  const hasLive = Boolean(project.links?.live)
  const isComingSoon = Boolean(project.links?.liveComingSoon)
  const hasGithub = Boolean(project.links?.github)

  return (
    <header className="border-b border-border pb-12">
      <Link
        to="/work"
        className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-accent active:text-accent"
      >
        <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to work
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="kicker">{project.badge}</span>
        <span className="rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-xs text-muted">
          {project.status}
        </span>
        <span className="font-mono text-xs text-muted">{project.year}</span>
      </div>

      <h1
        className="mt-4 font-display font-bold leading-tight text-text"
        style={{ fontSize: 'var(--text-h1)' }}
      >
        {project.title}
      </h1>

      <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>
      <p className="mt-6 max-w-3xl leading-relaxed text-text">{project.summary}</p>

      {(hasLive || isComingSoon || hasGithub) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {hasLive && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90 active:opacity-90"
            >
              Open project
              <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {!hasLive && isComingSoon && (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-[44px] cursor-not-allowed items-center rounded-full border border-border bg-surface-2 px-5 font-mono text-xs uppercase tracking-wider text-muted opacity-75"
            >
              Live demo: coming soon
            </button>
          )}
          {hasGithub && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-surface px-5 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent active:border-accent active:text-accent"
            >
              <FiGithub className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      )}

      <dl className="mt-10 grid gap-6 rounded-md border border-border bg-surface p-5 sm:grid-cols-3 sm:p-6">
        <div>
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Role</dt>
          <dd className="mt-1.5 text-sm font-medium text-text">{project.role}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Object</dt>
          <dd className="mt-1.5 text-sm font-medium text-text">{project.object?.label}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs uppercase tracking-wider text-muted">Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <span
                key={item}
                className="max-w-full break-words rounded-sm bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text"
              >
                {item}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </header>
  )
}
