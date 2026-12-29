import * as React from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, bJ } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function Work() {
  let e = React.useRef(null),
    t = React.useRef(null);
  return (
    React.useEffect(() => {
      (window.scrollTo(0, 0),
        (document.documentElement.scrollTop = 0),
        (document.body.scrollTop = 0));
      let n = e.current,
        r = t.current;
      if (!n || !r) return;
      ScrollTrigger.refresh();
      let i = gsap.context(() => {
        let e = gsap.to(r, {
          x: () => -(r.scrollWidth - window.innerWidth + 64),
          ease: 'none',
          scrollTrigger: {
            trigger: n,
            start: 'top 120px',
            end: () => `+=${r.scrollWidth - window.innerWidth}`,
            scrub: 1,
            pin: !0,
            pinSpacing: !0,
            anticipatePin: 1,
            invalidateOnRefresh: !0,
          },
        });
        return () => {
          e.kill();
        };
      });
      return () => i.revert();
    }, []),
    (
      <section
        className="section work-page"
        style={{
          padding: '120px 0 60px 0',
        }}
      >
        <div
          className="container"
          style={{
            marginBottom: 40,
          }}
        >
          <span className="section__kicker">{'Our work'}</span>
          <h2 className="section__title">{'Recent projects'}</h2>
          <p className="section__desc">
            {
              'A selection of gardens, patios, and landscapes we’ve designed and installed across the Portland area. Each project is unique — browse the work, then get in touch about yours.'
            }
          </p>
        </div>
        <div
          ref={e}
          style={{
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <div
            className="work__gallery-wrap"
            style={{
              height: '380px',
              margin: 0,
            }}
          >
            <div className="work__gallery" ref={t}>
              {projects.map((e) => (
                <Link key={e.id} to={`/work/${e.id}`} className="work-card">
                  <div className="work-card__thumb">
                    <img src={e.img} alt="" width="900" height="700" loading="lazy" />
                    <div className="work-card__overlay" />
                  </div>
                  <div className="work-card__body">
                    <h3 className="work-card__title">{e.title}</h3>
                    <span className="work-card__place">{e.location}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="container work__more">
          <div className="work__more-grid">
            {bJ.map((e, t) => (
              <div key={t} className="work__more-item">
                <img src={e} alt="" width="700" height="500" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <div
          className="container"
          style={{
            marginTop: '80px',
          }}
        >
          <div className="work-detail__cta">
            <h3
              className="section__title"
              style={{
                color: 'var(--color-paper)',
              }}
            >
              {'Ready to transform your yard?'}
            </h3>
            <p>{'Tell us about your project and we’ll schedule a free site visit.'}</p>
            <Link to="/contact" className="btn btn--accent">
              {'Start Your Estimate'}
            </Link>
          </div>
        </div>
      </section>
    )
  );
}
