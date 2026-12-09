import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import CtaBand from '@/components/common/CtaBand'
import WorkGrid from '@/components/portfolio/WorkGrid'
import { getWork } from '@/components/portfolio/lib'

export const metadata = {
  title: 'Work | solveX',
  description: 'Products we build, open source projects and work we have done for others.',
}

export default async function WorkPage() {
  const items = await getWork()
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Portfolio</p>
            <h1 className='ph-title'>Things we have built, <span className='hl'>shipped and shared.</span></h1>
            <p className='ph-lead'>Our own products, open source projects and software we have built for others.</p>
          </div>
        </section>
        <section className='sec'>
          <div className='width'><WorkGrid items={items} /></div>
        </section>
        <CtaBand title='Have a project in mind?' />
      </main>
      <Footer />
    </>
  )
}
