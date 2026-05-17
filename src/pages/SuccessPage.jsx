import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function SuccessPage() {
  const { booking } = useSelector((s) => s.booking)

  return (
    <div style={{ background: '#F9FAFB', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ maxWidth: '620px', margin: '0 auto', padding: '9rem 2rem 5rem', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          style={{ display: 'inline-flex', position: 'relative', marginBottom: '2rem' }}>
          <div style={{ position: 'absolute', inset: '-10px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent)', filter: 'blur(6px)' }} />
          <div style={{ width: '84px', height: '84px', background: 'linear-gradient(135deg, #16A34A, #22C55E)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 32px rgba(34,197,94,0.3)', position: 'relative' }}>
            <CheckCircle2 size={40} color="white" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h1 style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '2.4rem', color: '#111827', margin: '0 0 1rem', letterSpacing: '-0.02em' }}>Booking Submitted!</h1>
          <p style={{ color: '#6B7280', fontSize: '16px', lineHeight: 1.75, margin: '0 0 2.5rem' }}>
            Thank you for booking with <strong style={{ color: '#2563EB' }}>Bethlehem Consulting</strong>. We've received your payment slip and will verify it within 24 hours. A PDF invoice has been sent to your email.
          </p>
        </motion.div>

        {booking && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '18px', padding: '1.75rem', marginBottom: '1.5rem', textAlign: 'left', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '12px', color: '#2563EB', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Booking Summary</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                ['Reference', `#BC-${String(booking.id).padStart(5, '0')}`],
                ['Name', booking.full_name],
                ['Email', booking.email],
                ['Amount', `${Number(booking.amount_due).toLocaleString()} ETB`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F9FAFB' }}>
                  <span style={{ color: '#9CA3AF', fontSize: '13px' }}>{k}</span>
                  <span style={{ color: '#111827', fontSize: '13px', fontWeight: 600 }}>{v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#9CA3AF', fontSize: '13px' }}>Status</span>
                <span style={{ background: '#FFFBEB', border: '1px solid #FDE68A', color: '#92400E', fontSize: '11px', fontWeight: 700, fontFamily: "'Space Grotesk'", padding: '3px 10px', borderRadius: '999px' }}>
                  Pending Verification
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '18px', padding: '1.75rem', marginBottom: '2rem', textAlign: 'left', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '15px', color: '#111827', margin: '0 0 1rem' }}>What happens next?</p>
          {['We verify your payment slip (within 24 hours)', 'You receive a confirmation email with your invoice', 'Join your Calendly call at your selected time', 'Our expert guides you through your DHA journey'].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: '22px', height: '22px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '10px', color: '#2563EB' }}>{i + 1}</span>
              </div>
              <span style={{ color: '#6B7280', fontSize: '14px', lineHeight: 1.6 }}>{step}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
          style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button className="btn-primary">Back to Home</button>
          </Link>
          <a href="https://wa.me/251900000000" style={{ textDecoration: 'none' }}>
            <button className="btn-outline">WhatsApp Us</button>
          </a>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
