import { m } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { BRAND_CONTACT, PRICING_PLANS, REVEAL_VARIANTS } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Interactive Packages / Starting Points Section
 */
export default function PricingSection({ onSelectPlan }) {
  return (
    <section className="pricing section-wrap section-space" id="pricing">
      <SectionHeading
        eyebrow="SIMPLE STARTING POINTS"
        title="Choose your next"
        highlight="digital move."
        description="Every project is different. These packages help you start the conversation."
      />

      <div className="pricing-grid">
        {PRICING_PLANS.map((plan, i) => (
          <m.article
            className={`pricing-card ${plan.popular ? 'pricing-featured' : ''}`}
            key={plan.name}
            variants={REVEAL_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: i * 0.08 }}
          >
            {plan.popular && <span className="popular-label">POPULAR CHOICE</span>}
            <h3>{plan.name}</h3>
            <p>{plan.detail}</p>
            <div className="price">{plan.price}</div>
            <div className="pricing-divider" />
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} /> {feature}
                </li>
              ))}
            </ul>
            <div className="pricing-actions">
              <a
                className={plan.popular ? 'button button-primary' : 'button button-ghost'}
                href={`${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  `Hello Codevera, I am interested in the ${plan.name} package.`
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('pricing_plan_click', { plan: plan.name, channel: 'whatsapp' })}
              >
                Discuss Package <ArrowUpRight size={17} />
              </a>
              <button
                type="button"
                className="pricing-quote-link"
                onClick={() => {
                  trackEvent('pricing_plan_click', { plan: plan.name, channel: 'contact_form' })
                  if (typeof onSelectPlan === 'function') {
                    onSelectPlan(
                      plan.serviceMatch,
                      `Hello Codevera, I would like a custom quote for the ${plan.name} package.`
                    )
                  }
                }}
              >
                Or request quote via form
              </button>
            </div>
          </m.article>
        ))}
      </div>
    </section>
  )
}
