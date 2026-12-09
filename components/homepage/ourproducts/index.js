import Link from 'next/link'
import WorkCard from '@/components/portfolio/WorkCard'
import { getWork, featuredOf } from '@/components/portfolio/lib'
import style from './products.module.css'

// Selected work: items flagged `featured` in the admin, or the first three until any are flagged.
async function OurProducts() {
  const all = await getWork()
  const selected = featuredOf(all, 6)

  return (
    <section className={style.container} id='product'>
      <div className='width'>
        <div className={style.head}>
          <div>
            <p className='title' style={{ textAlign: 'left' }}>Selected work</p>
            <h2 className={style.heading}>Products we build, <span className='hl'>and work we share.</span></h2>
            <p className={style.lead}>Our own products, open source projects and software built for others.</p>
          </div>
          <Link href='/portfolio' className='btn2'>View portfolio →</Link>
        </div>
        {selected.length > 0 && (
          <div className={style.grid}>{selected.map((p) => <WorkCard key={p.slug || p.name} p={p} />)}</div>
        )}
      </div>
    </section>
  )
}

export default OurProducts
