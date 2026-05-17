import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { selectPlan } from '../store/bookingSlice'

const FEATURES = {
  '30min': ['Quick eligibility check', 'DHA requirements overview', 'Live Q&A session', 'Summary via email'],
  '60min': ['Full DHA guidance session', 'Document checklist review', 'Step-by-step action plan', 'Summary + next steps email'],
  premium: ['Everything in Standard', 'Full document review', 'Exam preparation tips', 'Priority 48h support', 'Follow-up session notes'],
}

export default function PricingCard({ plan, label, duration, price, highlight, delay = 0 }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const book = () => { dispatch(selectPlan(plan)); navigate(`/book?plan=${plan}`) }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6 }}
      style={{
        background: 'white',
        border: highlight ? '2px solid #2563EB' : '1.5px solid #E5E7EB',
        borderRadius: '20px',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: highlight ? '0 8px 40px rgba(37,99,235,0.15)' : '0 2px 12px rgba(0,0,0,0.06)',
        display: 'flex', flexDirection: 'column',
        transition: 'box-shadow 0.3s',
      }}
    >
      {highlight && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
          background: 'linear-gradient(90deg, #2563EB, #0EA5E9)',
        }} />
      )}

      {highlight && (
        <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
          <span style={{
            background: 'linear-gradient(135deg, #2563EB, #0EA5E9)',
            color: 'white', fontSize: '10px', fontWeight: 700,
            fontFamily: "'Space Grotesk'", letterSpacing: '0.08em', textTransform: 'uppercase',
            padding: '4px 10px', borderRadius: '999px',
          }}>Most Popular</span>
        </div>
      )}

      {/* Header */}
      <div style={{ padding: '2rem 2rem 1.5rem', background: highlight ? '#EFF6FF' : '#F9FAFB', borderBottom: '1px solid #F3F4F6' }}>
        <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: '#2563EB', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 10px' }}>{label}</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '4px' }}>
          <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '38px', color: '#111827', lineHeight: 1 }}>{price.toLocaleString()}</span>
          <span style={{ color: '#6B7280', fontSize: '15px', fontWeight: 600 }}>ETB</span>
        </div>
        <p style={{ color: '#9CA3AF', fontSize: '13px', margin: 0 }}>{duration}</p>
      </div>

      {/* Features */}
      <div style={{ padding: '1.75rem 2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {FEATURES[plan].map((f) => (
            <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#DBEAFE', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1px' }}>
                <Check size={11} color="#2563EB" strokeWidth={3} />
              </div>
              <span style={{ color: '#4B5563', fontSize: '14px' }}>{f}</span>
            </li>
          ))}
        </ul>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={book}
          style={{
            width: '100%', padding: '0.875rem',
            background: highlight ? 'linear-gradient(135deg, #2563EB, #0EA5E9)' : 'white',
            border: highlight ? 'none' : '2px solid #2563EB',
            color: highlight ? 'white' : '#2563EB',
            borderRadius: '12px',
            fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '14px',
            cursor: 'pointer',
            boxShadow: highlight ? '0 4px 15px rgba(37,99,235,0.3)' : 'none',
            transition: 'all 0.2s',
          }}
        >
          Book {label} →
        </motion.button>
      </div>
    </motion.div>
  )
}
