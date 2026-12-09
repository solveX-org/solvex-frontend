import Link from 'next/link'

export default function CtaBand({ title = 'Where would you like to begin?' }) {
  return (
    <section className='sec' style={{ position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border)' }}>
      <div className='hairline-grid' aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none', WebkitMaskImage: 'radial-gradient(ellipse at bottom, black, transparent 70%)', maskImage: 'radial-gradient(ellipse at bottom, black, transparent 70%)' }} />
      <div className='width' style={{ position: 'relative' }}>
        <p className='eyebrow' style={{ color: 'var(--orange)' }}>Get started</p>
        <h2 className='ph-title' style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.25rem)' }}>{title}</h2>
        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href='/contact#book' className='btn1'>Book a call →</Link>
          <Link href='/contact' className='btn2'>Send a message</Link>
        </div>
        <p style={{ marginTop: '2rem', fontSize: '.9375rem', color: 'var(--text-secondary)' }}>
          Or email <a href='mailto:solutions@solvexng.com' style={{ color: 'var(--text-primary)', textDecoration: 'underline', textDecorationColor: 'var(--orange)', textUnderlineOffset: 4 }}>solutions@solvexng.com</a>
        </p>
      </div>
    </section>
  )
}
