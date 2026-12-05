import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { REVEAL_VARIANTS, SERVICES } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Interactive Services Grid — selecting a card pre-fills the contact form service and scrolls to #contact
 */
export default function ServicesSection({ onSelectService }) {
  const handlePickService = (title) => {
    trackEvent('service_click', { service: title })
    if (typeof onSelectService === 'function') {
      onSelectService(title, `Hello Codevera, I would like to discuss ${title}.`)
    }
  }

  return (
    <section className="services section-wrap section-space" id="services">
      <SectionHeading
        eyebrow="WHAT WE DO"
        title="Digital solutions."
        highlight="Real-world impact."
        description="Everything you need to build, launch and grow your digital presence."
      />

      <div className="service-grid">
        {SERVICES.map(({ icon: Icon, title, text }, i) => (
          <m.article
            className="service-card"
            key={title}
            variants={REVEAL_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => handlePickService(title)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handlePickService(title)
              }
            }}
            aria-label={`Inquire about ${title}`}
          >
            <div className="service-icon">
              <Icon size={23} />
            </div>
            <span className="card-index">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="service-card-cta">
              Discuss service <ArrowUpRight size={17} />
            </span>
          </m.article>
        ))}
      </div>
    </section>
  )
}
