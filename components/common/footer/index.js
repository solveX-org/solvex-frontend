import style from './footer.module.css'
import ImageCont from '../images'
import Link from 'next/link'
import { FaInstagram, FaFacebook, FaLinkedin, FaBriefcase, FaPenNib, FaCircleInfo, FaCompass, FaLayerGroup, FaEnvelope, FaCode } from 'react-icons/fa6'

const COLUMNS = [
  { title: 'Company', links: [
    { label: 'About', href: '/about', Icon: FaCircleInfo },
    { label: 'Our Approach', href: '/approach', Icon: FaCompass },
    { label: 'Careers', href: '/careers', Icon: FaBriefcase },
    { label: 'Blog', href: '/blog', Icon: FaPenNib },
    { label: 'Contact', href: '/contact', Icon: FaEnvelope },
  ] },
  { title: 'Explore', links: [
    { label: 'Portfolio', href: '/portfolio', Icon: FaLayerGroup },
    { label: 'Services', href: '/services', Icon: FaCode },
  ] },
]

const SOCIALS = [
  { label: 'Instagram', Icon: FaInstagram, href: 'https://www.instagram.com/solvexng' },
  { label: 'Facebook', Icon: FaFacebook, href: 'https://www.facebook.com/solvexng/' },
  { label: 'LinkedIn', Icon: FaLinkedin, href: 'https://www.linkedin.com/company/solvexng/' },
]

function Footer() {
  return (
    <footer className={style.container}>
      <div className={`width ${style.inner}`}>
        <div className={style.brand}>
          <Link href='/'>
            <ImageCont src={'/images/logo.png'} alt={'solveX'} style={style.logo} />
          </Link>
          <p className={style.tagline}>Crafting solutions that put you first.</p>
          <a href='mailto:solutions@solvexng.com' className={style.mail}>solutions@solvexng.com</a>
        </div>

        {COLUMNS.map((c) => (
          <nav key={c.title} className={style.col} aria-label={c.title}>
            <h3 className='eyebrow'>{c.title}</h3>
            <ul>
              {c.links.map(({ label, href, Icon }) => (
                <li key={label}><Link href={href}><Icon aria-hidden />{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={style.col}>
          <h3 className='eyebrow'>Follow</h3>
          <ul>
            {SOCIALS.map(({ label, Icon, href }) => (
              <li key={label}>
                <a target='_blank' rel='noreferrer' href={href}><Icon aria-hidden />{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={style.barWrap}>
        <div className={`width ${style.bar}`}>
          <p>&copy; {new Date().getFullYear()} solveX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
