import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import CtaBand from '@/components/common/CtaBand'
import Link from 'next/link'
import BuildLog from '@/components/common/BuildLog'

export const metadata = {
  title: 'About | solveX',
  description: 'solveX builds software products that make living easy, and engineers custom software to the same standard.',
}

// Draft copy: expanded from the original solveX wording. Review and adjust before launch.
const WHY = [
  { title: 'Software should fit the work', text: 'Good tools disappear into the task. We start from how people actually live and work, then shape the product around that, not the other way round.' },
  { title: 'Owning a product means owning its future', text: 'We run our own products, so we feel every decision long after launch. That keeps us honest about quality, speed and maintenance.' },
  { title: 'The first release is the beginning', text: 'Launch day is when real feedback starts. We ship in usable steps and keep improving what people actually use.' },
]

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>About us</p>
            <h1 className='ph-title'>Making living easy. <span className='hl'>One product at a time.</span></h1>
            <p className='ph-lead'>
              solveX is a software company that builds its own products and engineers custom software for others, where technology meets purpose and innovation meets you.
            </p>
          </div>
        </section>

        <section className='sec'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>What we do</p>
            <h2 className='sec-title'>Two kinds of work, one engineering standard</h2>
            <div className='split'>
              <div>
                <h3>Build and own software products</h3>
                <p>We design, launch and run products that make everyday life easier. Because we own them, we live with every engineering decision, and that makes us better at building yours.</p>
                <Link href='/#product' className='btn2' style={{ marginTop: '1.75rem' }}>See our products</Link>
              </div>
              <div>
                <h3>Engineer software for organizations</h3>
                <p>From solution architecture to full software development, we bring the same standards to the systems you need built, from first conversation to a product that keeps improving.</p>
                <Link href='/services' className='btn2' style={{ marginTop: '1.75rem' }}>Our services</Link>
              </div>
            </div>
          </div>
        </section>

        <section className='sec-alt'>
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Why we build our own software</p>
            <h2 className='sec-title'>An ambitious company building products that simplify everyday life</h2>
            <div className='grid3'>
              {WHY.map((w, i) => (
                <div key={w.title}><span className='num'>0{i + 1}</span><h3>{w.title}</h3><p>{w.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec on-dark'>
          <div className='width split-visual'>
            <div>
              <p className='eyebrow'>Our approach</p>
              <h2 className='sec-title'>Software should be easier to own than it was to build.</h2>
              <p className='sec-lead'>See the principles, the process and the working style behind every product we launch and every project we take on.</p>
              <Link href='/approach' className='btn1' style={{ marginTop: '2rem' }}>How we work →</Link>
            </div>
            <BuildLog />
          </div>
        </section>

        <section className='sec'>
          <div className='width split-visual'>
            <div>
              <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Join us</p>
              <h2 className='sec-title'>Build software people rely on</h2>
              <p className='sec-lead'>We are always interested in people who care about craft and about the people their work serves.</p>
            </div>
            <div className='split' style={{ marginTop: 0, gridTemplateColumns: '1fr' }}>
              <div>
                <h3>Open roles</h3>
                <p>See where you could fit, or tell us how you would like to help.</p>
                <Link href='/careers' className='btn2' style={{ marginTop: '1.75rem' }}>See open roles</Link>
              </div>
            </div>
          </div>
        </section>

        <CtaBand title='Get in touch' />
      </main>
      <Footer />
    </>
  )
}
