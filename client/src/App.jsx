import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Branches from './pages/Branches'
import Contact from './pages/Contact'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Enroll from './pages/Enroll'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/about" element={<About />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App