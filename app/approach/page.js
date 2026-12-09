import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import CtaBand from '@/components/common/CtaBand'
import BuildLog from '@/components/common/BuildLog'

export const metadata = {
  title: 'Our Approach | solveX',
  description: 'How solveX designs, builds and looks after software, for our own products and for the teams we build for.',
}

// Draft copy: written from solveX's stated direction. Review every claim before launch.
const PRINCIPLES = [
  { title: 'Reliability', text: 'Software people can depend on every day, not just on demo day.' },
  { title: 'Scalability', text: 'Foundations that grow with your users without a rewrite.' },
  { title: 'Maintainability', text: 'Clear, tested code that is easy to own after the first release.' },
  { title: 'Security', text: 'Treated as a design input from the start, not a patch at the end.' },
  { title: 'Practical problem-solving', text: 'We choose the simplest approach that fully solves the problem.' },
  { title: 'Long-term quality', text: 'Decisions made for the product you will be running in three years.' },
]

const STAGES = [
  { title: 'Discover', text: 'We start with the people and the problem.', items: ['Interviews and a look at how work really runs', 'A written scope everyone can read', 'Honest estimates and trade-offs'] },
  { title: 'Design', text: 'We decide the shape before we build it.', items: ['Data model and architecture first', 'Interface flows you can click through', 'A plan for security and growth'] },
  { title: 'Build', text: 'We ship in usable increments.', items: ['Working demos on a regular rhythm', 'Reviewed and tested code', 'Feedback folded in as we go'] },
  { title: 'Launch & support', text: 'We stay for what comes after.', items: ['Careful release and close monitoring', 'Fixes from real-world use', 'Ongoing improvements and maintenance'] },
]

const WORKING = [
  { title: 'Plain language', text: 'No jargon walls. You always know what is happening and why.' },
  { title: 'Clear ownership', text: 'One accountable lead and a named team, so nothing falls between chairs.' },
  { title: 'Visible progress', text: 'You see working software early and often, not a big reveal at the end.' },
  { title: 'Built for your people', text: 'We design around the people who will use the software every day.' },
  { title: 'No lock-in', text: 'Documented, maintainable code that you can run, change and own.' },
  { title: 'Shared standards', text: 'Client projects get the same care as the products we run ourselves.' },
]

export default function ApproachPage() {
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Our approach</p>
            <h1 className='ph-title'>How we design, build and <span className='hl'>look after</span> software.</h1>
            <p className='ph-lead'>The same approach shapes our own products and the software we build for other people and teams.</p>
          </div>
        </section>

        <section className='sec on-dark'>
          <div className='width'>
            <div className='split-visual'>
              <div>
                <p className='eyebrow'>Principles</p>
                <h2 className='sec-title'>Software should be easier to own than it was to build.</h2>
                <p className='sec-lead'>Six commitments we hold ourselves to on every product and every project.</p>
              </div>
              <BuildLog />
            </div>
            <div className='grid3 dark'>
              {PRINCIPLES.map((p) => (
                <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>How a project runs</p>
            <h2 className='sec-title'>From first conversation to software that keeps improving</h2>
            <div className='split'>
              {STAGES.map((s, i) => (
                <div key={s.title}>
                  <span className='num' style={{ fontSize: '.75rem', fontWeight: 700, letterSpacing: '.14em', color: 'var(--orange)' }}>0{i + 1}</span>
                  <h3 style={{ marginTop: '.75rem' }}>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className='checks'>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec-alt'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Working with solveX</p>
            <h2 className='sec-title'>What it is like to build with us</h2>
            <p className='sec-lead'>Whether you are a team that needs software built or a person with an idea worth shipping, this is how we show up.</p>
            <div className='grid3'>
              {WORKING.map((w) => (
                <div key={w.title}><h3>{w.title}</h3><p>{w.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand title='Have something to build?' />
      </main>
      <Footer />
    </>
  )
}
