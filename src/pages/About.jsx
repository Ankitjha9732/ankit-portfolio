import { useDocumentMeta } from '../hooks/useDocumentMeta'
import Story from '../features/about/Story'
import SkillsCluster from '../features/about/SkillsCluster'
import Timeline from '../features/about/Timeline'

export default function About() {
  useDocumentMeta({
    title: 'About — Ankit Jha',
    description:
      'B.Tech CSE (AI & ML) student and MERN stack web developer: story, grouped skills, education, and journey.',
    path: '/about',
  })
  return (
    <div className="container-port py-16 md:py-24">
      <Story />
      <SkillsCluster />
      <Timeline />
    </div>
  )
}
