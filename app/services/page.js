import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import CtaBand from '@/components/common/CtaBand'

export const metadata = {
  title: 'Services | solveX',
  description: 'Solution architecture and software development from the team that builds solveX products.',
}

// Draft copy: expanded from the original solveX wording. Review and adjust before launch.
const SERVICES = [
  {
    title: 'Solution Architecture',
    text: 'Strategic architecture without the overhead. We design systems that scale with your vision, built right the first time.',
    sub: 'Typical engagements',
    items: ['Technical discovery and system design', 'Choosing the right stack and integrations', 'Planning for scale, security and maintenance', 'Architecture reviews for existing products'],
  },
  {
    title: 'Software Development',
    text: 'Cutting-edge technology delivered with commitment. Every line of code crafted to exceed your expectations.',
    sub: 'Typical engagements',
    items: ['Web applications and internal tools', 'Customer-facing products and platforms', 'APIs and system integrations', 'Modernizing and extending existing software'],
  },
]

const STEPS = [
  { title: 'Discover', text: 'We learn how your work actually runs, who uses the software, and what needs to change.' },
  { title: 'Design', text: 'We shape the architecture, the data and the experience around that reality before writing code.' },
  { title: 'Build', text: 'We ship in usable increments, tested and reviewed, so you see progress early and often.' },
  { title: 'Launch', text: 'We deploy carefully, monitor closely and fix what real usage reveals.' },
  { title: 'Support', text: 'We stay for what comes after: improvements, maintenance and growth.' },
]

const STACK = [
  { title: 'Frontend', text: 'Fast, accessible interfaces that people enjoy using.' },
  { title: 'Backend', text: 'Reliable systems and clean data models behind the scenes.' },
  { title: 'APIs & integrations', text: 'Connecting your tools so information flows where it should.' },
  { title: 'Cloud & deployment', text: 'Hosting and delivery set up to stay up and stay affordable.' },
  { title: 'Automation', text: 'Taking repetitive work off people and putting it on software.' },
  { title: 'Security', text: 'Protecting your data and your users by design.' },
]

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Services</p>
            <h1 className='ph-title'>Software built to <span className='hl'>product standards.</span></h1>
            <p className='ph-lead'>Engineering services from the team that builds and runs its own products, so what we make for you is made to last.</p>
          </div>
        </section>

        <section className='sec'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>What we offer</p>
            <h2 className='sec-title'>Two ways we put engineering to work</h2>
            <div className='split'>
              {SERVICES.map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className='sub'>{s.sub}</p>
                  <ul className='checks'>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec-alt'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>How we work</p>
            <h2 className='sec-title'>From first conversation to software that keeps improving</h2>
            <div className='grid3'>
              {STEPS.map((s, i) => (
                <div key={s.title}><span className='num'>0{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec on-dark'>
          <div className='width'>
            <p className='eyebrow'>Depth across the stack</p>
            <h2 className='sec-title'>Everything a product needs, under one roof</h2>
            <div className='grid3 dark'>
              {STACK.map((s) => (
                <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand title='Have a project in mind?' />
      </main>
      <Footer />
    </>
  )
}
