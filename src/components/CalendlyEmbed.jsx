import { useEffect } from 'react'

const CALENDLY_URLS = {
  '30min': 'https://calendly.com/bethlehem-consulting/dha-30min',
  '60min': 'https://calendly.com/bethlehem-consulting/dha-60min',
  premium: 'https://calendly.com/bethlehem-consulting/dha-premium',
}

export default function CalendlyEmbed({ plan }) {
  const url = CALENDLY_URLS[plan] || CALENDLY_URLS['60min']

  useEffect(() => {
    if (!document.querySelector('script[src*="calendly"]')) {
      const s = document.createElement('script')
      s.src = 'https://assets.calendly.com/assets/external/widget.js'
      s.async = true
      document.body.appendChild(s)
    }
  }, [])

  return (
    <div style={{ background: 'white', border: '1.5px solid #E5E7EB', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
      <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #F3F4F6', background: '#EFF6FF', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2563EB' }} />
        <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: '13px', color: '#1D4ED8', margin: 0 }}>
          Pick your preferred date and time
        </p>
      </div>
      <div
        className="calendly-inline-widget"
        data-url={`${url}?background_color=ffffff&text_color=111827&primary_color=2563eb`}
        style={{ minWidth: '320px', height: '680px' }}
      />
    </div>
  )
}
