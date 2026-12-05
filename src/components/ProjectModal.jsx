import { useEffect } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react'
import { BRAND_CONTACT } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Accessible Project Details Modal with Escape key dismissal & inquiry actions
 */
export default function ProjectModal({ project, onClose, onRequestSimilar }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose(project)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <m.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose(project)}
        >
          <m.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => onClose(project)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <span className="eyebrow">{project.type}</span>
            <h2 id="project-modal-title">{project.name}</h2>
            <p>{project.desc}</p>

            {project.highlights && (
              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  const target = project
                  onClose(target)
                  if (typeof onRequestSimilar === 'function') {
                    onRequestSimilar(
                      target.serviceCategory,
                      `Hello Codevera, I would like to build a project similar to ${target.name}.`
                    )
                  }
                  trackEvent('project_inquiry_click', {
                    project: target.name,
                    channel: 'contact_form',
                  })
                }}
              >
                Request Similar Project <ArrowUpRight size={17} />
              </button>

              <a
                className="button button-ghost"
                href={`${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  `Hello Codevera, I would like to discuss a project similar to ${project.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('project_inquiry_click', {
                    project: project.name,
                    channel: 'whatsapp',
                  })
                }
              >
                <MessageCircle size={17} /> WhatsApp
              </a>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
