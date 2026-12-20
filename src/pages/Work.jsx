import { alsoBuiltProjects, featuredProjects } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import WorkList from '../features/work/WorkList'

export default function Work() {
  useDocumentMeta({
    title: 'Work — Ankit Jha',
    description:
      'Selected projects including RepoReady, KashiED, Syllabus Tracker, and RestroOrder.',
    path: '/work',
  })
  return (
    <section aria-labelledby="work-heading" className="container-port py-16 md:py-24">
      <header className="mb-12 max-w-2xl">
        <p className="kicker">Selected Work</p>
        <h1
          id="work-heading"
          className="mt-3 font-display font-bold leading-tight text-text"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          Projects
        </h1>
        <p className="mt-4 text-base text-muted sm:text-lg">
          Full-stack MERN applications, AI-powered developer tools, and frontend product prototypes.
        </p>
      </header>

      <WorkList featured={featuredProjects} alsoBuilt={alsoBuiltProjects} />
    </section>
  )
}
