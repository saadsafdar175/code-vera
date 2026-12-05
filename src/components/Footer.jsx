import { Sparkles } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { FOOTER_LINKS } from '../data'

/**
 * Clean Site Footer
 */
export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <BrandLogo href="#home" />
      <p>Building meaningful digital experiences.</p>
      <div className="footer-links">
        {FOOTER_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Codevera. All rights reserved.</span>
        <span>
          Designed to move you forward <Sparkles size={14} />
        </span>
      </div>
    </footer>
  )
}
