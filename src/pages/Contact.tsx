import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { gsap } from '../lib/gsap'
import { motion, AnimatePresence } from 'motion/react'
import { Check, Phone, Mail, MapPin, Clock } from 'lucide-react'

const services = [
  'Landscape design',
  'Lawn maintenance',
  'Garden installation',
  'Irrigation systems',
  'Hardscaping',
  'Outdoor living spaces',
  'Tree & shrub care',
  'Seasonal maintenance',
  'Not sure yet',
]

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [service, setService] = useState('')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact__fade', {
        y: 50,
        autoAlpha: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
      })
    })

    return () => ctx.revert()
  }, [])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    // Simulated async submission — no backend configured yet.
    await new Promise((r) => setTimeout(r, 900))
    // Basic honeypot check: bots that fill the hidden field get "sent" without real action.
    if (data.get('company')) {
      setStatus('sent')
      form.reset()
      return
    }
    setStatus('sent')
    form.reset()
    setService('')
  }

  return (
    <section className="section section--narrow contact">
      <div className="container">
        <div className="contact__head contact__fade">
          <span className="section__kicker">Contact</span>
          <h1 className="section__title">Let’s talk about your yard</h1>
          <p className="section__desc">
            Tell us a little about your project and we’ll get back to you within two business
            days. Prefer to talk it through? Call us — a real person picks up.
          </p>
        </div>

        <div className="contact__layout">
          <form className="contact__form contact__fade" onSubmit={handleSubmit}>
            <h2 className="contact__form-title">Request an estimate</h2>

            <div className="contact__field-row">
              <div className="contact__field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-phone">Phone</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(503) 555-0000"
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-service">What do you need?</label>
              <select
                id="contact-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">Select a service…</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Tell us about your project</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Roughly where you are, the size of the space, and what you’re hoping for."
              />
            </div>

            {/* Honeypot — hidden from users, catches bots */}
            <div className="contact__hp" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" className="btn btn--accent contact__submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send request'}
            </button>

            <AnimatePresence>
              {status === 'sent' && (
                <motion.div
                  className="contact__success"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                >
                  <Check size={18} aria-hidden="true" />
                  <div>
                    <strong>Thanks — your request is in.</strong>
                    <p>We’ll reply within two business days. For anything urgent, call us directly.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="contact__privacy">
              We’ll only use your details to reply to your request. No newsletters, no sharing.
            </p>
          </form>

          <aside className="contact__aside contact__fade">
            <div className="contact__aside-card">
              <h2 className="contact__aside-title">Get in touch</h2>
              <ul className="contact__list">
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <a href="tel:+15035550148">(503) 555-0148</a>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <a href="mailto:hello@canopyandstone.com">hello@canopyandstone.com</a>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span>2418 SE Ankeny St, Portland, OR 97214</span>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <span>Mon–Fri 7am–5pm · Sat by appointment</span>
                </li>
              </ul>
            </div>

            <div className="contact__aside-card contact__aside-card--dark">
              <h2 className="contact__aside-title">What happens next</h2>
              <ol className="contact__steps">
                <li>We reply within two business days.</li>
                <li>We visit your property and walk it with you.</li>
                <li>You get a clear, itemized estimate.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
