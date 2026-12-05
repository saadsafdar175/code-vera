import { useCallback, useEffect, useState } from 'react'
import { trackEvent } from '../config/firebase'
import { submitContactInquiry } from '../services/contactService'

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Website Development',
  message: '',
}

/**
 * Manage contact inquiry state, validation, prefill, and Firebase + EmailJS submission
 */
export function useContactForm(user = null) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [sending, setSending] = useState(false)
  const [sendStatus, setSendStatus] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!user) return
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.displayName || '',
      email: prev.email || user.email || '',
    }))
  }, [user])

  const updateField = useCallback((field, value) => {
    setSendStatus('')
    setErrorMessage('')
    setForm((prev) => ({ ...prev, [field]: value }))
  }, [])

  const selectInquiryPreset = useCallback((service, messageHint = '') => {
    setSendStatus('')
    setErrorMessage('')
    setForm((prev) => ({
      ...prev,
      service: service || prev.service,
      message: messageHint && !prev.message.trim() ? messageHint : prev.message,
    }))
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const submitForm = useCallback(
    async (event) => {
      event.preventDefault()
      if (sending) return

      const cleanName = form.name.trim()
      const cleanEmail = form.email.trim()
      const cleanMessage = form.message.trim()

      if (cleanName.length < 2) {
        setSendStatus('error')
        setErrorMessage('Please enter your name (at least 2 characters).')
        return
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setSendStatus('error')
        setErrorMessage('Please enter a valid email address.')
        return
      }
      if (cleanMessage.length < 5) {
        setSendStatus('error')
        setErrorMessage('Please share a brief message about your project.')
        return
      }

      setSending(true)
      setSendStatus('')
      setErrorMessage('')

      trackEvent('contact_form_submit', {
        service: form.service,
        has_name: Boolean(cleanName),
        has_email: Boolean(cleanEmail),
        message_length: cleanMessage.length,
      })

      const { success, firebaseSaved, emailSent } = await submitContactInquiry({
        name: cleanName,
        email: cleanEmail,
        service: form.service,
        message: cleanMessage,
      })

      setSending(false)

      if (success) {
        setSendStatus('success')
        trackEvent('contact_form_success', {
          service: form.service,
          stored_in_firebase: firebaseSaved,
          sent_email: emailSent,
        })
        setForm({
          name: user?.displayName || '',
          email: user?.email || '',
          service: 'Website Development',
          message: '',
        })
      } else {
        setSendStatus('error')
        setErrorMessage('Message could not be sent right now. Please try WhatsApp or email directly.')
        trackEvent('contact_form_error', { service: form.service })
      }
    },
    [form, sending, user]
  )

  return {
    form,
    sending,
    sendStatus,
    errorMessage,
    updateField,
    selectInquiryPreset,
    submitForm,
  }
}
