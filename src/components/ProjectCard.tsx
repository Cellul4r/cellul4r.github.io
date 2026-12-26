import { ArrowUpRight, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Project } from '../types/portfolio'
import { TechBadge } from './TechBadge'
import { ProjectArtwork } from './home/ProjectArtwork'
import './ProjectCard.css'

export function ProjectCard({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  const reduceMotion = useReducedMotion()
  const caseStudyLink = (
    <Link className="text-link project-card-link" to={`/projects/${project.slug}`} aria-label={`Read case study: ${project.title}`}>
      Read case study <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  )

  return (
    <motion.article
      className={`project-card accent-${project.accent}${featured ? ' project-card-featured' : ''}`}
      data-feedback="action"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.06 }}
    >
      <Link className="project-card-art" to={`/projects/${project.slug}`} aria-label={`Explore ${project.title}`} tabIndex={-1} aria-hidden="true">
        <ProjectArtwork slug={project.slug} />
      </Link>
      <div className="project-card-body">
        <div className="project-card-top">
          <span className="mono-index">0{index + 1}</span>
          <span className="project-eyebrow">{project.eyebrow}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-card-desc">{project.cardDescription ?? project.description}</p>
        <div className="project-meta">
          <span>{project.role}</span>
          <span><Users size={14} aria-hidden="true" /> {project.teamSize}-person team</span>
        </div>
        {project.highlights.length > 0 && (
          <ul className="project-highlights" aria-label={`${project.title} engineering highlights`}>
            {project.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}
        <div className="tech-list" aria-label="Technologies">
          {project.stack.map((tech) => <TechBadge key={tech}>{tech}</TechBadge>)}
        </div>
        <div className="project-card-footer">
          <div className="project-card-actions">
            {caseStudyLink}
            {project.liveUrl && (
              <a className="project-ext-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {project.liveLabel ?? 'Live site'} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {project.repositoryUrl && (
              <a className="project-ext-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                Source <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          {project.cardDecoration && (
            <img className="project-card-sprite" src={project.cardDecoration.src} width={project.cardDecoration.width} height={project.cardDecoration.height} alt="" aria-hidden="true" draggable={false} loading="lazy" decoding="async" />
          )}
        </div>
      </div>
    </motion.article>
  )
}
