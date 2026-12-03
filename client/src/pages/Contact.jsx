import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'

function Icon({ children }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const infoItems = [
  {
    label: 'Address',
    value: 'Wahdat Road, Lahore, Pakistan',
    icon: (
      <Icon>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </Icon>
    ),
  },
  {
    label: 'Contact',
    value: ' +92 332 0401924',
    href: 'tel:+920300000000',
    icon: (
      <Icon>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </Icon>
    ),
  },
  {
    label: 'WhatsApp',
    value: '0332-0401924',
    href: 'https://wa.me/923320401924',
    icon: (
      <Icon>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </Icon>
    ),
  },
  {
    label: 'Email',
    value: 'alhamdullilahx63@gmail.com',
    href: 'mailto:alhamdullilahx63@gmail.com',
    icon: (
      <Icon>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </Icon>
    ),
  },
  {
    label: 'Working Hours',
    value: 'Mon - Sat, 9am to 6pm',
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </Icon>
    ),
  },
]

function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: params.get('subject') || '',
    message: '',
  })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('')
    setSending(true)

    try {
      await axios.post('/api/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (err) {
      setStatus('error')
    }

    setSending(false)
  }

  return (
    <section className="contact-section">
      <div className="courses-head">
        <span className="pill">Contact Us</span>
        <h2 className="courses-title">We would love to hear from you</h2>
        <p className="courses-sub">
          Questions about a course, fees or admissions? Send us a message
          and our team will get back to you.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info-card">
          <div className="contact-logo">
            <img src="/images/logo.png" alt="TechNest Training Institute" />
          </div>

          <h3>Get in touch</h3>

          <div className="info-list">
            {infoItems.map((item) => {
              const content = (
                <>
                  <span className="info-icon">{item.icon}</span>
                  <span>
                    <small>{item.label}</small>
                    <strong>{item.value}</strong>
                  </span>
                </>
              )

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="info-row"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="info-row">
                  {content}
                </div>
              )
            })}
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <h3>Send us a message</h3>

          <div className="form-two">
            <input name="name" placeholder="Your name *" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Your email *" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-two">
            <input name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} />
            <input name="subject" placeholder="Subject *" value={form.subject} onChange={handleChange} required />
          </div>
          <textarea name="message" rows="6" placeholder="Your message *" value={form.message} onChange={handleChange} required />

          <button type="submit" className="btn btn-orange" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && <p className="msg-success">Message sent. We will contact you soon.</p>}
          {status === 'error' && <p className="error">Something went wrong. Try again.</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact