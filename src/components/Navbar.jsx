import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, LogIn, LogOut, Menu, MessageCircle, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { BRAND_CONTACT, NAV_LINKS } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Responsive fixed header with desktop nav, mobile/tablet drawer, auth status, and scroll progress bar
 */
export default function Navbar({
  activeSection,
  setActiveSection,
  menuOpen,
  setMenuOpen,
  scrollProgress,
  user,
  onLogout,
  onNavigate,
}) {
  const closeMenu = () => setMenuOpen(false)

  const authItem = user
    ? { label: 'Logout', href: '#logout', number: '07', isLogout: true }
    : { label: 'Login', href: '/login', number: '07', isLogin: true }

  const allNavItems = [...NAV_LINKS, authItem]

  const handleNavClick = async (event, item, device) => {
    trackEvent('nav_click', { section: item.label, device })
    closeMenu()

    if (item.isLogout) {
      event.preventDefault()
      try {
        await onLogout()
      } catch (err) {
        console.warn('Logout notice:', err)
      }
      return
    }

    if (item.href.startsWith('/') && typeof onNavigate === 'function') {
      event.preventDefault()
      onNavigate(item.href)
      return
    }

    setActiveSection(item.href.slice(1))
  }

  return (
    <header className="site-header">
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <BrandLogo href="#home" onClick={closeMenu} />

      <nav className="desktop-nav-links" aria-label="Primary navigation">
        {allNavItems.map((item) => {
          const isActive =
            !item.isLogout && !item.isLogin && activeSection === item.href.slice(1)
          const navClass = [
            isActive ? 'active' : '',
            item.isLogin || item.isLogout ? 'nav-auth-pill' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <a
              href={item.href}
              key={item.label}
              title={
                item.isLogout && user
                  ? `Signed in as ${user.displayName || user.email}`
                  : undefined
              }
              onClick={(e) => handleNavClick(e, item, 'desktop')}
              className={navClass}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.isLogin && <LogIn size={14} />}
              {item.isLogout && <LogOut size={14} />}
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'menu-toggle-active' : ''}`}
        onClick={() => {
          const next = !menuOpen
          setMenuOpen(next)
          trackEvent('mobile_menu_toggle', { open: next })
        }}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              className="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
            />
            <m.nav
              className="mobile-nav-card"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
            >
              <div className="mobile-nav-header">
                <div className="mobile-nav-badge">
                  <span className="status-dot" />
                  <span>NAVIGATION MENU</span>
                </div>
                <span className="mobile-nav-version">
                  {user ? (user.displayName || user.email).split(' ')[0].toUpperCase() : 'CODEVERA'}
                </span>
              </div>

              <div className="mobile-nav-list">
                {allNavItems.map((item) => {
                  const isActive =
                    !item.isLogout && !item.isLogin && activeSection === item.href.slice(1)
                  return (
                    <a
                      href={item.href}
                      key={item.label}
                      onClick={(e) => handleNavClick(e, item, 'mobile')}
                      className={`mobile-nav-item ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <div className="mobile-nav-item-left">
                        <span className="mobile-nav-number">{item.number}</span>
                        <span className="mobile-nav-label">{item.label}</span>
                      </div>
                      <div className="mobile-nav-item-right">
                        {isActive && <span className="mobile-nav-active-pill">Active</span>}
                        <ArrowUpRight size={16} className="mobile-nav-arrow" />
                      </div>
                    </a>
                  )
                })}
              </div>

              <div className="mobile-nav-divider" />

              <div className="mobile-nav-actions">
                <a
                  className="button button-primary mobile-nav-btn-primary"
                  href="#contact"
                  onClick={() => {
                    closeMenu()
                    trackEvent('cta_click', { button: 'Start a Project', location: 'mobile_nav' })
                  }}
                >
                  Start a Project <ArrowUpRight size={16} />
                </a>
                <a
                  className="mobile-nav-btn-whatsapp"
                  href={BRAND_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    closeMenu()
                    trackEvent('whatsapp_click', { source: 'mobile_nav_drawer' })
                  }}
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp Quick Inquiry</span>
                </a>
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
