import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

function Enroll() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: '',
    course: '',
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
    <section className="section">
      <h2 className="section-title">Enroll Now</h2>
      <p className="section-sub">Pick a course and our team will contact you.</p>

      <form className="contact-form enroll-box" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name *" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email *" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone number *" value={form.phone} onChange={handleChange} required />

        <select name="course" value={form.course} onChange={handleChange} required>
          <option value="">Select a course *</option>
          {courses.map((c) => (
            <option key={c._id} value={c.title}>
              {c.title} ({c.duration})
            </option>
          ))}
        </select>

        <textarea name="note" rows="3" placeholder="Anything we should know? (optional)" value={form.note} onChange={handleChange} />

        <button type="submit" className="btn btn-orange" disabled={sending}>
          {sending ? 'Sending...' : 'Submit Enrollment'}
        </button>

        {status === 'success' && <p className="msg-success">Enrollment received. We will contact you soon.</p>}
        {status === 'error' && <p className="error">Something went wrong. Try again.</p>}
      </form>
    </section>
  )
}

export default Enroll