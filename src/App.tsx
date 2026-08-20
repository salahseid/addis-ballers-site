import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Schedule from './components/Schedule'
import Register from './components/Register'
import Posts from './components/Posts'  // ✅ NEW IMPORT
import Footer from './components/Footer'
import TelegramButton from './components/TelegramButton'

export default function App() {
  return (
    <div style={{ backgroundColor: '#0c0c10', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Schedule />
      <Register />
      <Posts />  {/* ✅ ADDED HERE */}
      <Footer />
      <TelegramButton />
    </div>
  )
}