import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion, useInView } from 'framer-motion'
import { Shield, Zap, Clock, FileCheck, BookOpen, Globe, Star, ChevronDown, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PricingCard from '../components/PricingCard'
import { selectPlan } from '../store/bookingSlice'

function FadeIn({ children, delay = 0, style }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }} style={style}>
      {children}
    </motion.div>
  )
}

const SERVICES = [
  { Icon: FileCheck, title: 'DHA License', desc: 'Complete end-to-end guidance for Dubai Health Authority licensing for all healthcare professions.', color: '#2563EB', bg: '#EFF6FF' },
  { Icon: BookOpen, title: 'Document Review', desc: 'We review your credentials before submission to prevent costly rejections and delays.', color: '#0891B2', bg: '#ECFEFF' },
  { Icon: Star, title: 'Exam Preparation', desc: 'Targeted tips and resources to help you pass the DHA licensing exam on your first attempt.', color: '#7C3AED', bg: '#F5F3FF' },
  { Icon: Globe, title: 'MOH & DOH', desc: 'Full support for Ministry of Health and Abu Dhabi DOH licenses across all UAE emirates.', color: '#059669', bg: '#ECFDF5' },
]

const STEPS = [
  { num: '01', title: 'Choose Your Plan', desc: 'Pick the consultation that fits your stage in the DHA journey.' },
  { num: '02', title: 'Transfer & Upload', desc: 'Send payment to our CBE account and upload your bank slip to confirm.' },
  { num: '03', title: 'Join Your Call', desc: 'Get expert, personalized guidance on your path to a UAE healthcare license.' },
]

const TESTIMONIALS = [
  { name: 'Amira Hassan', role: 'Registered Nurse, Philippines', text: 'Bethlehem Consulting made the DHA process crystal clear. I got my license in just 6 weeks!', rating: 5 },
  { name: 'Dr. Samuel Tekeste', role: 'General Practitioner, Ethiopia', text: 'One call with Betty and I finally understood what was needed. Incredible guidance.', rating: 5 },
  { name: 'Fatima Al-Rashid', role: 'Physiotherapist, Jordan', text: 'Professional, honest, and deeply knowledgeable. Exactly what I needed to get started.', rating: 5 },
]

const FAQS = [
  { q: 'What is the DHA license?', a: 'The Dubai Health Authority (DHA) license is mandatory for all healthcare professionals who want to practice in Dubai. Our consultants walk you through every step of the application.' },
  { q: 'How long does the process take?', a: 'Typically 4–12 weeks depending on your profession and document readiness. Our sessions help you avoid the common delays.' },
  { q: 'What documents do I need?', a: 'Generally: passport, educational certificates, professional license, experience letters, Good Standing Certificate, and DataFlow report. We give you a full personalized checklist on your call.' },
  { q: 'Can I book more than one session?', a: 'Yes. Many clients start with a Quick Consult to check eligibility, then book a Standard or Premium session for full document review and follow-up.' },
  { q: 'How do I pay in Ethiopian Birr?', a: 'Simply transfer the session fee to our Commercial Bank of Ethiopia account, take a photo of the receipt, and upload it on the booking page. We confirm within 24 hours.' },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '14px', overflow: 'hidden', transition: 'border-color 0.2s', ...(open ? { borderColor: '#BFDBFE' } : {}) }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.125rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
      }}>
        <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '15px', color: '#111827', paddingRight: '1rem' }}>{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex', flexShrink: 0 }}>
          <ChevronDown size={18} color="#2563EB" />
        </motion.span>
      </button>
      {open && (
        <div style={{ padding: '0 1.5rem 1.25rem', color: '#6B7280', fontSize: '14px', lineHeight: 1.8, borderTop: '1px solid #F3F4F6' }}>
          {a}
        </div>
      )}
    </div>
  )
}

const W = { maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }

