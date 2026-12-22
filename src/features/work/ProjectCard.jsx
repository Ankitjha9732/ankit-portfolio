import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import SpotlightCard from '../../components/shared/SpotlightCard'

export default function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <SpotlightCard className="h-full">
      <Link
        to={`/work/${project.slug}`}
        className="group flex h-full min-h-[44px] flex-col justify-between p-5 sm:p-6"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-accent">{num}</span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {project.status}
            </span>
          </div>

          <h3 className="mt-5 break-words font-display text-2xl font-bold text-text transition-colors duration-fast group-hover:text-accent group-active:text-accent">
            {project.title}
          </h3>
          <p className="mt-1 break-words font-mono text-xs text-muted">{project.badge}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.tagline}</p>
        </div>

        <div className="mt-6 flex items-end justify-between gap-3 border-t border-border pt-4">
          <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="max-w-full break-words rounded-sm bg-surface-2 px-2 py-0.5 font-mono text-[11px] leading-relaxed text-text"
              >
                {tech}
              </span>
            ))}
          </div>
          <FiArrowUpRight
            className="h-4 w-4 shrink-0 text-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-active:-translate-y-0.5 group-active:translate-x-0.5 group-active:text-accent"
            aria-hidden="true"
          />
        </div>
      </Link>
    </SpotlightCard>
  )
}
