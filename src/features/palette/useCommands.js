import { useMemo } from 'react'
import { projects } from '../../data/projects'
import { profile } from '../../data/profile'
import { useTheme } from '../../hooks/useTheme'
import { useTransitionNavigate } from '../../hooks/useTransitionNavigate'

export function useCommands(onExecuted) {
  const navigate = useTransitionNavigate()
  const { theme, toggleTheme } = useTheme()

  return useMemo(() => {
    const run = (fn) => () => {
      onExecuted?.()
      fn()
    }

    const pageCommands = [
      { id: 'page-home', group: 'Pages', label: 'Home', keywords: 'home index hero', run: run(() => navigate('/')) },
      { id: 'page-work', group: 'Pages', label: 'Work', keywords: 'projects portfolio', run: run(() => navigate('/work')) },
      { id: 'page-about', group: 'Pages', label: 'About', keywords: 'story skills timeline education', run: run(() => navigate('/about')) },
      { id: 'page-contact', group: 'Pages', label: 'Contact', keywords: 'email message hire', run: run(() => navigate('/contact')) },
    ]

    const projectCommands = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.title,
      meta: project.status,
      keywords: `${project.badge} ${project.stack.join(' ')}`,
      run: run(() => navigate(`/work/${project.slug}`)),
    }))

    const actionCommands = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Download resume',
        meta: 'PDF',
        keywords: 'cv resume pdf',
        run: run(() => {
          const link = document.createElement('a')
          link.href = profile.resumeUrl
          link.download = 'Ankit_Jha_Resume.pdf'
          link.click()
        }),
      },
      {
        id: 'action-email',
        group: 'Actions',
        label: 'Send email',
        meta: profile.email,
        keywords: 'mail contact email',
        run: run(() => {
          window.open(`mailto:${profile.email}`, '_self')
        }),
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn',
        meta: 'External',
        keywords: 'social profile linkedin',
        run: run(() => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer')
        }),
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub',
        meta: 'External',
        keywords: 'code repos github',
        run: run(() => {
          window.open(profile.github, '_blank', 'noopener,noreferrer')
        }),
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        meta: 'Theme',
        keywords: 'dark light mode appearance',
        run: run(toggleTheme),
      },
    ]

    return [...pageCommands, ...projectCommands, ...actionCommands]
  }, [navigate, onExecuted, theme, toggleTheme])
}
