import { ArrowRight, ArrowUpRight, Binary, BookOpen, Sigma, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ContestCard } from '../contests/ContestCard'
import { MatchingDemo } from '../matching/MatchingDemo'
import { ScrollReveal } from '../../../components/ScrollReveal'
import { EditorialRule, PaperReveal } from '../../../components/summer/SummerMotion'
import { contests, tutoringTopics } from '../../../data/portfolio'
import codeforcesLogo from '../../../assets/brands/codeforces.png'
import './overview.css'

export function CompetitiveProgrammingOverview() {
  return (
    <div className="page cp-page">
      <header className="cp-hero">
        <div className="container cp-introduction">
          <div>
            <p className="eyebrow">Competitive programming · ICPC &amp; tutoring</p>
            <h1>Algorithms<br /><em>under pressure.</em></h1>
            <p>Competitive programming trains how I read constraints, prove invariants, and debug under time limits—habits I carry directly into backend and systems engineering.</p>
            <Link to="/competitive-programming/codeforces" className="cp-codeforces-link" data-feedback="action"><img src={codeforcesLogo} width={16} height={16} alt="" aria-hidden="true" />Codeforces profile <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="cp-matching-scene"><MatchingDemo /></div>
        </div>
        <div className="container cp-ledger" aria-label="Competition highlights summary">
          <div><strong>2nd</strong><span>of 61 · ICPC Thailand 2026</span></div>
          <div><strong>3rd</strong><span>of 74 · ICPC Thailand 2025</span></div>
          <div><strong>21st</strong><span>of 53 · Bangkok Regional 2025</span></div>
          <div><strong>5–20</strong><span>Students · Weekly CP tutoring</span></div>
        </div>
      </header>

      <section id="icpc" className="section container icpc-achievements" aria-labelledby="icpc-results-title">
        <EditorialRule className="summer-ink-rule-double" inView />
        <div className="cp-section-head"><div><p className="eyebrow">ICPC contests</p><h2 id="icpc-results-title">ICPC contest record.</h2></div><div className="cp-achievement-mark" aria-hidden="true"><Trophy size={30} /></div></div>
        <div className="icpc-results">
          {contests.map((contest) => (
            <ScrollReveal key={contest.id}>
              <ContestCard contest={contest} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section id="tutoring-activity" className="section tutoring-section" aria-labelledby="tutoring-title">
        <div className="container tutoring-grid">
          <div>
            <p className="eyebrow">Weekly practice &amp; teaching</p>
            <h2 id="tutoring-title">Weekly tutoring<br /><em>&amp; TA sessions.</em></h2>
            <p>I participate in weekly competitive-programming sessions for university students, alternating between tutor and teaching assistant/helper roles.</p>
            <div className="session-stat"><Users size={22} /><div><strong>5–20</strong><span>students in a typical session</span></div></div>
          </div>
          <PaperReveal className="topic-board">
            <div className="topic-board-head"><span>SESSION TOPICS</span><Binary size={18} /></div>
            {tutoringTopics.map(({ topic, slideUrl }, index) => (
              <div className={`topic-row${slideUrl ? ' has-slides' : ''}`} key={topic}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <strong>{topic}</strong>
                {slideUrl && <a className="topic-slide-link" data-feedback="action" href={slideUrl} target="_blank" rel="noopener noreferrer" aria-label={`${topic} session slides on Canva (new tab)`}>View slides <ArrowUpRight size={14} aria-hidden="true" /></a>}
              </div>
            ))}
            <div className="topic-board-foot"><BookOpen size={17} /><span>Tutor · TA · Helper</span><Sigma size={17} /></div>
          </PaperReveal>
        </div>
      </section>
    </div>
  )
}
