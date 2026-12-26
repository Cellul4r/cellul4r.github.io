import { projects } from '../data/portfolio'
import { usePageMetadata } from '../hooks/usePageMetadata'
import { SummerCover } from '../components/summer/SummerCover'
import { SummerTechnicalAreas } from '../components/summer/SummerTechnicalAreas'
import { NoonaFeature } from '../components/summer/NoonaFeature'
import { SummerSectionIndex } from '../components/summer/SummerSectionIndex'
import { SummerContact } from '../components/summer/SummerContact'

export function HomePage() {
  usePageMetadata('Theerada Siri', 'The technical portfolio of Theerada Siri: software engineering, cloud infrastructure, computer networks, and competitive programming.')
  const feature = projects.find(project => project.slug === 'noona-appointment')
  const secondaryProjects = projects.filter(project => project.slug !== 'noona-appointment')
  return <>
    <div id="about"><SummerCover /></div>
    <div id="skills"><SummerTechnicalAreas /></div>
    {feature && <div id="work"><NoonaFeature project={feature} secondaryProjects={secondaryProjects} /></div>}
    <SummerSectionIndex />
    <SummerContact />
  </>
}
