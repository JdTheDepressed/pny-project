const branches = [
  { name: 'Head Office', city: 'Lahore', address: 'Office 1, Level 14, Tech Park, Ferozepur Road', phone: '0300-0000001' },
  { name: 'Iqbal Town Branch', city: 'Lahore', address: 'Block B, Allama Iqbal Town', phone: '0300-0000002' },
  { name: 'Shalimar Branch', city: 'Lahore', address: 'Shalimar Town, near main road', phone: '0300-0000003' },
  { name: 'Rawalpindi Branch', city: 'Rawalpindi', address: 'Satellite Town, 6th Road', phone: '0300-0000004' },
  { name: 'Multan Branch', city: 'Multan', address: 'Model Town, Main Boulevard', phone: '0300-0000005' },
  { name: 'Sargodha Branch', city: 'Sargodha', address: 'Near Zafar Ullah Chowk', phone: '0300-0000006' },
]

function Branches() {
  return (
    <>
      <section className="page-banner">
        <h1>Our Branches</h1>
        <p>Study at the campus nearest to you or join online.</p>
      </section>

      <section className="section">
        <div className="grid grid-3">
          {branches.map((b, i) => (
            <div className="card" key={i}>
              <span className="badge">{b.city}</span>
              <h3>{b.name}</h3>
              <p>{b.address}</p>
              <p className="course-meta">{b.phone}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Branches