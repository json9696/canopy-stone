import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { _Y, CY, TY, EY } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  let [e, t] = React.useState('idle'),
    [n, r] = React.useState('');
  return (
    React.useEffect(() => {
      let e = gsap.context(() => {
        gsap.from('.contact__fade', {
          y: 50,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      });
      return () => e.revert();
    }, []),
    (
      <section className="section section--narrow contact">
        <div className="container">
          <div className="contact__head contact__fade">
            <span className="section__kicker">{'Contact'}</span>
            <h1 className="section__title">{'Let’s talk about your yard'}</h1>
            <p className="section__desc">
              {
                'Tell us a little about your project and we’ll get back to you within two business days. Prefer to talk it through? Call us — a real person picks up.'
              }
            </p>
          </div>
          <div className="contact__layout">
            <form
              className="contact__form contact__fade"
              onSubmit={async function (e) {
                e.preventDefault();
                let n = e.currentTarget,
                  i = new FormData(n);
                (t('sending'),
                  await new Promise((e) => setTimeout(e, 900)),
                  i.get('company') ? (t('sent'), n.reset()) : (t('sent'), n.reset(), r('')));
              }}
            >
              <h2 className="contact__form-title">{'Request an estimate'}</h2>
              <div className="contact__field-row">
                <div className="contact__field">
                  <label htmlFor="contact-name">{'Name'}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required={!0}
                    placeholder="Your name"
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-phone">{'Phone'}</label>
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
                <label htmlFor="contact-email">{'Email'}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required={!0}
                  placeholder="you@example.com"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-service">{'What do you need?'}</label>
                <select
                  id="contact-service"
                  name="service"
                  value={n}
                  onChange={(e) => r(e.target.value)}
                >
                  <option value="">{'Select a service…'}</option>
                  {EY.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>
              <div className="contact__field">
                <label htmlFor="contact-message">{'Tell us about your project'}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Roughly where you are, the size of the space, and what you’re hoping for."
                />
              </div>
              <div className="contact__hp" aria-hidden="true">
                <label htmlFor="contact-company">{'Company'}</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <button
                type="submit"
                className="btn btn--accent contact__submit"
                disabled={e === 'sending'}
              >
                {e === 'sending' ? 'Sending…' : 'Send request'}
              </button>
              <AnimatePresence>
                {e === 'sent' && (
                  <motion.div
                    className="contact__success"
                    initial={{
                      opacity: 0,
                      y: -8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    role="status"
                  >
                    <_Y size={18} aria-hidden="true" />
                    <div>
                      <strong>{'Thanks — your request is in.'}</strong>
                      <p>
                        {
                          'We’ll reply within two business days. For anything urgent, call us directly.'
                        }
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <p className="contact__privacy">
                {
                  'We’ll only use your details to reply to your request. No newsletters, no sharing.'
                }
              </p>
            </form>
            <aside className="contact__aside contact__fade">
              <div className="contact__aside-card">
                <h2 className="contact__aside-title">{'Get in touch'}</h2>
                <ul className="contact__list">
                  <li>
                    <TY size={18} aria-hidden="true" />
                    <a href="tel:+15035550148">{'(503) 555-0148'}</a>
                  </li>
                  <li>
                    <xY size={18} aria-hidden="true" />
                    <a href="mailto:hello@canopyandstone.com">{'hello@canopyandstone.com'}</a>
                  </li>
                  <li>
                    <CY size={18} aria-hidden="true" />
                    <span>{'2418 SE Ankeny St, Portland, OR 97214'}</span>
                  </li>
                  <li>
                    <yY size={18} aria-hidden="true" />
                    <span>{'Mon–Fri 7am–5pm · Sat by appointment'}</span>
                  </li>
                </ul>
              </div>
              <div className="contact__aside-card contact__aside-card--dark">
                <h2 className="contact__aside-title">{'What happens next'}</h2>
                <ol className="contact__steps">
                  <li>{'We reply within two business days.'}</li>
                  <li>{'We visit your property and walk it with you.'}</li>
                  <li>{'You get a clear, itemized estimate.'}</li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    )
  );
}
