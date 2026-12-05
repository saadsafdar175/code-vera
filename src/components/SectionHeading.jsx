import { m } from 'framer-motion'
import { REVEAL_VARIANTS } from '../data'

/**
 * Reusable animated section heading block
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  row = false,
}) {
  return (
    <m.div
      className={`section-heading${row ? ' heading-row' : ''}`}
      variants={REVEAL_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {row ? (
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>
            {title}
            <br />
            <span className="gradient-text">{highlight}</span>
          </h2>
        </div>
      ) : (
        <>
          <span className="eyebrow">{eyebrow}</span>
          <h2>
            {title}
            <br />
            <span className="gradient-text">{highlight}</span>
          </h2>
        </>
      )}
      {description && <p>{description}</p>}
    </m.div>
  )
}
