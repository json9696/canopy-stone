import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const ease = 'cubic-bezier(.16,1,.3,1)';

export function Effects() {
  const { pathname } = useLocation();
  const bar = useRef(null);

  useLayoutEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - innerHeight || 1;
      bar.current.style.transform = `scaleX(${scrollY / max})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        const i = [...target.parentNode.children].indexOf(target);
        target.animate(
          [{ opacity: 0, translate: '0 50px', filter: 'blur(10px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }],
          { duration: 1200, delay: (i % 3) * 150, easing: ease, fill: 'backwards' },
        );
      }
    }, { threshold: 0.1 });
    document.querySelectorAll('main h2, main h3, main p, .services-grid > *, main form')
      .forEach((el) => !el.closest('.hero, .rev') && io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return <div className="progress" ref={bar} />;
}
