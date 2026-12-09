import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import Booking from '@/components/homepage/booking'
import ContactUs from '@/components/homepage/contactus'

export const metadata = {
  title: 'Contact | solveX',
  description: 'Book a 30-minute intro call or send us a message about what you want to build.',
}

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='eyebrow' style={{ color: 'var(--text-secondary)' }}>Contact</p>
            <h1 className='ph-title'>Let&apos;s talk about what <span className='hl'>you&apos;re building.</span></h1>
            <p className='ph-lead'>
              Book a call, send a message, or email us at{' '}
              <a href='mailto:solutions@solvexng.com' style={{ color: 'var(--text-primary)', textDecoration: 'underline', textDecorationColor: 'var(--orange)', textUnderlineOffset: 4 }}>solutions@solvexng.com</a>.
            </p>
          </div>
        </section>
        <Booking />
        <ContactUs />
      </main>
      <Footer />
    </>
  )
}
