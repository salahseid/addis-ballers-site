import addisLogo from '../imports/addis_ballers.jpg'

export default function Footer() {
  return (
    <footer className="border-t py-16" style={{ borderColor: 'rgba(255,255,255,0.06)', backgroundColor: '#080808' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* ✅ FIXED: Made this a perfect circle */}
              <div
                style={{ 
                  width: 48, 
                  height: 48, 
                  borderRadius: '50%', 
                  border: '2px solid rgba(249,115,22,0.3)', 
                  overflow: 'hidden', 
                  flexShrink: 0, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  backgroundColor: '#16161e' 
                }}
              >
                <img 
                  src={addisLogo} 
                  alt="Addis Ballers logo" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100/16161e/f97316?text=AB';
                  }}
                />
              </div>
              <div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 900, fontSize: '1.2rem', letterSpacing: '0.06em', color: '#f0ede8', lineHeight: 1 }}>ADDIS BALLERS</div>
                <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: '0.58rem', letterSpacing: '0.22em', color: '#f97316', lineHeight: 1 }}>BASKETBALL TEAM · EST. 2014</div>
              </div>
            </div>
            <p style={{ fontFamily: 'Barlow', fontWeight: 400, fontSize: '0.88rem', lineHeight: 1.7, color: '#7a7870', maxWidth: '280px' }}>
              Building champions on and off the court since 2014. Open to all skill levels in Addis Ababa and beyond.
            </p>
            
            {/* SOCIAL LINKS */}
            <div className="flex gap-5 mt-6">
              {/* INSTAGRAM */}
              <a href="https://instagram.com/Addis_.ballers" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.15em', color: '#7a7870', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E4405F'} onMouseLeave={e => e.currentTarget.style.color = '#7a7870'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" /></svg>
                INSTAGRAM
              </a>

              {/* TIKTOK */}
              <a href="https://tiktok.com/@addis.ballers" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.15em', color: '#7a7870', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#000000'} onMouseLeave={e => e.currentTarget.style.color = '#7a7870'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.3-.69.32-1.06.07-2.17.02-4.34.02-6.5.02-2.28.01-4.56.02-6.84z" /></svg>
                TIKTOK
              </a>

              {/* TELEGRAM */}
              <a href="https://t.me/" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: 'Barlow Condensed', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.15em', color: '#7a7870', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#0088cc'} onMouseLeave={e => e.currentTarget.style.color = '#7a7870'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                TELEGRAM
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}