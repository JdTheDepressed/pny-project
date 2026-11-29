import { Link } from 'react-router-dom'

function Icon({ children, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const points = [
  {
    text: 'Industry-vetted curriculum',
    icon: (
      <Icon>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
  {
    text: 'Experienced instructors and mentor feedback',
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    text: 'Certificate on course completion',
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </Icon>
    ),
  },
]

const features = [
  {
    title: 'Expert Instructors',
    text: 'Trainers with real project experience guide you through every topic and review your work.',
    icon: (
      <Icon size={24}>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </Icon>
    ),
  },
  {
    title: 'Customized Learning',
    text: 'Courses that fit your level, whether you are starting from zero or upgrading your skills.',
    
    icon: (
      <Icon size={24}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </Icon>
    ),
  },
  {
    title: 'Interactive Learning',
    text: 'Hands-on classes with live exercises, so you practise each concept instead of only watching.',
    icon: (
      <Icon size={24}>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </Icon>
    ),
  },
  {
    title: 'Flexible Learning',
    text: 'Join on campus or online, and catch up on recorded lectures whenever it suits you.',
    icon: (
      <Icon size={24}>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" x2="9.01" y1="9" y2="9" />
        <line x1="15" x2="15.01" y1="9" y2="9" />
      </Icon>
    ),
  },
  {
    title: 'Career Support',
    text: 'Portfolio reviews and career guidance to help you start working or freelancing.',
    icon: (
      <Icon size={24}>
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" x2="4" y1="22" y2="15" />
      </Icon>
    ),
  },
  {
    title: 'Industry-Relevant Content',
    text: 'Lessons built around the tools and methods companies use today, including AI tools.',
    icon: (
      <Icon size={24}>
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
      </Icon>
    ),
  },
]


function About() {
  return (
    <>
      <section className="page-banner banner-lg">
        <h1>About Us</h1>
        <p>Training skills that employers hire for.</p>
      </section>




      <section className="who-section">
        <div className="who-grid">
          <div className="who-text">
            <h2>Who we are</h2>
            <h3>TechNest: a practical IT and AI training institute in Lahore</h3>
            <p>
              TechNest offers professional diplomas and short courses for
              students and working professionals who want to build a career
              in tech. With experienced instructors, real projects and
              classes on campus and online, we help you turn new skills
              into real work.
            </p>

            <ul className="who-points">
              {points.map((p, i) => (
                <li key={i}>
                  <span className="who-icon">{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>

            <Link to="/courses" className="btn btn-dark">Explore Programs →</Link>
          </div>

          <div className="who-frame-outer">
            <div className="who-frame-inner">
              <div className="who-photo">
                <img
                  src="/images/about.jpg"
                  alt="TechNest students"
                  onError={(e) => (e.target.style.display = 'none')}
                />
                <span className="who-badge">
                  <Icon>
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </Icon>
                  Certified Training
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
  <h2 className="features-title">Built Around Your Growth</h2>
  <p className="features-sub">
    Everything at TechNest is designed to take you from learning a skill
    to using it in real work.
  </p>

  <div className="features-grid">
    {features.map((f, i) => (
      <div
        className={f.featured ? 'feature-card featured' : 'feature-card'}
        key={i}
        style={{ animationDelay: i * 0.07 + 's' }}
      >
        <span className="feature-icon">{f.icon}</span>
        <h3>{f.title}</h3>
        <p>{f.text}</p>
      </div>
    ))}
  </div>
</section>

      <section className="stats">
        <div><h2>100K+</h2><p>Alumni</p></div>
        <div><h2>100+</h2><p>Programs</p></div>
        <div><h2>300+</h2><p>Instructors</p></div>
        <div><h2>7</h2><p>Branches</p></div>
      </section>
    </>
  )
}

export default About