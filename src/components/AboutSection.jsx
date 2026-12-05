import { m } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { ABOUT_HIGHLIGHTS, FOUNDERS, REVEAL_VARIANTS, TEAM_STATS } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Who We Are section featuring leadership cards, team stats, and highlights
 */
export default function AboutSection() {
  return (
    <section className="about section-wrap section-space" id="about">
      <div className="about-visual">
        <div className="about-orbit">
          <div className="about-center">
            <Sparkles size={44} />
          </div>
        </div>
        <div className="about-note">
          <span>THINK</span>
          <span>CREATE</span>
          <span>INNOVATE</span>
        </div>
      </div>

      <m.div
        className="about-content"
        variants={REVEAL_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <span className="eyebrow">WHO WE ARE</span>
        <h2>
          Technology with
          <br />
          <span className="gradient-text">a creative edge.</span>
        </h2>
        <p>
          Codevera is a digital development studio focused on turning ideas into useful, engaging and reliable digital products.
        </p>
        <p>
          We bring design and technology together to create solutions that look exceptional and work beautifully.
        </p>
        <p>
          Our team brings 3 years of professional experience at Technext Software House. We are a team of 15 members, and every team member has at least 2 years of experience in their respective fields.
        </p>

        <div className="founder-credits">
          {FOUNDERS.map((founder) => (
            <div className="founder-card" key={founder.name}>
              <div
                className={`founder-avatar${
                  founder.variant === 'cyan' ? ' founder-avatar-cyan' : ''
                }`}
              >
                <span>{founder.initials}</span>
              </div>
              <div className="founder-info">
                <span className="founder-badge">{founder.badge}</span>
                <h3 className="founder-name">{founder.name}</h3>
                <p className="founder-role">{founder.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="team-stats">
          {TEAM_STATS.map((stat) => (
            <div className="team-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="about-points">
          {ABOUT_HIGHLIGHTS.map((point) => (
            <span key={point}>
              <Check size={17} /> {point}
            </span>
          ))}
        </div>

        <a
          className="button button-primary"
          href="#contact"
          onClick={() =>
            trackEvent('cta_click', { button: 'Work With Us', location: 'about' })
          }
        >
          Work With Us <ArrowUpRight size={18} />
        </a>
      </m.div>
    </section>
  )
}
