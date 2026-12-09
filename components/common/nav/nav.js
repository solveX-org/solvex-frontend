'use client'
import React, { useState, useEffect } from 'react'
import ImageCont from '../images'
import style from './nav.module.css'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa6'
import axios from 'axios'
import { PRODUCTS_API } from '@/utils/api'
import { slugOf, tagsOf, featuredOf } from '@/components/portfolio/lib'

const SOCIALS = [
  { label: 'Instagram', Icon: FaInstagram, href: 'https://www.instagram.com/solvexng' },
  { label: 'Facebook', Icon: FaFacebook, href: 'https://www.facebook.com/solvexng/' },
  { label: 'LinkedIn', Icon: FaLinkedin, href: 'https://www.linkedin.com/company/solvexng/' },
]

const MENUS = [
  { key: 'products', label: 'Portfolio', blurb: 'Products we build, open source and work for others.', all: { label: 'View full portfolio', href: '/portfolio' } },
  { key: 'services', label: 'Services', blurb: 'Engineering from the team behind our products.', all: { label: 'All services', href: '/services' },
    items: [{ label: 'Solution Architecture', href: '/services' }, { label: 'Software Development', href: '/services' }] },
  { key: 'company', label: 'Company', blurb: 'Who we are and how we work.', all: { label: "Let's talk", href: '/contact' },
    items: [{ label: 'About', href: '/about' }, { label: 'Our Approach', href: '/approach' }, { label: 'Blog', href: '/blog' }, { label: 'Careers', href: '/careers' }] },
]

function Nav() {
  const [toggle, setToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(null)
  const [products, setProducts] = useState([])
  const featured = featuredOf(products, 6)

  useEffect(() => {
    axios.get(`${PRODUCTS_API}/products/`).then((r) => setProducts(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = toggle ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [toggle])

  const close = () => { setOpen(null); setToggle(false) }

  return (
    <motion.nav
      className={`${style.nav} ${toggle ? style.open : scrolled ? style.blur : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      onMouseLeave={() => setOpen(null)}
      onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className={`${style.inner} width`}>
        <Link href='/' className={style.logoLink} onClick={close}>
          <ImageCont src={'/images/logo.png'} alt='solveX' style={style.logo} />
        </Link>

        <ul className={style.links}>
          {MENUS.map((m) => (
            <li key={m.key} className={`${style.menuItem} ${m.key === 'products' ? style.wide : ''}`} onMouseEnter={() => setOpen(m.key)}>
              <button
                className={style.menuBtn}
                aria-expanded={open === m.key}
                onClick={() => setOpen(open === m.key ? null : m.key)}>
                {m.label}<span className={style.chev} aria-hidden>▾</span>
              </button>
              {open === m.key && (
                <div className={`${style.panel} ${m.key === 'products' ? style.panelWide : ''}`}>
                  <div className={m.key === 'products' ? 'width' : undefined}>
                    <p className={style.panelBlurb}>{m.blurb}</p>
                    {m.key === 'products' && (
                      <div className={style.cards}>
                        {featured.map((p) => (
                          <Link key={p.name} href={`/portfolio/${slugOf(p)}`} className={style.card} onClick={close}>
                            <ImageCont src={p.get_logo_absolute_url} alt='' style={style.cardLogo} imagestyle={style.cardLogoImg} unoptimized={true} />
                            <span className={style.cardName}>{p.name}<span className={style.cardTag}>{tagsOf(p)[0]}</span></span>
                            <span className={style.cardDesc}>{p.description}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                    {m.items?.map((it) => (
                      <Link key={it.label} href={it.href} className={style.panelLink} onClick={close}>{it.label}</Link>
                    ))}
                  </div>
                  <Link href={m.all.href} className={style.panelAll} onClick={close}>
                    <span className={m.key === 'products' ? 'width' : undefined}>{m.all.label} →</span>
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ul>

        <Link href='/contact' className={style.ctaBtn} onClick={close}>Let&apos;s talk</Link>

        <button
          className={style.burger}
          onClick={() => setToggle(!toggle)}
          aria-label='Menu'
          aria-expanded={toggle}>
          <motion.span animate={toggle ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
          <motion.span animate={toggle ? { opacity: 0 } : { opacity: 1 }} />
          <motion.span animate={toggle ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} />
        </button>
      </div>

      <AnimatePresence>
        {toggle && (
          <motion.div
            className={style.mobileMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}>
            <div className={style.mobileScroll}>
              <section className={style.msec}>
                <h2 className='eyebrow'>Portfolio</h2>
                {featured.map((p) => (
                  <Link key={p.name} href={`/portfolio/${slugOf(p)}`} className={style.mrow} onClick={close}>
                    <ImageCont src={p.get_logo_absolute_url} alt='' style={style.mlogo} imagestyle={style.cardLogoImg} unoptimized={true} />
                    <span>{p.name}</span>
                  </Link>
                ))}
                <Link href='/portfolio' className={style.mall} onClick={close}>View full portfolio →</Link>
              </section>
              <section className={style.msec}>
                <h2 className='eyebrow'>Services</h2>
                <Link href='/services' className={style.mlink} onClick={close}>Solution Architecture</Link>
                <Link href='/services' className={style.mlink} onClick={close}>Software Development</Link>
              </section>
              <section className={style.msec}>
                <h2 className='eyebrow'>Company</h2>
                {MENUS[2].items.map((it) => (
                  <Link key={it.label} href={it.href} className={style.mlink} onClick={close}>{it.label}</Link>
                ))}
              </section>
              <div className={style.mobileSocials}>
                {SOCIALS.map(({ label, Icon, href }) => (
                  <a key={label} target='_blank' rel='noreferrer' href={href} aria-label={label}><Icon /></a>
                ))}
              </div>
            </div>
            <div className={style.mcta}>
              <Link href='/contact' className='btn1' style={{ width: '100%', justifyContent: 'center' }} onClick={close}>Let&apos;s talk</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Nav
