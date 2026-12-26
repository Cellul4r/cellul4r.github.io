import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types/portfolio'
import { NoonaIllustration } from './NoonaIllustration'
import { EditorialRule, PaperReveal } from './SummerMotion'

export function NoonaFeature({ project, secondaryProjects = [] }: { project: Project; secondaryProjects?: Project[] }) {
  return <section className="summer-feature" id="feature" aria-labelledby="summer-feature-title">
    <EditorialRule className="summer-ink-rule-double" inView />
    <div className="summer-section-rule"><span>02 / Selected engineering work</span><span>3 completed team projects</span></div>
    <PaperReveal className="summer-feature-grid">
      <div className="summer-feature-visual">
        <span className="summer-feature-stamp" aria-hidden="true">Team Lead · {project.teamSize} people</span>
        <NoonaIllustration />
      </div>
      <div className="summer-feature-copy">
        <p className="summer-kicker">{project.eyebrow}</p>
        <h2 id="summer-feature-title">Preventing double-booking on the last seat.</h2>
        <p className="summer-project-name">{project.title}</p>
        <p className="summer-feature-description">{project.cardDescription ?? project.description}</p>
        <dl className="summer-project-credit">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>The team</dt><dd>{project.teamSize} people</dd></div>
        </dl>
        <ul className="summer-engineering-notes">
          {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ul className="summer-tech" aria-label="Noona technologies">{project.stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
        <div className="summer-feature-actions">
          <Link className="summer-case-link" to={`/projects/${project.slug}`}>Read case study<ArrowUpRight size={18} aria-hidden="true" /></Link>
          {project.liveUrl && <a className="summer-ext-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.liveLabel ?? 'Live site'}<ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.repositoryUrl && <a className="summer-ext-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">Source<ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
      </div>
    </PaperReveal>

    {secondaryProjects.length > 0 && <PaperReveal className="summer-dispatch-grid" delay={0.05}>
      {secondaryProjects.map(item => <article key={item.slug} className="summer-dispatch-card">
        <div className="summer-dispatch-top">
          <span className="summer-kicker">{item.eyebrow}</span>
          <span>{item.role} · {item.teamSize} people</span>
        </div>
        <h3>{item.title}</h3>
        <p className="summer-dispatch-desc">{item.cardDescription ?? item.description}</p>
        <ul className="summer-engineering-notes">
          {item.highlights.slice(0, 2).map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ul className="summer-tech" aria-label={`${item.title} technologies`}>{item.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <div className="summer-dispatch-actions">
          <Link className="summer-case-link" to={`/projects/${item.slug}`}>Read case study<ArrowUpRight size={16} aria-hidden="true" /></Link>
          {item.liveUrl && <a className="summer-ext-link" href={item.liveUrl} target="_blank" rel="noopener noreferrer">{item.liveLabel ?? 'Live demo'}<ArrowUpRight size={14} aria-hidden="true" /></a>}
          {item.repositoryUrl && <a className="summer-ext-link" href={item.repositoryUrl} target="_blank" rel="noopener noreferrer">Source<ArrowUpRight size={14} aria-hidden="true" /></a>}
        </div>
      </article>)}
    </PaperReveal>}

    <div className="summer-feature-foot">
      <span>Vue 3 → FastAPI → PostgreSQL · Python + LiteLLM · Java OOP</span>
      <Link to="/projects">All projects &amp; case studies<ArrowUpRight size={14} aria-hidden="true" /></Link>
    </div>
  </section>
}
