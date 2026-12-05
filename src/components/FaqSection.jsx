import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { BRAND_CONTACT, FAQS } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Interactive FAQ Accordion Section
 */
export default function FaqSection() {
  const [activeFaq, setActiveFaq] = useState(0)

  return (
    <section className="faq section-wrap section-space" id="faq">
      <div className="faq-intro">
        <span className="eyebrow">GOT QUESTIONS?</span>
        <h2>
          Good questions.
          <br />
          <span className="gradient-text">Clear answers.</span>
        </h2>
        <p>Still curious? Reach out and let's talk about your idea.</p>
        <a
          href={BRAND_CONTACT.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="text-link"
          onClick={() => trackEvent('whatsapp_click', { source: 'faq_section' })}
        >
          Ask us directly <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="faq-list">
        {FAQS.map(({ question, answer }, i) => {
          const isOpen = activeFaq === i
          return (
            <div className={`faq-item ${isOpen ? 'faq-active' : ''}`} key={question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setActiveFaq(isOpen ? -1 : i)
                  trackEvent('faq_expand', { question_index: i, question })
                }}
              >
                <span>{question}</span>
                <ChevronDown size={19} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                  >
                    {answer}
                  </m.p>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
