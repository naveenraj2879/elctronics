import { useEffect } from 'react'

export function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-check">✓</span>
      {message}
    </div>
  )
}

export function Footer() {
  return (
    <footer style={{
      background: '#0f0f0f',
      color: '#a0a0a0',
      padding: '3rem 2rem 2rem',
      marginTop: '4rem',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '2rem',
        maxWidth: 1200,
        margin: '0 auto 2rem',
      }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
            Nex<span style={{ color: '#93c5fd' }}>us</span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7 }}>
            Premium electronics for people who take their tools seriously.
          </p>
        </div>
        {[
          { heading: 'Shop',    links: ['All Products', 'New Arrivals', 'Deals', 'Brands'] },
          { heading: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog'] },
          { heading: 'Support', links: ['Help Centre', 'Returns', 'Warranty', 'Contact'] },
        ].map(col => (
          <div key={col.heading}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '1rem' }}>
              {col.heading}
            </p>
            {col.links.map(l => (
              <p key={l} style={{ fontSize: 13, marginBottom: 8, cursor: 'pointer', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = ''}>
                {l}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div style={{
        borderTop: '1px solid #222',
        paddingTop: '1.5rem',
        textAlign: 'center',
        fontSize: 12,
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        © 2025 Nexus Electronics. All rights reserved.
      </div>
    </footer>
  )
}

export function TrustBar() {
  const items = [
    ['🚚', 'Free Shipping',   'On orders over ₹4,999'],
    ['↩',  '30-Day Returns',  'Hassle-free returns'],
    ['🔒', 'Secure Payment',  'Encrypted checkout'],
    ['⭐', 'Top Rated',       '4.8 avg store rating'],
  ]
  return (
    <div style={{ background: '#fff', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        {items.map(([icon, title, sub], i) => (
          <div key={title} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '1rem 1.5rem',
            borderRight: i < items.length - 1 ? '1px solid var(--color-border)' : 'none',
          }}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-black)' }}>{title}</p>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
