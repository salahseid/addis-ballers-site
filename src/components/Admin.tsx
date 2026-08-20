import { useState } from 'react'
import { supabase } from '../supabaseClient'

const ADMIN_PASSWORD = "ballers2026" // 👈 CHANGE THIS TO YOUR SECRET CODE!

export default function Admin() {
  const [password, setPassword] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [highlight, setHighlight] = useState('🔥 New Update')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthorized(true)
      setMessage('')
    } else {
      setMessage('❌ Incorrect password.')
    }
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { error } = await supabase
        .from('posts')
        .insert([
          {
            author: 'Admin',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            title: title,
            content: content,
            highlight: highlight,
            image: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=600&h=400&fit=crop&auto=format'
          }
        ])

      if (error) {
        setMessage(`❌ Error: ${error.message}`)
      } else {
        setMessage('✅ Post published successfully! Check your Post Corner.')
        setTitle('')
        setContent('')
      }
    } catch (err) {
      setMessage('❌ Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthorized) {
    return (
      <section className="py-28 min-h-screen bg-[#0c0c10] px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-[#16161e] p-10 rounded-2xl border border-[rgba(255,255,255,0.06)] text-center">
          <h2 className="text-[#f0ede8] text-4xl font-black uppercase mb-4" style={{ fontFamily: 'Barlow Condensed' }}>Admin Access</h2>
          <p className="text-[#7a7870] mb-6">Enter the secret code to manage posts.</p>
          {message && <p className="text-red-400 mb-4">{message}</p>}
          <input 
            type="password" 
            placeholder="Enter passcode" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 bg-[#1a1a22] border border-[rgba(255,255,255,0.08)] rounded-xl text-[#f0ede8] outline-none focus:border-[#f97316] mb-4"
          />
          <button onClick={handleLogin} className="w-full py-4 bg-[#f97316] text-[#0c0c10] font-black rounded-xl uppercase" style={{ fontFamily: 'Barlow Condensed' }}>
            Enter
          </button>
        </div>
      </section>
    )
  }

  // ... (Rest of your original Admin form code goes here, same as before)
  return (
    <section className="py-28 min-h-screen bg-[#0c0c10] px-6">
      <div className="max-w-2xl mx-auto bg-[#16161e] p-10 rounded-2xl border border-[rgba(255,255,255,0.06)]">
        <h2 className="text-[#f0ede8] text-4xl font-black uppercase mb-2" style={{ fontFamily: 'Barlow Condensed' }}>Admin Post Center</h2>
        <p className="text-[#7a7870] mb-8 text-sm" style={{ fontFamily: 'Barlow' }}>This post will appear immediately in the Post Corner.</p>
        {message && <div className={`p-4 mb-6 rounded-xl text-center font-bold ${message.includes('✅') ? 'bg-green-900/20 text-green-400 border border-green-500/30' : 'bg-red-900/20 text-red-400 border border-red-500/30'}`}>{message}</div>}
        <form onSubmit={handlePublish}>
          <div className="mb-6">
            <label className="block text-[#f97316] font-bold mb-2 uppercase tracking-wider text-sm" style={{ fontFamily: 'Barlow Condensed' }}>Post Title</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-4 bg-[#1a1a22] border border-[rgba(255,255,255,0.08)] rounded-xl text-[#f0ede8] outline-none focus:border-[#f97316] transition-colors" placeholder="e.g. Championship Prep Week 1" />
          </div>
          <div className="mb-6">
            <label className="block text-[#f97316] font-bold mb-2 uppercase tracking-wider text-sm" style={{ fontFamily: 'Barlow Condensed' }}>Badge / Highlight</label>
            <select value={highlight} onChange={e => setHighlight(e.target.value)} className="w-full p-4 bg-[#1a1a22] border border-[rgba(255,255,255,0.08)] rounded-xl text-[#f0ede8] outline-none focus:border-[#f97316] transition-colors">
              <option value="🔥 New Update">🔥 New Update</option>
              <option value="⭐ Rising Star">⭐ Rising Star</option>
              <option value="🏆 Rivalry Match">🏆 Rivalry Match</option>
              <option value="📢 Announcement">📢 Announcement</option>
            </select>
          </div>
          <div className="mb-8">
            <label className="block text-[#f97316] font-bold mb-2 uppercase tracking-wider text-sm" style={{ fontFamily: 'Barlow Condensed' }}>Post Content</label>
            <textarea required value={content} onChange={e => setContent(e.target.value)} rows={6} className="w-full p-4 bg-[#1a1a22] border border-[rgba(255,255,255,0.08)] rounded-xl text-[#f0ede8] outline-none focus:border-[#f97316] transition-colors resize-none" placeholder="What's happening with the team? Tell the fans..." />
          </div>
          <button type="submit" disabled={loading} className={`w-full py-4 font-black rounded-xl text-lg uppercase transition-all duration-300 ${loading ? 'bg-[#555] text-[#aaa] cursor-not-allowed' : 'bg-[#f97316] text-[#0c0c10] hover:bg-[#fb923c] hover:scale-[1.02]'}`} style={{ fontFamily: 'Barlow Condensed' }}>
            {loading ? 'PUBLISHING...' : 'PUBLISH POST'}
          </button>
        </form>
      </div>
    </section>
  )
}