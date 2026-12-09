import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, ChevronDown, Check, LoaderCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { contactWhatsappUrl, services } from '../data/siteData'

const serviceOptions = [...services.map(({ title }) => title), 'Other']
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

const emailDomainSuggestions = {
  'ail.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'yaho.com': 'yahoo.com',
  'yahho.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'iclod.com': 'icloud.com',
}

function getEmailDomainError(email) {
  const domain = email.trim().split('@').pop().toLowerCase()
  const suggestion = Object.prototype.hasOwnProperty.call(emailDomainSuggestions, domain)
    ? emailDomainSuggestions[domain]
    : ''

  return suggestion
    ? `Check the email domain. Did you mean @${suggestion}?`
    : ''
}

export default function ContactForm({ selectedService, setSelectedService }) {
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [honeypotValue, setHoneypotValue] = useState('')
  const submissionInProgress = useRef(false)

  useEffect(() => {
    if (status.type !== 'success' && status.type !== 'error') return undefined

    const timeoutId = window.setTimeout(() => {
      setStatus((currentStatus) =>
        currentStatus.type === 'success' || currentStatus.type === 'error'
          ? { type: 'idle', message: '' }
          : currentStatus,
      )
    }, 7_000)

    return () => window.clearTimeout(timeoutId)
  }, [status.type])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submissionInProgress.current) return

    const form = event.currentTarget
    const nameInput = form.elements.name
    const emailInput = form.elements.email
    const phoneInput = form.elements.phone
    const email = emailInput.value.trim()
    const phone = phoneInput.value.trim()
    const name = nameInput.value.trim()

    nameInput.setCustomValidity(
      name.length < 2 ? 'Please enter your name using at least 2 characters.' : '',
    )
    if (!nameInput.reportValidity()) {
      return
    }

    const phoneDigits = phone.replace(/\D/g, '')
    phoneInput.setCustomValidity(
      !/^\+?[0-9][0-9\s().-]{5,19}$/.test(phone) ||
        phoneDigits.length < 7 ||
        phoneDigits.length > 15
        ? 'Enter a phone number containing 7 to 15 digits.'
        : '',
    )
    if (!phoneInput.reportValidity()) {
      return
    }

    const emailValidationError = getEmailDomainError(email)
    setEmailError(emailValidationError)
    emailInput.setCustomValidity(emailValidationError)
    if (!emailInput.reportValidity()) {
      return
    }

    if (!selectedService) {
      setServiceMenuOpen(true)
      setStatus({ type: 'error', message: 'Please choose a service for your inquiry.' })
      return
    }

    if (honeypotValue.trim()) {
      setStatus({
        type: 'error',
        message: 'Your enquiry could not be sent. Please try again or contact us on WhatsApp.',
      })
      return
    }

    if (
      !emailJsServiceId ||
      !emailJsTemplateId ||
      !emailJsPublicKey ||
      [emailJsServiceId, emailJsTemplateId, emailJsPublicKey].some((value) =>
        value.startsWith('YOUR_'),
      )
    ) {
      setStatus({
        type: 'error',
        message: 'Email is not configured yet. Please contact us on WhatsApp.',
      })
      return
    }

    const templateParams = {
      name,
      email,
      phone,
      service: selectedService,
      project_details: form.elements.description.value.trim() || 'Not provided',
    }

    submissionInProgress.current = true
    setIsSubmitting(true)
    setStatus({ type: 'pending', message: 'Sending your enquiry…' })

    try {
      const response = await emailjs.send(emailJsServiceId, emailJsTemplateId, templateParams, {
        publicKey: emailJsPublicKey,
      })
      if (response.status !== 200) {
        throw new Error('EmailJS did not confirm the submission.')
      }

      form.reset()
      setSelectedService('')
      setHoneypotValue('')
      setStatus({
        type: 'success',
        message: 'Thank you! Your enquiry was submitted successfully. Our team will be in touch shortly.',
      })
    } catch (error) {
      console.error('Unable to send project enquiry through EmailJS:', error)
      setStatus({
        type: 'error',
        message: 'Your enquiry was not sent. Please try again or connect with us on WhatsApp.',
      })
    } finally {
      submissionInProgress.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        className="contact-form-honeypot"
        type="text"
        name="contact_form_reference"
        value={honeypotValue}
        onChange={(event) => setHoneypotValue(event.currentTarget.value)}
        autoComplete="new-password"
        readOnly
        tabIndex={-1}
        aria-hidden="true"
      />
      <div className="contact-form-heading">
        <h3>Let&apos;s Discuss Your Project</h3>
      </div>
      <div className="field-row two-up">
        <label>
          <span>Name <span aria-hidden="true">*</span></span>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            onInput={(event) => event.currentTarget.setCustomValidity('')}
            onInvalid={(event) => {
              if (event.currentTarget.validity.valueMissing) {
                event.currentTarget.setCustomValidity('Please enter your name.')
              }
            }}
          />
        </label>
        <label>
          <span>Email <span aria-hidden="true">*</span></span>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={emailError ? 'true' : 'false'}
            aria-describedby={emailError ? 'email-validation-error' : undefined}
            onBlur={(event) => {
              setEmailError(getEmailDomainError(event.currentTarget.value))
            }}
            onInvalid={(event) => {
              const message = event.currentTarget.validity.customError
                ? event.currentTarget.validationMessage
                : event.currentTarget.validity.valueMissing
                  ? 'Please enter your email address.'
                  : 'Please enter a valid email address.'
              event.currentTarget.setCustomValidity(message)
              setEmailError(message)
            }}
            onInput={(event) => {
              event.currentTarget.setCustomValidity('')
              setEmailError('')
            }}
          />
          {emailError ? (
            <span id="email-validation-error" className="email-validation-error" role="alert">
              {emailError}
            </span>
          ) : null}
        </label>
      </div>

      <div className="field-row two-up">
        <label>
          <span>Phone Number <span aria-hidden="true">*</span></span>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your contact number"
            autoComplete="tel"
            inputMode="tel"
            title="Enter a phone number with 7 to 15 digits."
            maxLength={20}
            required
            onInput={(event) => event.currentTarget.setCustomValidity('')}
          />
        </label>
        <div className="contact-service-field">
          <span id="service-select-label">Service Interested In <span aria-hidden="true">*</span></span>
          <input type="hidden" name="service" value={selectedService} />
          <div
            className="service-select"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setServiceMenuOpen(false)
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setServiceMenuOpen(false)
              if (event.key === 'ArrowDown') setServiceMenuOpen(true)
            }}
          >
            <button
              type="button"
              className={`service-select-trigger ${serviceMenuOpen ? 'is-open' : ''}`}
              role="combobox"
              aria-labelledby="service-select-label"
              aria-expanded={serviceMenuOpen}
              aria-controls="service-options"
              aria-haspopup="listbox"
              aria-required="true"
              onClick={() => setServiceMenuOpen((isOpen) => !isOpen)}
            >
              <span className={selectedService ? 'selected-value' : 'select-placeholder'}>
                {selectedService || 'Choose a service'}
              </span>
              <ChevronDown size={18} />
            </button>
            <AnimatePresence>
              {serviceMenuOpen ? (
                <motion.div
                  id="service-options"
                  className="service-select-options"
                  role="listbox"
                  aria-labelledby="service-select-label"
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  {serviceOptions.map((service) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected={selectedService === service}
                      className="service-select-option"
                      key={service}
                      onClick={() => {
                        setSelectedService(service)
                        setServiceMenuOpen(false)
                        setStatus({ type: 'idle', message: '' })
                      }}
                    >
                      <span>{service}</span>
                      {selectedService === service ? <Check size={16} /> : null}
                    </button>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <label>
        <span>Project Details <span className="optional-label">(Optional)</span></span>
        <textarea
          name="description"
          rows="5"
          placeholder="Tell us about your project, requirements, quantity, preferred timeline or any specific ideas you have in mind."
          maxLength={3000}
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? 'Sending enquiry…' : 'Send Enquiry →'}
        </button>
        <a
          href={contactWhatsappUrl}
          className="secondary-button"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp Us
        </a>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {status.message ? (
          <motion.div
            key={status.type}
            className={`form-status ${status.type}`}
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live={status.type === 'error' ? 'assertive' : 'polite'}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <span className="form-status-icon">
              {status.type === 'success' ? (
                <CheckCircle2 size={21} />
              ) : status.type === 'error' ? (
                <AlertCircle size={21} />
              ) : (
                <LoaderCircle className="status-spinner" size={21} />
              )}
            </span>
            <span className="form-status-content">
              <span>{status.message}</span>
              {status.type === 'error' ? (
                <a
                  className="form-status-whatsapp"
                  href={contactWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with us on WhatsApp
                </a>
              ) : null}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <p className="form-note">
        Your details are safe with us. We&apos;ll get in touch to understand your requirements and
        discuss the next steps.
      </p>
    </form>
  )
}
