import { type ChangeEvent, type FormEvent, useState } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { portfolioContent } from '../data/portfolio'

const FORM_SUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/rayanalansari.1@gmail.com'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

type FormDataState = {
  name: string
  email: string
  message: string
}

const initialFormData: FormDataState = {
  name: '',
  email: '',
  message: '',
}

export const ContactSection = () => {
  const { contact } = portfolioContent
  const [formData, setFormData] = useState<FormDataState>(initialFormData)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error')
      setFeedback('Please fill in your name, email, and message before sending.')
      return
    }

    setStatus('sending')
    setFeedback('')

    const payload = new FormData()
    payload.append('name', formData.name)
    payload.append('email', formData.email)
    payload.append('message', formData.message)
    payload.append('_subject', 'New message from portfolio')
    payload.append('_template', 'table')
    payload.append('_captcha', 'false')
    payload.append('_replyto', formData.email)

    try {
      await fetch(FORM_SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        mode: 'no-cors',
        body: payload,
      })

      setStatus('success')
      setFeedback(
        'Thanks! A verification email from FormSubmit has been sent to the address you entered. Once it is confirmed, the message will reach me.'
      )
      setFormData(initialFormData)
    } catch (error) {
      console.error('Contact form submission error:', error)
      setStatus('error')
      setFeedback(
        error instanceof Error
          ? `Something went wrong: ${error.message}`
          : 'Something went wrong. Please try again or contact me directly via email.'
      )
    }
  }

  const feedbackClassName =
    status === 'success'
      ? 'contact__feedback contact__feedback--success'
      : status === 'error'
      ? 'contact__feedback contact__feedback--error'
      : 'contact__feedback'

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" data-animate="contact">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Stay in Touch"
          title={contact.headline}
          id="contact-title"
          description={contact.description}
        />
        <div className="contact__content">
          <div className="contact__details">
            <h3>Contact Information</h3>
            <ul>
              <li>
                Email:{' '}
                <a href={`mailto:${contact.email}`} target="_blank" rel="noopener noreferrer">
                  {contact.email}
                </a>
              </li>
              {contact.phone && (
                <li>
                  Phone:{' '}
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} rel="noopener noreferrer">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.address && <li>Location: {contact.address}</li>}
            </ul>
            {contact.links.length > 0 && (
              <>
                <h3>Professional Links</h3>
                <ul>
                  {contact.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <form className="contact__form" noValidate onSubmit={handleSubmit}>
            <div className="form__field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
            <div className="form__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
            <div className="form__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="How can I help you?"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="button button--primary"
              disabled={status === 'sending'}
              aria-disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={feedbackClassName} aria-live="polite">
              {feedback || 'Tip: first-time submissions trigger a quick verification email from FormSubmit.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}


