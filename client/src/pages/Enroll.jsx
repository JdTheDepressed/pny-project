import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const steps = [
  { title: 'Fill in the form', text: 'Choose your course and share your contact details.' },
  { title: 'We contact you', text: 'Our team calls to confirm your course, fees and batch timing.' },
  { title: 'Start learning', text: 'Join on campus or online and begin your first class.' },
]

function Enroll() {
  const { user } = useAuth()
  const [params] = useSearchParams()
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: '',
    course: params.get('course') || '',
    note: '',
  })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    axios.get('/api/courses').then((res) => setCourses(res.data))
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('')
    setSending(true)

    try {
      await axios.post('/api/enroll', form)
      setStatus('success')
      setForm({ ...form, phone: '', course: '', note: '' })
    } catch (err) {
      setStatus('error')
    }

    setSending(false)
  }

  return (
    <section className="contact-section">
      <div className="courses-head">
        <span className="pill">Enroll Now</span>
        <h2 className="courses-title">Start your journey with TechNest</h2>
        <p className="courses-sub">
          Pick a course and send your details. Our team will contact you to
          complete your admission.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info-card">
          <div className="contact-logo">
            <img src="/images/logo.png" alt="TechNest Training Institute" />
          </div>

          <h3>How it works</h3>

          <ol className="steps-list">
            {steps.map((s, i) => (
              <li key={i}>
                <span className="step-num">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <h3>Enrollment form</h3>

          <div className="form-two">
            <input name="name" placeholder="Full name *" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email *" value={form.email} onChange={handleChange} required />
          </div>

          <input name="phone" placeholder="Phone number *" value={form.phone} onChange={handleChange} required />

          <select name="course" value={form.course} onChange={handleChange} required>
            <option value="">Select a course *</option>
            {courses.map((c) => (
              <option key={c._id} value={c.title}>
                {c.title} ({c.duration})
              </option>
            ))}
          </select>

          <textarea name="note" rows="4" placeholder="Anything we should know? (optional)" value={form.note} onChange={handleChange} />

          <button type="submit" className="btn btn-orange" disabled={sending}>
            {sending ? 'Sending...' : 'Submit Enrollment'}
          </button>

          {status === 'success' && <p className="msg-success">Enrollment received. We will contact you soon.</p>}
          {status === 'error' && <p className="error">Something went wrong. Try again.</p>}
        </form>
      </div>
    </section>
  )
}

export default Enroll