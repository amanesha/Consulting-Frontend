import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Pricing', id: 'pricing' },
  { label: 'FAQ', id: 'faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    if (id === 'home') return window.scrollTo({ top: 0, behavior: 'smooth' })
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, height: '72px',
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid #E5E7EB' : '1px solid transparent',
      boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.06)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '40px', height: '40px',
            background: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
            borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '17px', color: '#111827', lineHeight: 1.1, margin: 0 }}>Bethlehem</p>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '10px', color: '#2563EB', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>Consulting</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex" style={{ gap: '2px' }}>
          {NAV_LINKS.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Inter'", fontWeight: 500, fontSize: '14px', color: '#4B5563',
              padding: '8px 14px', borderRadius: '8px', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.target.style.color = '#2563EB'; e.target.style.background = '#EFF6FF' }}
              onMouseLeave={e => { e.target.style.color = '#4B5563'; e.target.style.background = 'none' }}
            >{label}</button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <button onClick={() => scrollTo('pricing')} className="btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '13px' }}>
            Book a Call
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#374151', padding: '6px' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            style={{ background: 'white', borderTop: '1px solid #E5E7EB', padding: '1rem 2rem 1.5rem', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
            {NAV_LINKS.map(({ label, id }) => (
              <button key={id} onClick={() => scrollTo(id)} style={{
                display: 'block', width: '100%', textAlign: 'left',
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: "'Inter'", fontWeight: 500, fontSize: '15px', color: '#374151',
                padding: '11px 0', borderBottom: '1px solid #F3F4F6',
              }}>{label}</button>
            ))}
            <button onClick={() => { setOpen(false); scrollTo('pricing') }} className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              Book a Call
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
