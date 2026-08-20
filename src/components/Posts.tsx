import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

type Post = {
  id: number
  author: string
  date: string
  title: string
  content: string
  image: string
  highlight: string
}

export default function Posts() {
  const ref = useReveal()
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  // ✅ FETCH POSTS FROM SUPABASE
  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('id', { ascending: false })

      if (error) {
        console.error('Error fetching posts:', error)
      } else {
        setPosts(data || [])
      }
      setLoading(false)
    }

    fetchPosts()
  }, [])

  return (
    <section id="posts" className="py-28" style={{ backgroundColor: '#0a0a0e' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="reveal flex items-center gap-3 mb-3">
              <div className="h-px w-8" style={{ backgroundColor: '#f97316' }} />
              <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f97316' }}>TEAM UPDATES</span>
            </div>
            <h2 className="reveal delay-100" style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.92, textTransform: 'uppercase', color: '#f0ede8', margin: 0 }}>
              POST<br />CORNER
            </h2>
          </div>
          <p className="reveal delay-200 max-w-xs" style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.9rem', lineHeight: 1.7, color: '#7a7870' }}>
            The latest updates, stories, and announcements from the team. Only the coach and admin can post here.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-[#7a7870] py-20" style={{ fontFamily: 'Barlow' }}>
            Loading updates...
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center text-[#7a7870] py-20" style={{ fontFamily: 'Barlow' }}>
            No posts yet. Check back soon!
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredId(post.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative group cursor-default"
                style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  animate={{
                    rotateY: hoveredId === post.id ? -10 : 0,
                    rotateX: hoveredId === post.id ? 5 : 0,
                    scale: hoveredId === post.id ? 1.05 : 1,
                    z: hoveredId === post.id ? 50 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative overflow-hidden rounded-2xl p-6"
                  style={{
                    backgroundColor: 'rgba(22, 22, 30, 0.8)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: hoveredId === post.id ? '0 20px 60px rgba(249,115,22,0.3)' : '0 4px 20px rgba(0,0,0,0.5)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-2xl" />

                  <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ filter: 'brightness(0.8)' }}
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#f97316]/20 backdrop-blur-md border border-[#f97316]/30">
                      <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.65rem', color: '#f97316' }}>
                        {post.highlight}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.8rem', color: '#f97316' }}>
                        {post.author}
                      </span>
                      <span style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.7rem', color: '#5a5855' }}>
                        • {post.date}
                      </span>
                    </div>
                    <h3 style={{ fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: '1.4rem', color: '#f0ede8', margin: '0 0 8px 0' }}>
                      {post.title}
                    </h3>
                    <p style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.9rem', lineHeight: 1.6, color: '#7a7870' }}>
                      {post.content}
                    </p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 30px rgba(249,115,22,0.1)', opacity: hoveredId === post.id ? 1 : 0 }} />
                </motion.div>

                <div className="absolute -inset-4 rounded-3xl blur-2xl -z-10 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)', opacity: hoveredId === post.id ? 1 : 0 }} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}