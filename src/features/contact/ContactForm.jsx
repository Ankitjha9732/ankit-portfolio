import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { profile } from '../../data/profile'

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).'
  }
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error')
      setStatusMessage(
        `Email service is not configured yet. Please email me directly at ${profile.email}.`,
      )
      return
    }

    setStatus('submitting')
    setStatusMessage('Sending your message...')

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          message: values.message.trim(),
        },
        { publicKey },
      )
      setStatus('success')
      setStatusMessage('Message sent. Thank you for reaching out.')
      setValues(INITIAL_VALUES)
    } catch {
      setStatus('error')
      setStatusMessage(
        `Could not send message right now. You can email me directly at ${profile.email}.`,
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-md border border-border bg-surface p-5 sm:p-6 md:p-8">
      <div>
        <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-text">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          placeholder="Your name"
          className="mt-2 min-h-[44px] w-full rounded-sm border border-border bg-bg px-3.5 py-2.5 text-base text-text placeholder:text-muted focus:border-accent focus:outline-none sm:text-sm"
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1.5 font-mono text-xs text-accent">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-text">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          placeholder="you@example.com"
          className="mt-2 min-h-[44px] w-full rounded-sm border border-border bg-bg px-3.5 py-2.5 text-base text-text placeholder:text-muted focus:border-accent focus:outline-none sm:text-sm"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1.5 font-mono text-xs text-accent">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-wider text-text">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell me about the role or project..."
          className="mt-2 w-full rounded-sm border border-border bg-bg px-3.5 py-2.5 text-base text-text placeholder:text-muted focus:border-accent focus:outline-none sm:text-sm"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 font-mono text-xs text-accent">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90 active:opacity-90 disabled:opacity-50"
        >
          {status === 'submitting' ? 'Sending...' : 'Send message'}
        </button>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted hover:text-text active:text-text"
        >
          Or email directly
        </a>
      </div>

      <div aria-live="polite" className="min-h-[20px]">
        {statusMessage && (
          <p
            className={`font-mono text-xs ${
              status === 'success' ? 'text-accent' : 'text-muted'
            }`}
          >
            {statusMessage}
          </p>
        )}
      </div>
    </form>
  )
}
