import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { useState } from 'react'

const photos = [
  { src: '/images/team-1.jpg', alt: 'Team photo 2024' },
  { src: '/images/team-2.jpg', alt: 'Training session' },
  { src: '/images/team-3.jpg', alt: 'Game action' },
  { src: '/images/team-4.jpg', alt: 'Team celebration' },
  { src: '/images/team-5.jpg', alt: 'Practice drills' },
  { src: '/images/team-6.jpg', alt: 'Post-game huddle' },
]

export default function Gallery() {
  const ref = useReveal()
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-28" style={{ backgroundColor: '#0e0e14' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="reveal flex items-center gap-3 mb-3">
              <div className="h-px w-8" style={{ backgroundColor: '#f97316' }} />
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f97316' }}>MOMENTS</span>
            </div>
            <h2 className="reveal delay-100" style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.92, textTransform: 'uppercase', color: '#f0ede8', margin: 0 }}>
              LIFE IN<br />THE PAINT
            </h2>
          </div>
          <p className="reveal delay-200 max-w-xs" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.9rem', lineHeight: 1.7, color: '#7a7870' }}>
            Years of grind, sweat, celebrations, and brotherhood captured in every shot.
          </p>
        </div>

        {/* 3D Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              className="relative overflow-hidden cursor-pointer group"
              whileHover={{ 
                rotateY: 10, 
                rotateX: -5, 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(249,115,22,0.3)'
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ 
                borderRadius: '2px', 
                aspectRatio: '4/3',
                perspective: '1000px',
                transformStyle: 'preserve-3d'
              }}
              onClick={() => setLightbox(p.src)}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover transition-all duration-600"
                style={{ filter: 'brightness(0.75)' }}
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to top, rgba(249,115,22,0.3) 0%, transparent 60%)' }} />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.15em', color: '#f0ede8' }}>{p.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-8 cursor-pointer" style={{ backgroundColor: 'rgba(12,12,16,0.95)', backdropFilter: 'blur(12px)' }} onClick={() => setLightbox(null)}>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={lightbox}
              alt="Gallery photo"
              className="max-w-full max-h-full object-contain"
              style={{ borderRadius: '2px', boxShadow: '0 0 80px rgba(249,115,22,0.2)' }}
            />
            <button className="absolute top-6 right-6 flex items-center justify-center" style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', color: '#f0ede8', background: 'transparent', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => setLightbox(null)}>✕</button>
          </div>
        )}
      </div>
    </section>
  )
}