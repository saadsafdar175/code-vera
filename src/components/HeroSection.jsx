import { m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Globe2, ShieldCheck, Sparkles } from 'lucide-react'
import { trackEvent } from '../config/firebase'

/**
 * Interactive Hero Section with animated typography, CTAs, and orbital core visual
 */
export default function HeroSection() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-content">
        <m.div
          className="eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="status-dot" /> DIGITAL INNOVATION STUDIO
        </m.div>

        <m.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          We build the <span className="gradient-text">future</span>
          <br />
          of digital experiences<span className="gradient-text">.</span>
        </m.h1>

        <m.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          From powerful websites to intelligent software, we transform ambitious ideas into digital products that move businesses forward.
        </m.p>

        <m.div
          className="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <a
            className="button button-primary"
            href="#contact"
            onClick={() =>
              trackEvent('cta_click', { button: 'Start a Project', location: 'hero' })
            }
          >
            Start a Project <ArrowUpRight size={18} />
          </a>
          <a
            className="button button-ghost"
            href="#work"
            onClick={() =>
              trackEvent('cta_click', { button: 'Explore Our Work', location: 'hero' })
            }
          >
            Explore Our Work <ArrowRight size={18} />
          </a>
        </m.div>

        <div className="hero-proof">
          <span>
            <ShieldCheck size={16} /> Quality-focused development
          </span>
          <span>
            <Globe2 size={16} /> Built for the modern web
          </span>
        </div>
      </div>

      <m.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
      >
        <div className="orbit orbit-a" />
        <div className="orbit orbit-b" />
        <div className="orbit orbit-c" />
        <div className="core-glow" />
        <div className="hero-core">
          <span>CV</span>
        </div>
        <div className="float-card float-card-top">
          <Code2 size={17} /> <span>Creative Code</span>
        </div>
        <div className="float-card float-card-bottom">
          <Sparkles size={17} /> <span>Beyond Ordinary</span>
        </div>
        <div className="visual-caption">
          IDEAS INTO IMPACT{' '}
          <span>
            <Sparkles size={17} />
          </span>
        </div>
      </m.div>

      <a className="scroll-indicator" href="#services">
        <span /> Scroll to explore
      </a>
    </section>
  )
}
