import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function Courses() {
  const [courses, setCourses] = useState([])
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get('/api/courses')
      .then((res) => {
        setCourses(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load courses')
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(courses.map((c) => c.category))]

  const shown =
    category === 'All' ? courses : courses.filter((c) => c.category === category)

  return (
    <section className="courses-section">
      <div className="courses-head">
        <span className="pill">Our Courses</span>
        <h2 className="courses-title">Choose a course and start learning today</h2>
        <p className="courses-sub">
          Practical, project-based courses taught with AI tools, from short
          certifications to six month programs.
        </p>
      </div>

      <div className="course-filters">
        {categories.map((c) => (
          <button
            key={c}
            className={category === c ? 'chip active' : 'chip'}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && <p className="center-text">Loading courses...</p>}
      {error && <p className="center-text error">{error}</p>}

      <div className="courses-grid">
        {shown.map((c, i) => (
          <div
            className="course-card"
            key={c._id}
            style={{ animationDelay: Math.min(i, 8) * 0.05 + 's' }}
          >
            <span className="badge">{c.category}</span>
            <h3>{c.title}</h3>
            <p className="course-desc">{c.description}</p>

            <div className="course-info">
              <span>{c.duration}</span>
              <span>{c.level}</span>
            </div>

            <div className="course-bottom">
              <span className="course-fee">Rs. {c.fee.toLocaleString()}</span>
              <Link
                to={'/enroll?course=' + encodeURIComponent(c.title)}
                className="btn btn-orange btn-sm"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Courses