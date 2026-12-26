import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import portrait from '../../assets/theerada-profile.webp'
import { contests, profile, projects } from '../../data/portfolio'
import { EditorialRule, MaskedInkLine, usePaperTilt, useSummerMotion, useSummerScene } from './SummerMotion'

const PRESS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function SummerCover() {
  const { enabled } = useSummerMotion()
  const { ref, moving } = useSummerScene()
  const tilt = usePaperTilt()
  const icpc2026 = contests.find(entry => entry.id === 'icpc-thailand-national-2026')
  const icpc2025 = contests.find(entry => entry.id === 'icpc-thailand-national-2025')
  return <section className="summer-cover" id="cover" aria-labelledby="summer-name">
    <motion.div
      className="summer-cover-edition"
      initial={enabled ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: enabled ? 0.5 : 0, delay: enabled ? 0.06 : 0, ease: PRESS_EASE }}
    >
      <span><Compass size={14} aria-hidden="true" />Chiang Mai University · Computer Science</span>
      <span>Open to internships</span>
    </motion.div>
    <EditorialRule className="summer-ink-rule" delay={0.08} />
    <h1 className="summer-masthead" id="summer-name">
      <MaskedInkLine delay={0.16}>{profile.name}</MaskedInkLine>
    </h1>
    <EditorialRule className="summer-ink-rule" delay={0.22} />
    <motion.div
      className="summer-cover-byline"
      initial={enabled ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: enabled ? 0.45 : 0, delay: enabled ? 0.3 : 0, ease: PRESS_EASE }}
    >
      <span>{profile.role}</span>
      <span>{profile.headline}</span>
    </motion.div>
    <div ref={ref} className="summer-cover-grid">
      <motion.div
        className="summer-cover-copy"
        initial={enabled ? { opacity: 0, y: 18 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: enabled ? 0.65 : 0, delay: enabled ? 0.38 : 0, ease: PRESS_EASE }}
      >
        <p className="summer-kicker">Software · Systems · Algorithms</p>
        <h2>Building reliable software and the systems underneath.</h2>
        <p className="summer-introduction">I’m a Computer Science student building full-stack software, exploring cloud infrastructure and computer networks, and competing in algorithmic problem solving.</p>
        <div className="summer-cover-actions">
          <Link className="summer-button" to="/#feature" preventScrollReset>Read the feature<ArrowDown size={17} aria-hidden="true" /></Link>
          <Link className="summer-button-quiet" to="/competitive-programming">Competitive programming<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="summer-cover-links">
          <a href={`mailto:${profile.email}`}>Email me</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={13} aria-hidden="true" /></a>
          {profile.resumeUrl && <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume<ArrowUpRight size={13} aria-hidden="true" /></a>}
        </div>
      </motion.div>
      <div className="summer-portrait-stage" onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}>
        <motion.div className="summer-sun-disc" aria-hidden="true" animate={moving ? { rotate: [0, 8, 0] } : { rotate: 0 }} transition={{ duration: moving ? 18 : 0, repeat: moving ? Infinity : 0, ease: 'easeInOut' }}><svg viewBox="0 0 200 200" fill="none" focusable="false"><circle cx="100" cy="100" r="69" />{Array.from({ length: 16 }, (_, i) => <path key={i} d="M100 5v13" transform={`rotate(${i * 22.5} 100 100)`} />)}</svg></motion.div>
        <motion.figure
          className="summer-portrait"
          style={tilt.style}
          initial={enabled ? { opacity: 0, y: 22, rotate: -4.5 } : false}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: enabled ? 0.72 : 0, delay: enabled ? 0.42 : 0, ease: PRESS_EASE }}
        >
          <div className="summer-portrait-print"><img src={portrait} alt="Theerada Siri" width={1540} height={2048} fetchPriority="high" /></div>
          <figcaption><span>Theerada Siri · Chiang Mai University</span><span aria-hidden="true">TS.</span></figcaption>
        </motion.figure>
      </div>
    </div>
    <motion.div
      className="summer-cover-ledger"
      initial={enabled ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: enabled ? 0.55 : 0, delay: enabled ? 0.62 : 0, ease: PRESS_EASE }}
    >
      {icpc2026 && <Link to="/competitive-programming#icpc" className="summer-ledger-cell">
        <span className="summer-result-rank">{icpc2026.rank}</span>
        <span><strong>{icpc2026.placement}</strong>ICPC Thailand {icpc2026.year} ({icpc2026.field})</span>
      </Link>}
      {icpc2025 && <Link to="/competitive-programming#icpc" className="summer-ledger-cell">
        <span className="summer-result-rank">{icpc2025.rank}</span>
        <span><strong>{icpc2025.placement}</strong>ICPC Thailand {icpc2025.year} ({icpc2025.field})</span>
      </Link>}
      <Link to="/projects" className="summer-ledger-cell">
        <span className="summer-result-rank">{String(projects.length).padStart(2, '0')}</span>
        <span><strong>Completed team projects</strong>Full-stack · LLM tools · Java OOP</span>
      </Link>
      <Link to="/competitive-programming#tutoring-activity" className="summer-ledger-cell">
        <span className="summer-result-rank">5–20</span>
        <span><strong>Weekly CP tutoring &amp; TA</strong>University students per session</span>
      </Link>
    </motion.div>
  </section>
}
