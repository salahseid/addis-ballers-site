import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const games = [
  { date: 'Aug 25', day: 'FRI', opponent: 'Team Name 1', location: 'Home · Your Arena', time: '6:00 PM', type: 'League' },
  { date: 'Sep 2', day: 'SAT', opponent: 'Team Name 2', location: 'Away · Their Arena', time: '4:30 PM', type: 'League' },
  { date: 'Sep 9', day: 'SAT', opponent: 'Team Name 3', location: 'Home · Your Arena', time: '7:00 PM', type: 'Cup' },
  { date: 'Sep 16', day: 'SAT', opponent: 'Team Name 4', location: 'Away · Their Arena', time: '5:00 PM', type: 'League' },
  { date: 'Sep 23', day: 'SAT', opponent: 'Team Name 5', location: 'Home · Your Arena', time: '10:00 AM', type: 'Training' },
]

const typeColor: Record<string, string> = { League: '#f97316', Cup: '#facc15', Training: '#4ade80' }

export default function Schedule() {
  const ref = useReveal()

  return (
    <section id="schedule" className="py-28" style={{ backgroundColor: '#0c0c10' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="reveal flex items-center gap-3 mb-3">
            <div className="h-px w-8" style={{ backgroundColor: '#f97316' }} />
            <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f97316' }}>UPCOMING GAMES</span>
          </div>
          <h2 className="reveal delay-100" style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.92, textTransform: 'uppercase', color: '#f0ede8', margin: 0 }}>
            MATCH<br />SCHEDULE
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {games.map((g, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-6 px-6 py-5 group cursor-pointer transition-all duration-300"
              whileHover={{ 
                x: 15, 
                rotateY: -5,
                boxShadow: '0 10px 30px rgba(249,115,22,0.2)'
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ 
                backgroundColor: '#16161e', 
                borderRadius: '2px', 
                border: '1px solid rgba(255,255,255,0.04)',
                perspective: '1000px',
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="text-center flex-shrink-0 w-14">
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: '1.75rem', color: '#f0ede8', lineHeight: 1 }}>{g.date.split(' ')[1]}</div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a7870' }}>{g.date.split(' ')[0].toUpperCase()} · {g.day}</div>
              </div>
              <div className="w-px h-10 flex-shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }} />
              <div className="flex-1 min-w-0">
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '1.15rem', color: '#f0ede8', textTransform: 'uppercase' }}>{g.opponent}</div>
                <div className="mt-0.5" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.8rem', color: '#7a7870' }}>{g.location}</div>
              </div>
              <div className="flex-shrink-0 px-3 py-1" style={{ borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.03)', border: `1px solid ${typeColor[g.type]}33` }}>
                <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', color: typeColor[g.type] }}>{g.type.toUpperCase()}</span>
              </div>
              <div className="flex-shrink-0 text-right">
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', color: '#f0ede8' }}>{g.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}