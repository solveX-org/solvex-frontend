// Inline Cal.com embed (plain iframe, no extra dependency).
const CAL = 'https://cal.com/solvexorg/30min'

export default function Booking() {
  return (
    <section className='sec-alt' id='book' style={{ scrollMarginTop: '5rem' }}>
      <div className='width'>
        <div className='split-visual' style={{ alignItems: 'end' }}>
          <div>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Book a call</p>
            <h2 className='sec-title'>A 30-minute intro call</h2>
            <p className='sec-lead'>
              Tell us what you are building, or what you would like us to build. We will share how we would approach it and what working together could look like. No preparation needed and no obligation.
            </p>
          </div>
          <div>
            <ul className='checks' style={{ marginTop: 0 }}>
              <li>Teams that need software built or modernized</li>
              <li>People with a product idea to shape</li>
              <li>Open source and partnership conversations</li>
            </ul>
            <p style={{ marginTop: '1.25rem', fontSize: '.875rem' }}>
              <a href={CAL} target='_blank' rel='noreferrer' style={{ textDecoration: 'underline', textDecorationColor: 'var(--orange)', textUnderlineOffset: 4 }}>
                Open the calendar in a new tab
              </a>
            </p>
          </div>
        </div>

        <div style={{ marginTop: '3rem', overflow: 'hidden', background: '#fff', border: '1px solid var(--border)', borderRadius: 24 }}>
          <iframe
            title='Book a 30-minute call with solveX'
            src={`${CAL}?embed=true&layout=month_view&theme=light`}
            loading='lazy'
            style={{ display: 'block', width: '100%', height: 'min(46rem, 90vh)', minHeight: 640, border: 0 }} />
        </div>
      </div>
    </section>
  )
}
