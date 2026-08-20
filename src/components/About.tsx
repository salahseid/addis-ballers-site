import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const milestones = [
  { 
    year: '2014 G.C.', 
    title: 'CLUB FOUNDED', 
    desc: 'Addis Ballers was founded in 2006 E.C. in Addis Ababa, Ethiopia, by Hadush Geretsadik Negash.' 
  },
  { 
    year: '2018 G.C.', 
    title: 'FIRST LEAGUE', 
    desc: 'Entered our first city league. A valuable learning experience for the team.' 
  },
  { 
    year: '2025 G.C.', 
    title: 'CITY COMPETITION', 
    desc: 'Competed in the Addis Ababa Open Championship. The roster grew to 40+ players.' 
  },
  { 
    year: '2026 G.C.', 
    title: 'TEAM SUCCESS', 
    desc: 'Our B division boys team placed 2nd and C division girls 3rd in AABF competition — a proud moment for the club.' 
  },
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-28" style={{ backgroundColor: '#0c0c10' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Marquee banner */}
        <div className="overflow-hidden mb-20 py-3 border-y" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="animate-marquee flex whitespace-nowrap gap-12" style={{ width: 'max-content' }}>
            {Array(8).fill(null).map((_, i) => (
              <span key={i} style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.2em', color: i % 2 === 0 ? '#f97316' : 'rgba(255,255,255,0.15)', textTransform: 'uppercase' }}>
                ADDIS BALLERS · BASKETBALL TEAM · EST 2006 ·&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="flex items-start gap-12 mb-20 flex-wrap">
          <div className="flex-1 min-w-64">
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: '#f97316' }} />
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f97316' }}>OUR JOURNEY</span>
            </div>
            <h2 className="reveal delay-100" style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 0.92, textTransform: 'uppercase', color: '#f0ede8', margin: 0 }}>
              FROM THE<br />STREETS OF<br />ADDIS
            </h2>
          </div>
          <div className="flex-1 min-w-64 pt-4">
            <p className="reveal delay-200" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '1rem', lineHeight: 1.8, color: '#a09e9a' }}>
              Addis Ballers Basketball Team was born in the heart of Addis Ababa. We believe basketball builds character, discipline, and community — and that the court is for everyone.
            </p>
            <p className="reveal delay-300 mt-4" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '1rem', lineHeight: 1.8, color: '#7a7870' }}>
              Our coaching staff includes experienced players committed to developing the next generation — on and off the court.
            </p>
          </div>
        </div>

        {/* Two columns with 3D Effects */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* 3D Image Box */}
          <motion.div 
            whileHover={{ rotateY: -5, rotateX: 5, scale: 1.02, boxShadow: '0 30px 60px rgba(249,115,22,0.3)' }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="reveal-left relative overflow-hidden group"
            style={{ borderRadius: '2px', transformStyle: 'preserve-3d', perspective: '1000px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=700&h=520&fit=crop&auto=format"
              alt="Team huddle before a game"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ height: '420px', filter: 'brightness(0.8)' }}
            />
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: '#f97316' }} />
            <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: 'linear-gradient(to top, rgba(12,12,16,0.95) 0%, transparent 100%)' }}>
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.18em', color: '#f97316' }}>ADDIS BALLERS · 2026 AABF COMPETITION</span>
            </div>
          </motion.div>

          {/* 3D Timeline */}
          <div className="reveal-right flex flex-col">
            {milestones.map((m, i) => (
              <motion.div 
                key={m.year} 
                className="flex gap-6 pb-8 relative group cursor-default"
                whileHover={{ x: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: i === milestones.length - 1 ? '#f97316' : '#1e1e28',
                      border: '1px solid',
                      borderColor: i === milestones.length - 1 ? '#f97316' : 'rgba(255,255,255,0.08)',
                      boxShadow: i === milestones.length - 1 ? '0 0 20px rgba(249,115,22,0.4)' : 'none',
                    }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: i === milestones.length - 1 ? '#0c0c10' : '#f97316' }} />
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 mt-2" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />}
                </div>
                <div className="pt-1.5">
                  <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.22em', color: '#f97316' }}>{m.year}</div>
                  <div className="mt-1" style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '1.2rem', color: '#f0ede8', textTransform: 'uppercase' }}>{m.title}</div>
                  <p className="mt-1" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.88rem', lineHeight: 1.65, color: '#7a7870' }}>{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}