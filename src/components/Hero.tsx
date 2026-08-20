import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import addisLogo from '../imports/addis_ballers.jpg'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Mouse Tilt Logic
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-300, 300], [10, -10]), { damping: 20, stiffness: 100 })
  const rotateY = useSpring(useTransform(x, [-300, 300], [-10, 10]), { damping: 20, stiffness: 100 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section ref={containerRef} onMouseMove={handleMouseMove} className="relative min-h-screen flex items-center overflow-hidden bg-[#0c0c10]" style={{ paddingTop: '64px' }}>
      
      {/* Glowing Embers */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-[#f97316] animate-float" style={{
            width: Math.random() * 6 + 2 + 'px', height: Math.random() * 6 + 2 + 'px',
            left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
            animationDuration: Math.random() * 5 + 3 + 's', animationDelay: Math.random() * 5 + 's',
            opacity: Math.random() * 0.5 + 0.1, boxShadow: '0 0 15px #f97316'
          }} />
        ))}
      </div>

      {/* 3D Logo Area */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 w-[480px] h-[480px] hidden lg:flex flex-col items-center justify-center z-10">
        
        {/* Pulsing Glow */}
        <motion.div className="absolute inset-0 rounded-full blur-[100px]" animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.5) 0%, transparent 70%)' }} />
        
        {/* The Logo Button */}
        <motion.button
          whileTap={{ rotateZ: 360, scale: 0.9, transition: { duration: 0.8, ease: "easeInOut" } }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", width: '300px', height: '300px', borderRadius: '50%', border: '3px solid rgba(249,115,22,0.6)', boxShadow: '0 0 60px rgba(249,115,22,0.4)', overflow: 'hidden', cursor: 'pointer', backgroundColor: '#fff' }}
          initial={{ opacity: 0, scale: 0.5, rotateZ: 30 }}
          animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.5, rotateZ: loaded ? 0 : 30 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          <img src={addisLogo} alt="Addis Ballers" className="w-full h-full object-cover pointer-events-none" />
        </motion.button>

        {/* Spinning Rings */}
        <div className="absolute inset-[-30px] rounded-full border border-[rgba(249,115,22,0.2)] animate-spin-slow" style={{ animationDuration: '20s' }} />
        <div className="absolute inset-[-50px] rounded-full border border-[rgba(249,115,22,0.1)] animate-spin-slow" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

        {/* ✅ NEW: EST. Date Under Logo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-8 text-center"
        >
          <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.3em', color: '#f97316', textShadow: '0 0 20px rgba(249,115,22,0.3)' }}>
            EST. 2014 G.C.
          </span>
        </motion.div>
      </div>

      {/* Text Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: loaded ? 1 : 0, x: loaded ? 0 : -30 }} transition={{ duration: 0.8 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 animate-flicker bg-[#f97316]" />
            <span className="text-[#f97316] text-[0.78rem] tracking-[0.28em] font-bold" style={{ fontFamily: 'Barlow Condensed' }}>ADDIS BALLERS · BASKETBALL TEAM</span>
          </motion.div>

          <div className="font-black uppercase leading-[0.9] text-[clamp(3.5rem,11vw,8.5rem)]" style={{ fontFamily: 'Barlow Condensed' }}>
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 50 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-[#f0ede8]">WE PLAY</motion.div>
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 50 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-[#f97316]" style={{ textShadow: '0 0 60px rgba(249,115,22,0.4)' }}>WITH</motion.div>
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 50 }} transition={{ duration: 0.6, delay: 0.6 }} className="text-[#f0ede8]">FIRE</motion.div>
          </div>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-8 max-w-md text-[#a09e9a] text-[1.05rem] leading-[1.7]" style={{ fontFamily: 'Barlow' }}>
            From the streets of Addis to championship glory — this is our story. Watch us grow, train, and compete.
          </motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.9 }} transition={{ duration: 0.6, delay: 1.1 }} className="mt-10 flex flex-wrap gap-4">
            <a href="#register" className="px-8 py-4 relative overflow-hidden group rounded-xl text-[#f97316] border border-[rgba(249,115,22,0.5)] bg-[rgba(249,115,22,0.2)] backdrop-blur font-black text-[1rem] tracking-[0.15em]" style={{ fontFamily: 'Barlow Condensed' }}>
              <span className="relative z-10 block group-hover:translate-x-1 transition-transform">JOIN THE TEAM →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#fb923c] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#about" className="px-8 py-4 rounded-xl border border-[rgba(255,255,255,0.2)] text-[#f0ede8] bg-[rgba(255,255,255,0.05)] backdrop-blur font-black text-[1rem] tracking-[0.15em] transition-all hover:border-[#f97316] hover:text-[#f97316] hover:shadow-[0_0_40px_rgba(249,115,22,0.3)]" style={{ fontFamily: 'Barlow Condensed' }}>
              OUR STORY
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: loaded ? 0.5 : 0 }} transition={{ duration: 1, delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#f97316] animate-[slide-up_1.5s_ease_infinite]" />
        <span className="text-[#f0ede8] text-[0.6rem] tracking-[0.22em] font-semibold" style={{ fontFamily: 'Barlow Condensed' }}>SCROLL</span>
      </motion.div>
    </section>
  )
}