import Nav from '@/components/common/nav/nav'
import CtaBand from '@/components/common/CtaBand'
import Footer from '@/components/common/footer/index'
import JobCard from '@/components/careers/JobCard'
import style from '@/components/careers/careers.module.css'
import { CAREERS_API } from '@/utils/api'

const apiLink = `${CAREERS_API}/careers/`

async function getJobs() {
  try {
    const res = await fetch(apiLink, { next: { revalidate: 60 } })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export const metadata = {
  title: 'Careers | solveX',
  description: 'Join the solveX team. See our open roles.',
}

export default async function CareersPage() {
  const jobs = await getJobs()

  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='title' style={{ textAlign: 'left' }}>Careers</p>
            <h1 className='ph-title'>Build with <span className='hl'>us.</span></h1>
            <p className='ph-lead'>Help us solve real problems. See where you could fit.</p>
          </div>
        </section>
        <div className={`width ${style.listWrap}`}>
          {jobs.length === 0
            ? <p className={style.empty}>No open roles right now. Check back soon.</p>
            : <div className={style.list}>{jobs.map(job => <JobCard key={job.slug} job={job} />)}</div>}
        </div>
      </main>
      <CtaBand title='Don&apos;t see your role? Say hello.' />
      <Footer />
    </>
  )
}
