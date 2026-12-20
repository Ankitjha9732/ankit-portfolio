import Story from '../features/about/Story'
import SkillsCluster from '../features/about/SkillsCluster'
import Timeline from '../features/about/Timeline'

export default function About() {
  return (
    <div className="container-port py-16 md:py-24">
      <Story />
      <SkillsCluster />
      <Timeline />
    </div>
  )
}
