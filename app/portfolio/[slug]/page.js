import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import CtaBand from '@/components/common/CtaBand'
import WorkCard from '@/components/portfolio/WorkCard'
import ImageCont from '@/components/common/images'
import Link from 'next/link'
import style from '@/components/portfolio/work.module.css'
import { getWork, slugOf, tagsOf, featuresOf, techOf, CATEGORY_LABELS } from '@/components/portfolio/lib'

async function find(slug) {
  const items = await getWork()
  return { items, p: items.find((x) => slugOf(x) === slug) }
}

export async function generateMetadata({ params }) {
  const { p } = await find(params.slug)
  return p ? { title: `${p.name} | solveX`, description: p.description } : { title: 'Not found | solveX' }
}

export default async function WorkDetail({ params }) {
  const { items, p } = await find(params.slug)

  if (!p) return (
    <>
      <Nav />
      <main className='ph'><div className='width'>
        <h1 className='ph-title'>Work not found</h1>
        <Link href='/portfolio' className='btn1' style={{ marginTop: '2rem' }}>← All work</Link>
      </div></main>
      <Footer />
    </>
  )

  // "More work" continues from this item in the admin order, wrapping round.
  const i = items.findIndex((x) => slugOf(x) === slugOf(p))
  const related = [...items.slice(i + 1), ...items.slice(0, i)].slice(0, 3)
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className={`width ${style.heroGrid}`}>
            <div>
              <p className={style.crumb}><Link href='/portfolio'>Portfolio</Link> &gt; {p.name}</p>
            <div style={{ marginTop: '2rem' }}>
              <ImageCont src={p.get_logo_absolute_url} alt={p.name} style={style.logoLarge} imagestyle={style.logoImg} unoptimized={true} />
            </div>
            <h1 className='ph-title'>{p.name}</h1>
            <p className='ph-lead'>{p.description}</p>
            <div className={style.tags} style={{ marginTop: '1.5rem' }}>
              {tagsOf(p).map((t) => <span key={t} className={style.tag}>{t}</span>)}
            </div>
            {techOf(p).length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Built with</p>
                <div className={style.stack}>{techOf(p).map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            )}
            <div className={style.actions}>
              <a href={p.url} target='_blank' rel='noreferrer' className='btn1'>Visit {p.name} →</a>
              {p.repo_url && <a href={p.repo_url} target='_blank' rel='noreferrer' className='btn2'>View source</a>}
            </div>
            </div>
            <div className={style.stage}>
              {p.get_screenshot_absolute_url && (
                <div className={style.browser}>
                  <div className={style.browserBar}><i /><i /><i /></div>
                  <div className={style.browserBody}>
                    <ImageCont src={p.get_screenshot_absolute_url} alt={`${p.name} screenshot`} style={style.shotFill} imagestyle={style.shotImg} unoptimized={true} />
                  </div>
                </div>
              )}
              {p.get_mobile_screenshot_absolute_url && (
                <div className={`${style.phone} ${p.get_screenshot_absolute_url ? '' : style.phoneSolo}`}>
                  <ImageCont src={p.get_mobile_screenshot_absolute_url} alt={`${p.name} on mobile`} style={style.shotFill} imagestyle={style.shotImg} unoptimized={true} />
                </div>
              )}
              {!p.get_screenshot_absolute_url && !p.get_mobile_screenshot_absolute_url && (
                <div className={style.noShot}>
                  <div className={`hairline-grid ${style.tileGrid}`} aria-hidden />
                  <span className={style.shotName} aria-hidden>{p.name}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {(p.long_description || p.repo_url) && (
          <section className='sec'>
            <div className={`width ${style.detail}`}>
              <div>
                <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>About this work</p>
                <h2 className='sec-title'>What it is</h2>
                <div className={`${style.long} ${style.paras}`} style={{ marginTop: '1.25rem' }}>
                  {(p.long_description || p.description).split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}
                </div>
              </div>
              <dl className={style.side}>
                <dt>Type</dt><dd>{CATEGORY_LABELS[p.category || 'product']}</dd>
                <dt>License</dt><dd>{p.open_source ? 'Open source' : 'Proprietary'}</dd>
                {p.repo_url && (<><dt>Source</dt><dd><a href={p.repo_url} target='_blank' rel='noreferrer'>{p.repo_url.replace(/^https?:\/\//, '')}</a></dd></>)}
              </dl>
            </div>
          </section>
        )}

        {featuresOf(p).length > 0 && (
          <section className='sec-alt'>
            <div className='width'>
              <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Highlights</p>
              <h2 className='sec-title'>What stands out</h2>
              <div className='grid3'>
                {featuresOf(p).map((f, i) => <div key={f}><span className='num'>0{i + 1}</span><p style={{ marginTop: '.75rem', fontSize: '1rem', color: 'var(--text-primary)' }}>{f}</p></div>)}
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className='sec-alt'>
            <div className='width'>
              <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>More work</p>
              <h2 className='sec-title'>Other things we have built</h2>
              <div className={style.grid} style={{ marginTop: '3rem' }}>
                {related.map((x) => <WorkCard key={slugOf(x)} p={x} />)}
              </div>
            </div>
          </section>
        )}

        <CtaBand title='Have a project in mind?' />
      </main>
      <Footer />
    </>
  )
}
