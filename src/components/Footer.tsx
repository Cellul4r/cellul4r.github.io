import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/portfolio'
import { summerSections } from '../data/summer'

export function Footer() {
  return <footer className="summer-footer">
    <div>
      <Link to="/" className="summer-footer-brand">{profile.name}</Link>
      <p>{profile.role} · {profile.headline}</p>
    </div>
    <nav aria-label="Footer navigation">
      {summerSections.map(section => <Link key={section.to} to={section.to}>{section.title}</Link>)}
      <Link to="/#contact" preventScrollReset>Contact</Link>
      <a href={profile.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={13} aria-hidden="true" /></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={13} aria-hidden="true" /></a>
      <a href={`mailto:${profile.email}`}>Email</a>
    </nav>
    <Link to="/" className="summer-footer-home">Back to the front page<ArrowUp size={15} aria-hidden="true" /></Link>
  </footer>
}
