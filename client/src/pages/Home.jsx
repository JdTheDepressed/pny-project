import { Link } from 'react-router-dom'

function Icon({ children }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const paths = [
  {
    title: '1 Year Professional Diploma Programs',
    text: 'Career track learning in software, web, design and marketing, with AI tools and portfolio projects.',
    color: 'green',
    icon: (
      <Icon>
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </Icon>
    ),
  },
  {
    title: '6 Months Certified Courses',
    text: 'Six months in one field with mentor feedback, such as MERN development or data science.',
    color: 'blue',
    icon: (
      <Icon>
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
  {
    title: '2 to 3 Months Certified Courses',
    text: 'Short certifications that add one job-ready skill quickly, such as SEO or graphic design.',
    color: 'purple',
    icon: (
      <Icon>
        <line x1="10" x2="14" y1="2" y2="2" />
        <line x1="12" x2="15" y1="14" y2="11" />
        <circle cx="12" cy="14" r="8" />
      </Icon>
    ),
  },
  {
    title: 'Professional Bootcamps',
    text: 'Intensive bootcamps where you build and ship real projects under industry-style deadlines.',
    color: 'red',
    icon: (
      <Icon>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </Icon>
    ),
  },
]

const categories = [
  { title: 'Graphic Designing', image: '/images/design.jpg', text: 'Photoshop, Illustrator and AI tools. Build a portfolio for agency and freelance work.' },
  { title: 'Development', image: '/images/development.jpg', text: 'HTML, JavaScript, React, Node.js and PHP with AI coding assistants.' },
  { title: 'Digital Marketing', image: '/images/marketing.jpg', text: 'SEO, Google Ads, Meta ads and social media marketing.' },
  { title: 'Cyber Security', image: '/images/security.jpg', text: 'Network administration, ethical hacking and threat defence.' },
  { title: 'Ecommerce', image: '/images/ecommerce.jpg', text: 'Set up and grow online stores on Shopify, Daraz and Amazon.' },
  { title: 'IT and Software', image: '/images/software.jpg', text: 'Office productivity, data analysis and IT support skills.' },
]

const stats = [
  { number: '100K+', label: 'Alumni' },
  { number: '100+', label: 'Programs' },
  { number: '300+', label: 'Instructors' },
  { number: '7', label: 'Branches' },
]

const reasons = [
  'Income generating skills',
  'Real project work during training',
  'Internship and job opportunities',
  'On campus and online classes',
  'Experienced industry instructors',
  'Recorded lectures',
]

function Home() {
  return (
    <>
      <section className="hero-new">
  <div className="hero-left">
    <p className="hero-tag">Admissions open every month</p>
    <h1>TechNest: IT and AI Training Institute in Pakistan</h1>
    <p className="hero-desc">
      TechNest is an IT training institute with 100+ certified courses in
      development, marketing, design, cybersecurity and AI. Every course
      is taught with AI tools built in and ends with a real project.
    </p>
    <div className="hero-buttons">
      <Link to="/enroll" className="btn btn-dark">Enroll Now →</Link>
      <Link to="/courses" className="btn btn-light">Explore Courses</Link>
    </div>
    <div className="hero-points">
      <span>✔ Courses taught with AI tools</span>
      <span>✔ Portfolio-ready projects</span>
    </div>
  </div>

  <div className="hero-image-frame">
    <img
      src="/images/hero.jpg"
      alt="TechNest students"
      onError={(e) => (e.target.style.display = 'none')}
    />
  </div>
</section>

      <section className="paths-section">
  <h2 className="paths-title">Learning Paths with AI Built In</h2>
  <p className="paths-sub">
    Choose a track that fits your goals and schedule. From one year
    diplomas to short bootcamps, each path teaches skills employers hire for.
  </p>

  <div className="paths-grid">
    {paths.map((p, i) => (
      <div className="path-card" key={i}>
        <div className={'path-icon ' + p.color}>{p.icon}</div>
        <div>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      </div>
    ))}
  </div>
</section>

      <section className="section gray">
        <h2 className="section-title">Top IT and AI Course Categories</h2>
        <p className="section-sub">Pick the category that matches your career goal.</p>
        <div className="grid grid-3">
          {categories.map((c, i) => (
  <div className="card card-image" key={i}>
    <img src={c.image} alt={c.title} />
    <div className="card-body">
      <h3>{c.title}</h3>
      <p>{c.text}</p>
      <Link to="/courses" className="card-link">Discover Courses →</Link>
    </div>
  </div>
))}
        </div>
      </section>

      <section className="stats">
        {stats.map((s, i) => (
          <div key={i}>
            <h2>{s.number}</h2>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

      <section className="why-section">
  <span className="pill">Why Choose Us</span>
  <h2 className="why-title">Skills that pay, taught the way employers use them</h2>

  <div className="why-grid">
    {reasons.map((r, i) => (
      <div className="why-card" key={i}>
        <span className="why-check">✓</span>
        <span>{r}</span>
      </div>
    ))}
  </div>
</section>
<hr />
<section className="office-section">
  <div className="office-text">
    <span className="office-tag">Head Office</span>
    <h2>Visit Our Head Office in Lahore</h2>
    <p className="office-address">Wahdat Road, Lahore, Pakistan</p>
    <p><strong>Phone (UAN):</strong> 0300-0000000</p>
    <p><strong>WhatsApp:</strong> 0332-0401924</p>
    <a
      href="https://www.google.com/maps?q=31.494646,74.2632959"
      target="_blank"
      rel="noreferrer"
      className="btn btn-dark"
    >
      Open in Maps
    </a>
  </div>

  <div className="office-map">
    <iframe
      title="TechNest head office location"
      src="https://www.google.com/maps?q=31.494646,74.2632959&z=17&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    ></iframe>
  </div>
</section>




    </>
  )
}

export default Home