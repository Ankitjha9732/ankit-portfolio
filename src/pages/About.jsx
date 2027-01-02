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
    <div>
      <div className="bg-[#E5E5E5] px-5 pt-24 sm:px-8 sm:pt-28 sm:pb-2 lg:px-12 lg:pt-36 xl:px-16">
        <div className="container-port">
          <Story />
        </div>
      </div>
      <div className="container-port">
        <SkillsCluster />
        <Timeline />
      </div>
    </div>
  )
}
