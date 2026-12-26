import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { summerSections } from '../../data/summer'
import { EditorialRule, PaperReveal } from './SummerMotion'

export function SummerSectionIndex() {
  return <section className="summer-section-index" id="sections" aria-labelledby="summer-index-title">
    <EditorialRule className="summer-ink-rule-double" inView />
    <div className="summer-section-rule"><span>03 / Archive &amp; records</span><span>Keep exploring</span></div>
    <h2 id="summer-index-title">Explore the full archive.</h2>
    <nav aria-label="Newspaper sections">
      <PaperReveal className="summer-index-grid">
        {summerSections.map((section, index) => <Link key={section.to} to={section.to} className="summer-index-link" aria-label={section.action}>
          <span className="summer-index-num" aria-hidden="true">0{index + 1}</span>
          <h3>{section.title}</h3>
          <p>{section.description}</p>
          <span className="summer-index-action">{section.action}<ArrowUpRight size={17} aria-hidden="true" /></span>
        </Link>)}
      </PaperReveal>
    </nav>
  </section>
}
