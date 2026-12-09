import Link from 'next/link'

const POINTS = [
  { title: 'Product-focused engineering', text: 'We build and own our own products, so we live with every decision long after launch. That makes us careful about the things users never see.' },
  { title: 'Designed around real life', text: 'Every product starts from how people actually live and work, not from a feature list. If it does not make a day easier, it does not ship.' },
  { title: 'Built to last', text: 'Clear structure, careful testing and security from day one, so software stays dependable as it grows.' },
  { title: 'Simple on the surface', text: 'The best tools feel obvious. We put the effort into the thinking so using the result takes none.' },
  { title: 'Improving after launch', text: 'The first release is the beginning. We listen to real use and keep refining what people actually rely on.' },
  { title: 'Open to build for you', text: 'The same team and standards are available for your project, whether you are an organization or one person with a big idea.' },
]

export default function WhyUs() {
  return (
    <section className='sec-alt'>
      <div className='width'>
        <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Why solveX</p>
        <h2 className='sec-title'>An ambitious software company building products that simplify everyday life.</h2>
        <p className='sec-lead'>We are a product company first. That shapes how we build, what we care about, and how we work with the people who build with us.</p>
        <div className='grid3'>
          {POINTS.map((p, i) => (
            <div key={p.title}><span className='num'>0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></div>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href='/approach' className='btn1'>Our approach →</Link>
          <Link href='/services' className='btn2'>Our services</Link>
        </div>
      </div>
    </section>
  )
}
