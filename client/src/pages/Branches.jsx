
import { Link } from 'react-router-dom'

const branches = [
  { name: 'Head Office', city: 'Lahore', address: 'Office 1, Level 14, Tech Park, Ferozepur Road', phone: '0300-0000001' },
  { name: 'Iqbal Town Branch', city: 'Lahore', address: 'Block B, Allama Iqbal Town', phone: '0300-0000002' },
  { name: 'Shalimar Branch', city: 'Lahore', address: 'Shalimar Town, near main road', phone: '0300-0000003' },
  { name: 'Rawalpindi Branch', city: 'Rawalpindi', address: 'Satellite Town, 6th Road', phone: '0300-0000004' },
  { name: 'Multan Branch', city: 'Multan', address: 'Model Town, Main Boulevard', phone: '0300-0000005' },
  { name: 'Sargodha Branch', city: 'Sargodha', address: 'Near Zafar Ullah Chowk', phone: '0300-0000006' },
]

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function Branches() {
  return (
    <>
      <section className="page-banner">
        <h1>Our Branches</h1>
        <p>Study at the campus nearest to you or join online.</p>
      </section>

      <section className="branches-section">
        <div className="branches-grid">
          {branches.map((b, i) => (
            <div
              className="branch-card"
              key={i}
              style={{ animationDelay: i * 0.07 + 's' }}
            >
              <span className="badge">{b.city}</span>
              <h3>{b.name}</h3>

              <p className="branch-line">
                <PinIcon />
                <span>{b.address}</span>
              </p>
              <p className="branch-line">
                <PhoneIcon />
                <span>{b.phone}</span>
              </p>

              <div className="branch-actions">
  <Link
    to={'/contact?subject=' + encodeURIComponent('Book a session at ' + b.name)}
    className="btn btn-orange btn-sm"
  >
    Book a Session
  </Link>
  
</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Branches