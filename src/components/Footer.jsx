export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer style={{ background: '#111827', color: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 2rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #2563EB, #0EA5E9)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '15px', color: 'white', margin: 0, lineHeight: 1.1 }}>Bethlehem</p>
                <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '10px', color: '#60A5FA', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>Consulting</p>
              </div>
            </div>
            <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
              Expert guidance for healthcare professionals seeking DHA, MOH, and DOH licenses in the UAE.
            </p>
          </div>

          <div>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: '#60A5FA', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1.25rem' }}>Quick Links</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['Services', 'services'], ['How It Works', 'how-it-works'], ['Pricing', 'pricing'], ['FAQ', 'faq']].map(([label, id]) => (
                <button key={id} onClick={() => scrollTo(id)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: '#9CA3AF', fontSize: '14px', padding: 0, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#60A5FA'}
                  onMouseLeave={e => e.target.style.color = '#9CA3AF'}
                >{label}</button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: '#60A5FA', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 1.25rem' }}>Contact</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="https://wa.me/251900000000" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#4ADE80'}
                onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}>
                <span>💬</span> WhatsApp
              </a>
              <a href="mailto:info@bethlehemconsulting.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9CA3AF', textDecoration: 'none', fontSize: '14px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#60A5FA'}
                onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}>
                <span>✉️</span> info@bethlehemconsulting.com
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1F2937', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#6B7280', fontSize: '13px', margin: 0 }}>© {new Date().getFullYear()} Bethlehem Consulting. All rights reserved.</p>
          <p style={{ color: '#374151', fontSize: '12px', fontFamily: "'Space Grotesk'", margin: 0 }}>DHA • MOH • DOH</p>
        </div>
      </div>
    </footer>
  )
}
