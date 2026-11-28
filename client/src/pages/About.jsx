function About() {
  return (
    <>
      <section className="page-banner">
        <h1>About Us</h1>
        <p>Training skills that employers hire for.</p>
      </section>

      <section className="section">
        <div className="about-grid">
          <div>
            <h2 className="left-title">Who We Are</h2>
            <p className="about-text">
              TechNest Institute is an IT and AI training institute with
              100+ courses in development, design, marketing, cybersecurity
              and more. Every course includes real projects, mentor
              feedback and career support.
            </p>
            <p className="about-text">
              Classes run on campus and online, with recorded lectures so
              you never miss a lesson.
            </p>
          </div>
          <div className="about-box">
            <h3>Our Mission</h3>
            <p>
              Give students practical, job-ready skills and help them start
              a career or freelance business.
            </p>
          </div>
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