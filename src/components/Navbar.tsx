import { useState, useEffect } from 'react'
// If you put your logo at src/imports/addis_ballers.jpg, it will load. 
// If not, it loads the temporary URL so you can see it!
import addisLogo from '../imports/addis_ballers.jpg'

const links = ['Home', 'About', 'Gallery', 'Schedule', 'Register', 'Posts', 'Admin']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300"
      style={{
        borderColor: scrolled ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.04)',
        backgroundColor: scrolled ? 'rgba(12,12,16,0.97)' : 'rgba(12,12,16,0.7)',
        backdropFilter: 'blur(16px)',
        boxShadow: scrolled ? '0 4px 40px rgba(249,115,22,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 group">
          <div
            className="relative overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
            style={{ width: 40, height: 40, borderRadius: '50%', border: '2px solid rgba(249,115,22,0.4)' }}
          >
            {/* 🛠️ FIX: Added onError fallback */}
            <img
              src={addisLogo}
              alt="Addis Ballers logo"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                // If local image fails, load a styled placeholder so it's not empty
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100/0c0c10/f97316?text=AB';
              }}
            />
          </div>
          <div>
            <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.06em', color: '#f0ede8', lineHeight: 1 }}>ADDIS BALLERS</div>
            <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.6rem', letterSpacing: '0.22em', color: '#f97316', lineHeight: 1 }}>BASKETBALL TEAM · EST. 2006</div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.14em', color: '#a09e9a', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f97316')}
              onMouseLeave={e => (e.currentTarget.style.color = '#a09e9a')}
            >
              {l.toUpperCase()}
            </a>
          ))}
          <a
            href="#register"
            className="px-5 py-2 transition-all duration-200"
            style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.14em', backgroundColor: '#f97316', color: '#0c0c10', borderRadius: '2px', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#fb923c'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#f97316'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            JOIN NOW
          </a>
        </div>

        {/* Mobile burger */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)}>
          <span className="block w-6 h-0.5 transition-all duration-300" style={{ backgroundColor: open ? '#f97316' : '#f0ede8', transform: open ? 'translateY(8px) rotate(45deg)' : '' }} />
          <span className="block w-6 h-0.5 transition-all duration-200" style={{ backgroundColor: '#f0ede8', opacity: open ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all duration-300" style={{ backgroundColor: open ? '#f97316' : '#f0ede8', transform: open ? 'translateY(-8px) rotate(-45deg)' : '' }} />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-4" style={{ borderColor: 'rgba(249,115,22,0.1)', backgroundColor: '#0c0c10' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '0.14em', color: '#f0ede8', textDecoration: 'none' }}>
              {l.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}