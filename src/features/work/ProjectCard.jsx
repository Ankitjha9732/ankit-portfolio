import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import SpotlightCard from '../../components/shared/SpotlightCard'

export default function ProjectCard({ project, index, onHoverStart, onHoverEnd }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <SpotlightCard
      data-work-card
      className="h-full transition-transform duration-fast hover:-translate-y-1"
    >
      <Link
        to={`/work/${project.slug}`}
        onMouseEnter={() => onHoverStart?.(project)}
        onMouseLeave={onHoverEnd}
        onFocus={() => onHoverStart?.(project)}
        onBlur={onHoverEnd}
        className="group flex h-full flex-col"
      >
        <div
          role="img"
          aria-label={`${
            project.object?.image ? 'Project preview' : 'Abstract project preview'
          } for ${project.title}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E5E5]"
        >
          {project.object?.image ? (
            <img
              src={project.object.image}
              alt=""
              width="1536"
              height="1024"
              loading="lazy"
              className="h-full w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.025]"
            />
          ) : (
            <div className="absolute inset-4 grid grid-cols-[36px_1fr] overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm sm:inset-6 sm:grid-cols-[48px_1fr]">
              <div className="border-r border-black/5 bg-[#F5F5F5] p-2 sm:p-3">
                <span className="block h-2 w-2 rounded-full bg-[#111111]/70" />
                <span className="mt-5 block h-1 w-full rounded-full bg-[#111111]/15" />
                <span className="mt-2 block h-1 w-3/4 rounded-full bg-[#111111]/10" />
                <span className="mt-2 block h-1 w-full rounded-full bg-[#111111]/10" />
                <span className="mt-2 block h-1 w-2/3 rounded-full bg-[#111111]/10" />
              </div>
              <div className="min-w-0 p-3 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-black/5 pb-2.5">
                  <span className="truncate font-mono text-[9px] uppercase tracking-wider text-[#555555] sm:text-[10px]">
                    {project.object?.label}
                  </span>
                  <span className="h-1.5 w-8 shrink-0 rounded-full bg-[#111111]/15" />
                </div>
                <div className="mt-3 grid grid-cols-[1.2fr_0.8fr] gap-2 sm:mt-4 sm:gap-3">
                  <div className="rounded-lg bg-[#E5E5E5] p-2.5 sm:p-4">
                    <span className="block h-1.5 w-1/2 rounded-full bg-[#111111]/65" />
                    <span className="mt-2 block h-1 w-4/5 rounded-full bg-[#111111]/15" />
                    <div className="mt-3 flex h-10 items-end gap-1 sm:mt-5 sm:h-14">
                      <span className="h-1/2 flex-1 rounded-t-sm bg-[#111111]/20" />
                      <span className="h-4/5 flex-1 rounded-t-sm bg-[#111111]/35" />
                      <span className="h-3/5 flex-1 rounded-t-sm bg-[#111111]/25" />
                      <span className="h-full flex-1 rounded-t-sm bg-[#111111]/50" />
                      <span className="h-2/3 flex-1 rounded-t-sm bg-[#111111]/30" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="block h-7 rounded-lg border border-black/5 bg-[#F5F5F5] sm:h-10" />
                    <span className="block h-7 rounded-lg border border-black/5 bg-[#F5F5F5] sm:h-10" />
                    <span className="block h-7 rounded-lg bg-[#111111]/[0.06] sm:h-10" />
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:mt-3">
                  <span className="h-5 rounded-md bg-[#F5F5F5] sm:h-7" />
                  <span className="h-5 rounded-md bg-[#F5F5F5] sm:h-7" />
                  <span className="h-5 rounded-md bg-[#F5F5F5] sm:h-7" />
                </div>
              </div>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-2.5 py-1 font-mono text-[10px] text-[#555555] backdrop-blur sm:left-6 sm:top-6">
            {project.year}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-accent">{num}</span>
            <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {project.status}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-text transition-colors duration-fast group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">{project.badge}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.tagline}</p>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text"
                >
                  {tech}
                </span>
              ))}
            </div>
            <FiArrowUpRight
              className="h-4 w-4 shrink-0 text-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </SpotlightCard>
  )
}
