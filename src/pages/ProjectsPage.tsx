import { ArrowDownRight } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { EditorialRule } from '../components/summer/SummerMotion'
import { usePageMetadata } from '../hooks/usePageMetadata'
import { projects } from '../data/portfolio'
import './ProjectsPage.css'

export function ProjectsPage() {
  usePageMetadata('Projects | Theerada Siri', 'Three completed team projects: event registration, an LLM financial-tool prototype, and a Java typing game.')
  return (
    <div className="page projects-page">
      <header className="page-hero container">
        <p className="eyebrow">Project archive / {String(projects.length).padStart(2, '0')} completed team builds</p>
        <div className="page-title-row">
          <h1>Built in teams,<br /><em>documented in detail.</em></h1>
          <p>Three team projects covering transactional web backends, schema-driven LLM tool routing, and Java OOP game architecture—with engineering trade-offs, system diagrams, and source links.</p>
        </div>
        <ArrowDownRight className="page-hero-icon" aria-hidden="true" />
      </header>
      <section className="container project-library" aria-label="Completed projects">
        <EditorialRule className="summer-ink-rule-double" />
        <div className="library-label"><span>Completed work</span><span>{projects.length} projects</span></div>
        <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} featured={index === 0} />)}</div>
      </section>
    </div>
  )
}
