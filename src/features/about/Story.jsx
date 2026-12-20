import { FiDownload, FiMapPin } from 'react-icons/fi'
import { profile } from '../../data/profile'

export default function Story() {
  return (
    <section aria-labelledby="about-story-heading" className="border-b border-border pb-14">
      <div className="flex flex-wrap items-center gap-3">
        <span className="kicker">About</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-xs text-muted">
          <FiMapPin className="h-3 w-3 text-accent" aria-hidden="true" />
          {profile.location}
        </span>
      </div>

      <h1
        id="about-story-heading"
        className="mt-4 font-display font-bold leading-tight text-text"
        style={{ fontSize: 'var(--text-h1)' }}
      >
        {profile.name}
      </h1>

      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-accent sm:text-sm">
        {profile.title}
      </p>

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
        {profile.about}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={profile.resumeUrl}
          download="Ankit_Jha_Resume.pdf"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90"
        >
          <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
          Download resume
        </a>
      </div>
    </section>
  )
}
