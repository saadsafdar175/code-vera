import { m } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { PROCESS_STEPS, REVEAL_VARIANTS } from '../data'

/**
 * 4-Step Delivery Process Section
 */
export default function ProcessSection() {
  return (
    <section className="process section-wrap section-space" id="process">
      <SectionHeading
        eyebrow="HOW WE WORK"
        title="From first idea to"
        highlight="final launch."
        description="A clear process that keeps your project moving forward."
      />

      <div className="process-grid">
        {PROCESS_STEPS.map((step, i) => (
          <m.div
            className="process-card"
            key={step.number}
            variants={REVEAL_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: i * 0.08 }}
          >
            <span className="process-number">{step.number}</span>
            <div className="process-line" />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </m.div>
        ))}
      </div>
    </section>
  )
}
