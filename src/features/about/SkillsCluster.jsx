import { certifications, skillGroups } from '../../data/skills'

export default function SkillsCluster() {
  return (
    <section aria-labelledby="skills-heading" className="border-b border-border py-14">
      <p className="kicker">Capabilities</p>
      <h2
        id="skills-heading"
        className="mt-2 font-display font-bold text-text"
        style={{ fontSize: 'var(--text-h2)' }}
      >
        Skills &amp; coursework
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.group}
            className="rounded-md border border-border bg-surface p-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-sm bg-surface-2 px-2.5 py-1 font-mono text-xs text-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-md border border-border bg-surface p-6">
        <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
          Certifications
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {certifications.map((cert) => (
            <li
              key={cert}
              className="rounded-full border border-border px-3.5 py-1 font-mono text-xs text-text"
            >
              {cert}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
