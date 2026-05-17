import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Upload, CheckCircle2 } from 'lucide-react'
import { updateField, setPaymentSlip, submitBooking, PLAN_PRICES, PLAN_LABELS } from '../store/bookingSlice'
import { useNavigate } from 'react-router-dom'

const BANK = {
  'Bank Name': 'Commercial Bank of Ethiopia (CBE)',
  'Account Name': 'Bethlehem Consulting',
  'Account Number': '1000123456789',
  'Branch': 'Bole Branch, Addis Ababa',
}

export default function PaymentSlipForm({ plan }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { form, paymentSlip, status, error } = useSelector((s) => s.booking)
  const price = PLAN_PRICES[plan] ?? 0

  const handleChange = (e) => dispatch(updateField({ name: e.target.name, value: e.target.value }))
  const handleFile = (e) => dispatch(setPaymentSlip(e.target.files[0]?.name ?? null))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('full_name', form.fullName)
    fd.append('email', form.email)
    fd.append('phone', form.phone)
    fd.append('service_plan', plan)
    fd.append('amount_due', price)
    const fileEl = document.getElementById('slip-upload')
    if (fileEl?.files[0]) fd.append('payment_slip', fileEl.files[0])
    const result = await dispatch(submitBooking(fd))
    if (submitBooking.fulfilled.match(result)) navigate('/success')
  }

  return (
    <div style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '20px', padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
      <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '20px', color: '#111827', margin: '0 0 4px' }}>Payment Details</h3>
      <p style={{ color: '#9CA3AF', fontSize: '13px', margin: '0 0 1.5rem' }}>Transfer to our Ethiopian bank account, then upload your slip.</p>

      {/* Bank Details */}
      <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '14px', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 700, fontSize: '11px', color: '#1D4ED8', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 12px' }}>
          🏦 Ethiopian Bank Transfer
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {Object.entries(BANK).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: '8px', fontSize: '13px' }}>
              <span style={{ color: '#6B7280', minWidth: '120px', flexShrink: 0 }}>{k}:</span>
              <span style={{ color: '#111827', fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #BFDBFE', paddingTop: '10px', marginTop: '4px', display: 'flex', gap: '8px', fontSize: '14px' }}>
            <span style={{ color: '#6B7280', minWidth: '120px', flexShrink: 0 }}>Amount:</span>
            <span style={{ color: '#1D4ED8', fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: '18px' }}>
              {price.toLocaleString()} ETB
            </span>
          </div>
          <p style={{ color: '#6B7280', fontSize: '12px', margin: '4px 0 0', fontStyle: 'italic' }}>{PLAN_LABELS[plan]}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {[
          { label: 'Full Name', name: 'fullName', type: 'text', placeholder: 'Your full name' },
          { label: 'Email Address', name: 'email', type: 'email', placeholder: 'your@email.com' },
          { label: 'Phone / WhatsApp', name: 'phone', type: 'tel', placeholder: '+251 91 000 0000' },
        ].map(({ label, name, type, placeholder }) => (
          <div key={name} style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontFamily: "'Inter'", fontWeight: 600, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>{label}</label>
            <input
              type={type} name={name} value={form[name]}
              onChange={handleChange} placeholder={placeholder} required
              className="input-field"
            />
          </div>
        ))}

        {/* File Upload */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontFamily: "'Inter'", fontWeight: 600, fontSize: '13px', color: '#374151', marginBottom: '6px' }}>
            Upload Payment Slip <span style={{ color: '#EF4444' }}>*</span>
          </label>
          <label htmlFor="slip-upload" style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            height: '110px', border: `2px dashed ${paymentSlip ? '#2563EB' : '#E5E7EB'}`,
            borderRadius: '14px', cursor: 'pointer', background: paymentSlip ? '#EFF6FF' : '#F9FAFB',
            transition: 'all 0.2s',
          }}>
            {paymentSlip ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={20} color="#2563EB" />
                <span style={{ color: '#2563EB', fontSize: '14px', fontWeight: 600 }}>{paymentSlip}</span>
              </div>
            ) : (
              <>
                <Upload size={20} color="#9CA3AF" style={{ marginBottom: '6px' }} />
                <span style={{ color: '#6B7280', fontSize: '13px', fontWeight: 500 }}>Click to upload bank transfer slip</span>
                <span style={{ color: '#9CA3AF', fontSize: '12px', marginTop: '2px' }}>JPG, PNG, or PDF — max 5MB</span>
              </>
            )}
            <input id="slip-upload" type="file" accept=".jpg,.jpeg,.png,.pdf" style={{ display: 'none' }} onChange={handleFile} required />
          </label>
        </div>

        {error && (
          <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '10px', padding: '12px', marginBottom: '1rem', color: '#B91C1C', fontSize: '13px' }}>
            {typeof error === 'string' ? error : JSON.stringify(error)}
          </div>
        )}

        <motion.button
          type="submit" disabled={status === 'loading'}
          whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary"
          style={{ width: '100%', padding: '1rem', fontSize: '15px', borderRadius: '12px', opacity: status === 'loading' ? 0.7 : 1, cursor: status === 'loading' ? 'not-allowed' : 'pointer' }}
        >
          {status === 'loading' ? 'Submitting...' : 'Confirm Booking →'}
        </motion.button>
      </form>
    </div>
  )
}
