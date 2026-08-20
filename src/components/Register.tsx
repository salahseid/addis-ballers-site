import { motion } from 'framer-motion'
import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { supabase } from '../supabaseClient' // ✅ Connects to your DB

type Role = 'player' | 'beginner' | ''

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 18px',
  backgroundColor: 'rgba(26, 26, 34, 0.6)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '12px',
  color: '#f0ede8',
  fontFamily: 'Barlow',
  fontSize: '0.95rem',
  outline: 'none',
  transition: 'all 0.3s',
}

export default function Register() {
  const ref = useReveal()
  const [role, setRole] = useState<Role>('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    age: '', 
    position: '', 
    message: '' 
  })

  // ✅ THIS FUNCTION SENDS DATA TO YOUR SUPABASE TABLE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase
        .from('registrations')
        .insert([
          {
            full_name: form.name,
            age: parseInt(form.age),
            email: form.email,
            phone: form.phone,
            position: form.position || null,
            message: form.message,
            role: role,
            approved: false // Default to false so you can approve them later
          }
        ])

      if (error) {
        console.error("Supabase Error:", error)
        alert("There was an error submitting the form. Check the console for details.")
      } else {
        setSubmitted(true)
      }
    } catch (err) {
      console.error("Form Error:", err)
      alert("Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section id="register" className="py-28" style={{ backgroundColor: '#0e0e14' }}>
        <div className="max-w-2xl mx-auto px-6 text-center animate-slide-up">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" 
            style={{ backgroundColor: 'rgba(249,115,22,0.15)', border: '2px solid #f97316' }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
          </motion.div>
          <h2 style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: '3.5rem', color: '#f0ede8', textTransform: 'uppercase', margin: 0 }}>You're In!</h2>
          <p className="mt-4" style={{ fontFamily: 'Barlow', color: '#a09e9a', lineHeight: 1.7 }}>
            Welcome to Addis Ballers, <strong style={{ color: '#f97316' }}>{form.name}</strong>. 
            <br />We'll review your application and reach out within 48 hours.
          </p>
          <button 
            className="mt-8 px-8 py-3 transition-all duration-200" 
            onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', age: '', position: '', message: '' }); setRole('') }}
            style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.15em', backgroundColor: '#f97316', color: '#0c0c10', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fb923c'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f97316'}>
            REGISTER ANOTHER
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="register" className="py-28" style={{ backgroundColor: '#0e0e14' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: '#f97316' }} />
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f97316' }}>JOIN US</span>
            </div>
            <h2 className="reveal delay-100" style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.92, textTransform: 'uppercase', color: '#f0ede8', margin: 0 }}>
              READY TO<br />STEP ON<br />THE COURT?
            </h2>
            <p className="reveal delay-200 mt-6" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '1rem', lineHeight: 1.7, color: '#a09e9a' }}>
              Registration is open to experienced players and complete beginners. We have programs for all skill levels — just bring your energy.
            </p>
            <div className="mt-10 flex flex-col gap-5">
              {[
                { icon: '🏀', title: 'Weekly Training Sessions', desc: 'Twice-weekly practice with certified coaches' },
                { icon: '🏆', title: 'Competitive Leagues', desc: 'Local, city, and regional competitions' },
                { icon: '📹', title: 'Video Analysis', desc: 'Film sessions to help you improve faster' },
                { icon: '👥', title: 'Community Events', desc: 'Meetups, clinics, and team-building activities' },
              ].map((b, i) => (
                <div key={b.title} className={`reveal delay-${(i + 3) * 100} flex items-start gap-4 group`}>
                  <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center transition-all duration-200 group-hover:scale-110" style={{ fontSize: '1.2rem', borderRadius: '12px', backgroundColor: '#1a1a22', border: '1px solid rgba(255,255,255,0.06)' }}>{b.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.95rem', color: '#f0ede8', textTransform: 'uppercase' }}>{b.title}</div>
                    <div style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.85rem', color: '#7a7870' }}>{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Glass Form */}
          <motion.div 
            className="p-8"
            style={{ 
              backgroundColor: 'rgba(22, 22, 30, 0.7)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px', 
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
            }}
          >
            <div className="mb-6">
              <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '10px' }}>I AM A *</label>
              <div className="grid grid-cols-2 gap-3">
                {(['player', 'beginner'] as Role[]).map(r => (
                  <button key={r} type="button" onClick={() => setRole(r)} className="py-3 px-4 transition-all duration-200"
                    style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: '12px', cursor: 'pointer',
                      border: role === r ? '2px solid #f97316' : '1px solid rgba(255,255,255,0.08)',
                      backgroundColor: role === r ? 'rgba(249,115,22,0.15)' : 'transparent',
                      color: role === r ? '#f97316' : '#a09e9a',
                      boxShadow: role === r ? '0 0 20px rgba(249,115,22,0.2)' : 'none'
                    }}>
                    {r === 'player' ? '🏀 Experienced' : '🌱 Beginner'}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>FULL NAME *</label>
                  <input required style={inputStyle} placeholder="Biruk Tadesse" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }} />
                </div>
                <div>
                  <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>AGE *</label>
                  <input required type="number" min="10" max="60" style={inputStyle} placeholder="22" value={form.age} onChange={e => setForm({...form, age: e.target.value})}
                    onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }} />
                </div>
              </div>
              <div>
                <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>EMAIL *</label>
                <input required type="email" style={inputStyle} placeholder="biruk@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }} />
              </div>
              <div>
                <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>PHONE</label>
                <input type="tel" style={inputStyle} placeholder="+251 91 000 0000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                  onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }} />
              </div>

              {role === 'player' && (
                <div>
                  <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>PREFERRED POSITION</label>
                  <select style={{...inputStyle, cursor: 'pointer'}} value={form.position} onChange={e => setForm({...form, position: e.target.value})}
                    onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }}>
                    <option value="">Select position...</option>
                    {['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'].map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              )}

              <div>
                <label style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.2em', color: '#7a7870', display: 'block', marginBottom: '6px' }}>{role === 'beginner' ? 'YOUR GOALS' : 'EXPERIENCE'}</label>
                <textarea rows={3} style={{...inputStyle, resize: 'vertical'}} placeholder={role === 'beginner' ? 'Tell us about yourself and what you want to achieve...' : 'Years of experience, previous teams, etc.'} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                  onFocus={e => { e.target.style.borderColor = '#f97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.15)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }} />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 mt-2 transition-all duration-200"
                style={{ 
                  fontFamily: 'Barlow Condensed', 
                  fontWeight: 900, 
                  fontSize: '1rem', 
                  letterSpacing: '0.15em', 
                  backgroundColor: loading ? '#555' : 'rgba(249, 115, 22, 0.2)',
                  backdropFilter: 'blur(10px)', 
                  color: loading ? '#aaa' : '#f97316', 
                  borderRadius: '12px', 
                  border: loading ? '1px solid #555' : '1px solid rgba(249, 115, 22, 0.3)', 
                  cursor: loading ? 'not-allowed' : 'pointer' 
                }}
                onMouseEnter={e => { 
                  if(!loading) { e.currentTarget.style.backgroundColor = '#f97316'; e.currentTarget.style.color = '#0c0c10'; e.currentTarget.style.transform = 'scale(1.02)'; }
                }}
                onMouseLeave={e => { 
                  if(!loading) { e.currentTarget.style.backgroundColor = 'rgba(249, 115, 22, 0.2)'; e.currentTarget.style.color = '#f97316'; e.currentTarget.style.transform = 'scale(1)'; }
                }}>
                {loading ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}