import { ArrowUpRight, CheckCircle2, AlertCircle, Mail, MessageCircle, Send } from 'lucide-react'
import { BRAND_CONTACT, CONTACT_SERVICE_OPTIONS } from '../data'
import { trackEvent } from '../config/firebase'

/**
 * Interactive Contact Section with Firebase Firestore + EmailJS dual submission
 */
export default function ContactSection({
  form,
  sending,
  sendStatus,
  errorMessage,
  onFieldChange,
  onSubmit,
}) {
  return (
    <section className="contact section-wrap section-space" id="contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <span className="eyebrow">LET'S CREATE SOMETHING</span>
          <h2>
            Your next big idea
            <br />
            starts <span className="gradient-text">right here.</span>
          </h2>
          <p>Tell us what you're imagining. Let's turn it into something real.</p>

          <a
            className="contact-method"
            href={`mailto:${BRAND_CONTACT.email}`}
            onClick={() => trackEvent('email_click', { source: 'contact' })}
          >
            <Mail size={19} />
            <span>
              <small>EMAIL US</small>
              {BRAND_CONTACT.email}
            </span>
            <ArrowUpRight size={18} />
          </a>

          <a
            className="contact-method"
            href={BRAND_CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'contact_section' })}
          >
            <MessageCircle size={19} />
            <span>
              <small>WHATSAPP</small>
              {BRAND_CONTACT.whatsappNumber}
            </span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(e) => onFieldChange('name', e.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
            />
          </label>

          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => onFieldChange('email', e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <label>
            What do you need?
            <select
              value={form.service}
              onChange={(e) => onFieldChange('service', e.target.value)}
            >
              {CONTACT_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="contact-label-row">
              <span>Tell us about your project</span>
              <span className="contact-char-count">{form.message.length} chars</span>
            </span>
            <textarea
              required
              rows="4"
              value={form.message}
              onChange={(e) => onFieldChange('message', e.target.value)}
              placeholder="A little about your idea..."
            />
          </label>

          <button className="button button-primary form-submit" type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send Inquiry'} <Send size={17} />
          </button>

          {sendStatus === 'success' && (
            <div className="form-alert form-alert-success" role="status">
              <CheckCircle2 size={17} />
              <span>Message sent successfully! We will contact you soon.</span>
            </div>
          )}

          {sendStatus === 'error' && (
            <div className="form-alert form-alert-error" role="alert">
              <AlertCircle size={17} />
              <span>{errorMessage || 'Message could not be sent. Please try again.'}</span>
            </div>
          )}

          <small className="form-note">
            Instant submission — saved securely & delivered directly to our team.
          </small>
        </form>
      </div>
    </section>
  )
}
