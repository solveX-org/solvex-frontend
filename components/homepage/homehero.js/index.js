'use client'
import style from './homehero.module.css'
import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import axios from 'axios'
import { PRODUCTS_API } from '@/utils/api'
import ImageCont from '@/components/common/images'
import { slugOf, featuredOf } from '@/components/portfolio/lib'

/* ── Animated counter ─────────────────────────────────────── */
function CountUp({ end, suffix = '' }) {
  const [count, setCount] = useState(0)

  // Hero is above the fold, so count on mount (an in-view check left it stuck at 0).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(end); return }
    let raf, t0
    const tick = (t) => {
      t0 ??= t
      const p = Math.min((t - t0) / 1200, 1)
      setCount(Math.round(end * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end])

  return <span>{count}{suffix}</span>
}

/* ── Hero ───────────────────────────────────────────────────── */
const rise = (d) => ({ '--d': `${d}s` })

function Hero() {
  const [products, setProducts] = useState([])
  const [active, setActive] = useState(0)
  useEffect(() => {
    axios.get(`${PRODUCTS_API}/products/`).then((r) => setProducts(featuredOf(r.data, 6))).catch(() => {})
  }, [])

  // Highlight steps down the product list like a live feed (skipped for reduced motion).
  useEffect(() => {
    if (products.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((a) => (a + 1) % products.length), 2200)
    return () => clearInterval(id)
  }, [products.length])

  return (
    <section className={style.container}>
      <div className={`hairline-grid ${style.grid}`} aria-hidden />
      <div className={`${style.inner} width`}>
        <div className={style.textCol}>
          <p className={`${style.badge} hero-rise`} style={rise(0)}>
            <span className={style.badgeDot} />
            Building the future of product innovation
          </p>

          <h1 className={`${style.heading} hero-rise`} style={rise(0.1)}>
            Crafting solutions that <span className='hl'>put you first.</span>
          </h1>

          <p className={`${style.subtitle} hero-rise`} style={rise(0.2)}>
            solveX designs and builds software products that make everyday life easier, and engineers custom software for teams who want it built to the same standard.
          </p>

          <div className={`${style.ctaRow} hero-rise`} style={rise(0.3)}>
            <Link href="#product" className="btn1">Explore Products →</Link>
            <Link href="/about" className={style.textLink}>About solveX</Link>
          </div>

          <div className={`${style.stats} hero-rise`} style={rise(0.4)}>
            {[
              { end: 5, suffix: '+', label: 'Products Built' },
              { end: 10, suffix: 'K+', label: 'Users Reached' },
              { end: 3, suffix: '+', label: 'Years Active' },
            ].map((s) => (
              <div key={s.label} className={style.statItem}>
                <span className={style.statNum}><CountUp end={s.end} suffix={s.suffix} /></span>
                <span className={style.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>


        <div className={`${style.mock} hero-rise`} style={rise(0.25)} aria-label='solveX products'>
          <div className={style.mockBar}>
            <span className={style.mockTitle}>Our products</span>
            <span className={style.live}><span className={style.badgeDot} />Live</span>
          </div>
          {(products.length ? products : [0, 1, 2, 3, 4, 5]).map((p, i) => p.name ? (
            <Link key={p.name} href={`/portfolio/${slugOf(p)}`} className={`${style.mockRow} ${i === active ? style.mockOn : ''}`} style={{ '--d': `${0.35 + i * 0.12}s` }}>
              <ImageCont src={p.get_logo_absolute_url} alt='' style={style.mockLogo} imagestyle={style.mockLogoImg} unoptimized={true} />
              <span className={style.mockText}>
                <span className={style.mockName}>{p.name}</span>
                <span className={style.mockDesc}>{p.description}</span>
              </span>
              <span aria-hidden className={style.mockArrow}>→</span>
            </Link>
          ) : <div key={i} className={`${style.mockRow} ${style.skel}`} />)}
          <Link href='/portfolio' className={style.mockAll}>View portfolio →</Link>
        </div>
      </div>
    </section>
  )
}

export default Hero

export const AnimatedText = ({ text, el: Wrapper = 'p', className }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { amount: 0, once: true })
  return (
    <Wrapper className={className}>
      <span className='sr-only'>{text}</span>
      <motion.span
        ref={ref}
        initial='hidden'
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ staggerChildren: 0.03 }}
        aria-hidden>
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            aria-hidden>
            {char}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  )
}
