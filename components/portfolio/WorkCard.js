import Link from 'next/link'
import ImageCont from '@/components/common/images'
import style from './work.module.css'
import { slugOf, tagsOf, techOf } from './lib'

// Screenshot area on top (falls back to a branded tile), logo chip overlapping its corner.
export default function WorkCard({ p }) {
  const shot = p.get_screenshot_absolute_url
  return (
    <Link href={`/portfolio/${slugOf(p)}`} className={style.card}>
      <div className={style.shot}>
        {shot
          ? <ImageCont src={shot} alt='' style={style.shotFill} imagestyle={style.shotImg} unoptimized={true} />
          : <>
              <div className={`hairline-grid ${style.tileGrid}`} aria-hidden />
              <span className={style.shotName} aria-hidden>{p.name}</span>
            </>}
        <ImageCont src={p.get_logo_absolute_url} alt='' style={style.logo} imagestyle={style.logoImg} unoptimized={true} />
      </div>
      <h3 className={style.name}>{p.name}</h3>
      <p className={style.desc}>{p.description}</p>
      <div className={style.tags}>{tagsOf(p).map((t) => <span key={t} className={style.tag}>{t}</span>)}</div>
      {techOf(p).length > 0 && (
        <p className={style.tech}>{techOf(p).slice(0, 4).join(' · ')}</p>
      )}
    </Link>
  )
}
