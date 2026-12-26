import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { technicalAreas } from '../../data/portfolio'
import { toolkitSkillGroups, workingSkills } from '../../data/skills'
import { EditorialRule, PaperReveal } from './SummerMotion'

const areaFooter: Record<(typeof technicalAreas)[number]['key'], { kind: 'link'; to: string; label: string } | { kind: 'note'; text: string }> = {
  software: { kind: 'link', to: '/projects', label: 'Explore 3 completed projects' },
  cloud: { kind: 'note', text: 'Active study · Docker Compose used for local dev' },
  network: { kind: 'note', text: 'Coursework & Cisco lab practice' },
}

export function SummerTechnicalAreas() {
  return <section className="summer-tracks" aria-labelledby="summer-skills-title">
    <EditorialRule className="summer-ink-rule-double" inView />
    <div className="summer-section-rule"><span>01 / Engineering focus</span><span>Built work vs. active learning</span></div>
    <PaperReveal>
      <div className="summer-tracks-header">
        <h2 id="summer-skills-title">Three engineering tracks, backed by algorithms.</h2>
        <p>Completed software builds are kept distinct from cloud and networking topics I am actively studying.</p>
      </div>
    </PaperReveal>

    <PaperReveal className="summer-tracks-grid">
      {technicalAreas.map(area => {
        const footer = areaFooter[area.key]
        return <article key={area.key} className={`summer-track-card is-${area.key}`}>
          <div className="summer-track-top">
            <span className="summer-track-index">{area.index}</span>
            <span className={`summer-track-status is-${area.key}`}>{area.status}</span>
          </div>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
          <ul className="summer-track-items" aria-label={`${area.title} topics`}>
            {area.items.map(item => <li key={item}>{item}</li>)}
          </ul>
          <div className="summer-track-foot">
            {footer.kind === 'link'
              ? <Link className="summer-track-link" to={footer.to}>{footer.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>
              : <p className="summer-track-note">{footer.text}</p>}
          </div>
        </article>
      })}
    </PaperReveal>

    <PaperReveal className="summer-toolkit" delay={0.05}>
      <div className="summer-toolkit-head">
        <h3>Working toolkit</h3>
        <span>Used across shipped team builds</span>
      </div>
      <div className="summer-toolkit-grid">
        {toolkitSkillGroups.map(group => <div key={group.title} className="summer-toolkit-group">
          <h4>{group.title}</h4>
          <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>)}
      </div>
    </PaperReveal>

    <PaperReveal className="summer-working-strip" delay={0.08}>
      {workingSkills.map(skill => <article key={skill.title} className="summer-working-item">
        <h3>{skill.title}</h3>
        <p>{skill.evidence}</p>
        <Link to={skill.to}>{skill.linkLabel}<ArrowUpRight size={14} aria-hidden="true" /></Link>
      </article>)}
    </PaperReveal>
  </section>
}
