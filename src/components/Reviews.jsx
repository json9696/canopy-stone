import { ReviewRows } from './ReviewRows.jsx';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { EJ } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function Reviews() {
  return (
    React.useEffect(() => {
      let e = gsap.context(() => {
        gsap.from('.reviews-fade', {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });
      return () => e.revert();
    }, []),
    (
      <section className="section section--narrow reviews-page">
        <div className="container">
          <div className="section__head reviews-fade">
            <span className="section__kicker">{'Client reviews'}</span>
            <h2 className="section__title">{'What our clients say'}</h2>
            <p className="section__desc">
              {
                'Real words from real neighbors across Portland and the Willamette Valley. Every review below is from a completed project.'
              }
            </p>
          </div>
          <div className="reviews-summary reviews-fade">
            <div className="reviews-stat">
              <span className="reviews-stat-number">{'4.9'}</span>
              <span className="reviews-stat-label">{'Average Rating'}</span>
            </div>
            <div className="reviews-stat">
              <span className="reviews-stat-number">{'280+'}</span>
              <span className="reviews-stat-label">{'Gardens Completed'}</span>
            </div>
            <div className="reviews-stat">
              <span className="reviews-stat-number">{'14+'}</span>
              <span className="reviews-stat-label">{'Years in Business'}</span>
            </div>
          </div>
          <ReviewRows reviews={EJ} />
          <div
            className="cta__wrap reviews-fade"
            style={{
              marginTop: '80px',
            }}
          >
            <div className="cta__copy">
              <h2
                className="section__title"
                style={{
                  color: 'var(--color-paper)',
                }}
              >
                {'Ready to join them?'}
              </h2>
              <p className="section__desc">
                {'Schedule a free site visit and see what your yard could become.'}
              </p>
            </div>
            <Link to="/contact" className="btn btn--accent btn--lg">
              {'Request an Estimate'}
            </Link>
          </div>
        </div>
      </section>
    )
  );
}