export default function LandingPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const book = (plan) => { dispatch(selectPlan(plan)); navigate(`/book?plan=${plan}`) }

  return (
    <div style={{ background: '#F9FAFB' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ background: 'white', paddingTop: '72px', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(37,99,235,0.07), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(14,165,233,0.06), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ ...W, paddingTop: '5rem', paddingBottom: '5rem', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="hero-grid">

            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              {/* Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '999px', padding: '6px 14px', marginBottom: '1.5rem' }}>
                <div style={{ width: '7px', height: '7px', background: '#22C55E', borderRadius: '50%', boxShadow: '0 0 6px #22C55E' }} />
                <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '11px', color: '#2563EB', letterSpacing: '0.08em', textTransform: 'uppercase' }}>UAE Healthcare Licensing Experts</span>
              </div>

              <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', color: '#111827', lineHeight: 1.12, margin: '0 0 1.25rem', letterSpacing: '-0.02em' }}>
                Your DHA License.<br />
                <span style={{ background: 'linear-gradient(135deg, #2563EB, #0EA5E9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Our Expertise.
                </span>
              </h1>

              <p style={{ color: '#6B7280', fontSize: '18px', lineHeight: 1.75, margin: '0 0 2.5rem', maxWidth: '480px' }}>
                Bethlehem Consulting guides nurses, doctors, and healthcare professionals through the DHA licensing process in Dubai — fast, clear, and stress-free.
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '3rem' }}>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => book('60min')} className="btn-primary" style={{ fontSize: '15px', padding: '0.9rem 2rem' }}>
                  Book a Consultation
                </motion.button>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline" style={{ fontSize: '15px', padding: '0.9rem 2rem' }}>
                  How It Works
                </motion.button>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: '2.5rem', paddingTop: '2rem', borderTop: '1px solid #F3F4F6' }}>
                {[['200+', 'Clients Helped'], ['~6 Wks', 'Avg. Process'], ['95%', 'Success Rate']].map(([val, label]) => (
                  <div key={label}>
                    <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '26px', color: '#2563EB', margin: '0 0 2px', lineHeight: 1 }}>{val}</p>
                    <p style={{ color: '#9CA3AF', fontSize: '12px', fontWeight: 600, margin: 0 }}>{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero card */}
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="hero-visual">
              <div style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '24px', padding: '2rem', boxShadow: '0 20px 60px rgba(37,99,235,0.1)', position: 'relative' }}>
                {/* Floating badge */}
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'absolute', top: '-16px', right: '24px', background: 'white', border: '1.5px solid #BFDBFE', borderRadius: '10px', padding: '8px 14px', boxShadow: '0 4px 16px rgba(37,99,235,0.12)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={14} color="#2563EB" />
                  <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: '#2563EB' }}>DHA Approved</span>
                </motion.div>

                {/* Icon */}
                <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, #2563EB, #0EA5E9)', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 8px 24px rgba(37,99,235,0.25)' }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '18px', color: '#111827', margin: '0 0 4px' }}>Your Roadmap to Dubai</h3>
                <p style={{ color: '#9CA3AF', fontSize: '13px', margin: '0 0 1.5rem' }}>Step-by-step DHA license guidance</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Eligibility Assessment', 'DataFlow Verification', 'Exam Preparation', 'License Application', 'License Issued ✓'].map((step, i) => (
                    <div key={step} style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 14px', borderRadius: '10px',
                      background: i === 4 ? '#ECFDF5' : '#F9FAFB',
                      border: `1px solid ${i === 4 ? '#A7F3D0' : '#F3F4F6'}`,
                    }}>
                      <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: i === 4 ? '#22C55E' : '#BFDBFE', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', fontWeight: 500, color: i === 4 ? '#059669' : '#374151' }}>{step}</span>
                    </div>
                  ))}
                </div>

                {/* Success rate pill */}
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 4, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'absolute', bottom: '-16px', left: '24px', background: '#111827', borderRadius: '10px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
                  <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '18px', color: '#22C55E' }}>95%</span>
                  <span style={{ fontSize: '12px', color: '#9CA3AF', fontWeight: 500 }}>Success Rate</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ textAlign: 'center', paddingBottom: '2rem' }}>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ display: 'inline-flex', cursor: 'pointer' }}
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
            <ChevronDown size={22} color="#CBD5E1" />
          </motion.div>
        </div>
      </section>

      {/* ── WHAT IS DHA? ── */}
      <section style={{ background: '#F9FAFB', padding: '6rem 0' }}>
        <div style={W}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-badge" style={{ marginBottom: '1rem' }}>About DHA</span>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>
                What is the <span style={{ background: 'linear-gradient(135deg,#2563EB,#0EA5E9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>DHA License?</span>
              </h2>
              <p style={{ color: '#6B7280', fontSize: '17px', maxWidth: '580px', margin: '0 auto', lineHeight: 1.7 }}>
                The Dubai Health Authority (DHA) is the regulatory body overseeing all healthcare professionals in Dubai. A DHA license is mandatory to legally practice in the emirate.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="dha-grid">
              {[
                { code: 'DHA', name: 'Dubai Health Authority', desc: 'For healthcare professionals practicing in Dubai emirate.', color: '#2563EB', bg: '#EFF6FF' },
                { code: 'MOH', name: 'Ministry of Health', desc: 'Northern Emirates: Sharjah, Ajman, Ras Al Khaimah, Fujairah.', color: '#0891B2', bg: '#ECFEFF' },
                { code: 'DOH', name: 'Abu Dhabi Health Authority', desc: 'For healthcare professionals in Abu Dhabi emirate.', color: '#059669', bg: '#ECFDF5' },
              ].map(({ code, name, desc, color, bg }) => (
                <motion.div key={code} whileHover={{ y: -4 }} style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '16px', padding: '1.75rem', transition: 'all 0.3s' }}>
                  <div style={{ width: '46px', height: '46px', background: bg, border: `1px solid ${color}30`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '12px', color }}>{code}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '15px', color: '#111827', margin: '0 0 6px' }}>{name}</h4>
                  <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ background: 'white', padding: '6rem 0' }}>
        <div style={W}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-badge" style={{ marginBottom: '1rem' }}>What We Do</span>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>Our Services</h2>
              <p style={{ color: '#6B7280', fontSize: '17px', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>Expert consulting across all UAE healthcare licensing pathways.</p>
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {SERVICES.map(({ Icon, title, desc, color, bg }, i) => (
              <motion.div key={title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }}
                style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '18px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.3s' }}>
                <div style={{ width: '50px', height: '50px', background: bg, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Icon size={22} color={color} />
                </div>
                <h4 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '17px', color: '#111827', margin: '0 0 8px' }}>{title}</h4>
                <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ background: '#F9FAFB', padding: '6rem 0' }}>
        <div style={W}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge" style={{ marginBottom: '1rem' }}>Simple Process</span>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>
                How It <span style={{ background: 'linear-gradient(135deg,#2563EB,#0EA5E9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Works</span>
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', position: 'relative' }} className="steps-grid">
              <div style={{ position: 'absolute', top: '52px', left: '22%', right: '22%', height: '1.5px', background: 'linear-gradient(90deg, transparent, #BFDBFE, transparent)' }} className="conn-line" />
              {STEPS.map(({ num, title, desc }, i) => (
                <motion.div key={num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                  style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '64px', height: '64px', margin: '0 auto 1.5rem',
                    background: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
                    borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 24px rgba(37,99,235,0.25)',
                  }}>
                    <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '18px', color: 'white' }}>{num}</span>
                  </div>
                  <h4 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '18px', color: '#111827', margin: '0 0 8px' }}>{title}</h4>
                  <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: 1.7, margin: '0 auto', maxWidth: '220px' }}>{desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── WHY BETHLEHEM ── */}
      <section style={{ background: '#111827', padding: '6rem 0' }}>
        <div style={W}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'white', margin: '0 0 1rem', letterSpacing: '-0.02em' }}>
                Why Choose <span style={{ background: 'linear-gradient(135deg,#60A5FA,#38BDF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Bethlehem Consulting?</span>
              </h2>
              <p style={{ color: '#9CA3AF', fontSize: '16px', maxWidth: '480px', margin: '0 auto' }}>We've helped 200+ healthcare professionals get licensed in the UAE.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="why-grid">
              {[
                { Icon: Shield, title: 'Expert Guidance', desc: 'Deep, up-to-date knowledge of DHA, MOH, and DOH requirements and every policy change.' },
                { Icon: Zap, title: 'Fast Processing', desc: 'We help you avoid common mistakes that cause delays so your application moves efficiently.' },
                { Icon: Clock, title: 'Trusted & Secure', desc: 'Your documents and personal information are handled with complete confidentiality.' },
              ].map(({ Icon, title, desc }) => (
                <div key={title} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
                  <div style={{ width: '52px', height: '52px', margin: '0 auto 1.25rem', background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color="#60A5FA" />
                  </div>
                  <h4 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '17px', color: 'white', margin: '0 0 8px' }}>{title}</h4>
                  <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ background: '#F9FAFB', padding: '6rem 0' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-badge" style={{ marginBottom: '1rem' }}>Transparent Pricing</span>
            <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>
              Choose Your <span style={{ background: 'linear-gradient(135deg,#2563EB,#0EA5E9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Plan</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: '17px', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
              Pay in Ethiopian Birr via bank transfer. Select the session that fits your needs.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', alignItems: 'start' }} className="pricing-grid">
            <PricingCard plan="30min" label="Quick Consult" duration="30-minute session" price={8000} delay={0} />
            <PricingCard plan="60min" label="Standard" duration="60-minute session" price={16000} highlight delay={0.1} />
            <PricingCard plan="premium" label="Premium" duration="60 min + extras" price={28000} delay={0.2} />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: 'white', padding: '6rem 0' }}>
        <div style={W}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-badge" style={{ marginBottom: '1rem' }}>Client Stories</span>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>What Our Clients Say</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="testimonials-grid">
              {TESTIMONIALS.map(({ name, role, text, rating }, i) => (
                <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}
                  style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '18px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.3s' }}>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {Array.from({ length: rating }).map((_, j) => <Star key={j} size={14} fill="#F59E0B" color="#F59E0B" />)}
                  </div>
                  <p style={{ color: '#4B5563', fontSize: '14px', lineHeight: 1.8, fontStyle: 'italic', margin: '0 0 1.5rem' }}>"{text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg, #2563EB, #0EA5E9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Grotesk'", fontWeight: 700, color: 'white', fontSize: '15px' }}>
                      {name[0]}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '14px', color: '#111827', margin: 0 }}>{name}</p>
                      <p style={{ color: '#9CA3AF', fontSize: '12px', margin: 0 }}>{role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ background: '#F9FAFB', padding: '6rem 0' }}>
        <div style={{ maxWidth: '740px', margin: '0 auto', padding: '0 2rem' }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-badge" style={{ marginBottom: '1rem' }}>FAQ</span>
              <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#111827', margin: '1rem 0', letterSpacing: '-0.02em' }}>Common Questions</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FAQS.map((f) => <FAQItem key={f.q} {...f} />)}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #1E40AF, #0369A1)', padding: '5rem 0' }}>
        <FadeIn style={{ maxWidth: '680px', margin: '0 auto', padding: '0 2rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'white', margin: '0 0 1rem', letterSpacing: '-0.02em' }}>
            Ready to Get Your DHA License?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '17px', margin: '0 0 2.5rem', lineHeight: 1.7 }}>
            Book your consultation today and take the first step toward practicing in Dubai. Pay easily in Ethiopian Birr.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => book('60min')}
              style={{ background: 'white', color: '#1D4ED8', border: 'none', borderRadius: '12px', padding: '0.9rem 2rem', fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
              Book Your Consultation →
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ background: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.5)', borderRadius: '12px', padding: '0.9rem 2rem', fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '15px', cursor: 'pointer', transition: 'border-color 0.2s' }}>
              View Pricing
            </motion.button>
          </div>
        </FadeIn>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-visual { display: none !important; }
          .dha-grid, .steps-grid, .pricing-grid, .why-grid, .testimonials-grid { grid-template-columns: 1fr !important; }
          .conn-line { display: none !important; }
        }
        @media (max-width: 1100px) {
          .pricing-grid { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) !important; }
          .testimonials-grid { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) !important; }
          .dha-grid, .why-grid { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) !important; }
        }
      `}</style>
    </div>
  )
}
