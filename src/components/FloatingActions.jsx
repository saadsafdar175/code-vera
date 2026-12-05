import { AnimatePresence, m } from 'framer-motion'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { BRAND_CONTACT } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Floating Back-to-Top & WhatsApp quick action buttons
 */
export default function FloatingActions({ showScrollTop }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="floating-actions">
      <AnimatePresence>
        {showScrollTop && (
          <m.button
            type="button"
            className="floating-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.85 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUp size={19} />
          </m.button>
        )}
      </AnimatePresence>

      <a
        className="floating-whatsapp"
        href={BRAND_CONTACT.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
      >
        <MessageCircle size={23} />
      </a>
    </div>
  )
}
