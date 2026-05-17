import { useSearchParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CalendlyEmbed from '../components/CalendlyEmbed'
import PaymentSlipForm from '../components/PaymentSlipForm'
import { selectPlan, PLAN_PRICES } from '../store/bookingSlice'

const PLAN_META = {
  '30min': { label: 'Quick Consult', duration: '30-minute session' },
  '60min': { label: 'Standard', duration: '60-minute session' },
  premium: { label: 'Premium', duration: '60 min + extras' },
}

export default function BookingPage() {
  const [params] = useSearchParams()
  const plan = params.get('plan') || '60min'
  const dispatch = useDispatch()
  const meta = PLAN_META[plan] || PLAN_META['60min']
  const price = PLAN_PRICES[plan] ?? 0

  useEffect(() => { dispatch(selectPlan(plan)); window.scrollTo(0, 0) }, [plan, dispatch])

  return (
    <div style={{ background: '#F9FAFB', minHeight: '100vh' }}>
      <Navbar />

      {/* Plan banner */}
      <div style={{ background: 'linear-gradient(135deg, #1E40AF, #0369A1)', paddingTop: '72px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.75rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
            <p style={{ fontFamily: "'Space Grotesk'", fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 4px' }}>Selected Plan</p>
            <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '22px', color: 'white', margin: '0 0 4px' }}>{meta.label} — {meta.duration}</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', margin: 0 }}>
              <strong style={{ color: 'white', fontFamily: "'Space Grotesk'" }}>{price.toLocaleString()} ETB</strong> · Ethiopian Bank Transfer
            </p>
          </motion.div>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', textDecoration: 'none', fontFamily: "'Inter'" }}>← Change plan</Link>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 2rem' }}>
        {/* Steps indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {['Pick a Time', 'Upload Slip', 'Confirmed'].map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '7px', padding: '6px 14px', borderRadius: '999px',
                background: i < 2 ? '#EFF6FF' : '#F3F4F6',
                border: i < 2 ? '1.5px solid #BFDBFE' : '1.5px solid #E5E7EB',
              }}>
                <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: i < 2 ? '#2563EB' : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: i < 2 ? 'white' : '#9CA3AF' }}>{i + 1}</div>
                <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: i < 2 ? '#1D4ED8' : '#9CA3AF' }}>{step}</span>
              </div>
              {i < 2 && <div style={{ width: '20px', height: '1.5px', background: '#E5E7EB' }} />}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }} className="booking-grid">
          <div>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '16px', color: '#111827', margin: '0 0 1rem' }}>Step 1: Pick Your Call Time</p>
            <CalendlyEmbed plan={plan} />
          </div>
          <div>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '16px', color: '#111827', margin: '0 0 1rem' }}>Step 2: Submit Payment Slip</p>
            <PaymentSlipForm plan={plan} />
            <div style={{ marginTop: '1rem', display: 'flex', gap: '10px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '16px', flexShrink: 0 }}>ℹ️</span>
              <p style={{ color: '#92400E', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
                <strong style={{ color: '#78350F' }}>How it works:</strong> Book your time slot above, then upload your bank transfer slip. We verify within 24 hours and send confirmation to your email.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <style>{`@media(max-width:768px){.booking-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
