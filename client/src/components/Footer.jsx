import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/images/logo.png" alt="TechNest Training Institute" />
          </Link>
          <p>
            TechNest Institute is an IT and AI training institute in
            Pakistan, with 100+ certified courses in development, design,
            marketing and cybersecurity. Every course is taught with AI
            tools and ends with a real portfolio project, so you finish
            with skills employers and clients pay for.
          </p>
          <div className="footer-badges">
            <span>100+ Courses</span>
            <span>7 Branches</span>
            <span>100K+ Alumni</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/branches">Branches</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/enroll">Enroll Now</Link>
        </div>

        <div className="footer-col">
          <h4>Top Categories</h4>
          <Link to="/courses">Graphic Designing</Link>
          <Link to="/courses">Development</Link>
          <Link to="/courses">Digital Marketing</Link>
          <Link to="/courses">Cyber Security</Link>
          <Link to="/courses">Ecommerce</Link>
          <Link to="/courses">IT and Software</Link>
        </div>

        <div className="footer-col">
          <h4>Head Office</h4>
          <p className="footer-text">Wahdat Road, Lahore, Pakistan</p>
          <a href="tel:+920300000000"> For call: +92 332 0401924</a>
          <a href="https://wa.me/923320401924" target="_blank" rel="noreferrer">
            WhatsApp: 0332-0401924
          </a>
          <a href="mailto:alhamdullilahx63@gmail.com">alhamdullilahx63@gmail.com</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TechNest Institute. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer