import { m } from 'framer-motion'
import { ArrowUpRight, Globe2, Layers3, Monitor } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROJECTS, REVEAL_VARIANTS } from '../data'
import { trackEvent } from '../config/firebase'

const PROJECT_ICONS = [Monitor, Globe2, Layers3]

/**
 * Interactive Selected Projects Grid
 */
export default function ProjectsSection({ onOpenProject }) {
  const openProject = (project) => {
    onOpenProject(project)
    trackEvent('project_view', { project: project.name, type: project.type })
  }

  return (
    <section className="work section-wrap section-space" id="work">
      <SectionHeading
        eyebrow="SELECTED PROJECTS"
        title="Ideas brought"
        highlight="to life."
        description="A glimpse into the digital experiences and solutions we create."
        row
      />

      <div className="project-grid">
        {PROJECTS.map((project, i) => {
          const ArtIcon = PROJECT_ICONS[i % PROJECT_ICONS.length]
          return (
            <m.article
              className={`project-card project-${i + 1}`}
              key={project.name}
              variants={REVEAL_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => openProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openProject(project)
                }
              }}
              aria-label={`View ${project.name} details`}
            >
              <div className="project-art">
                <div className="project-art-grid" />
                <div className="project-art-content">
                  <span className="project-art-label">{project.type}</span>
                  <div className="project-art-symbol">
                    <ArtIcon size={58} />
                  </div>
                  <span className="project-art-number">{project.number}</span>
                </div>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                </div>
                <span className="round-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </m.article>
          )
        })}
      </div>
    </section>
  )
}
