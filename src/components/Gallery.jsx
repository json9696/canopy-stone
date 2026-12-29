import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const cards = [
  [12, 'landscape-design', 'Landscape Design'],
  [14, 'tree-shrub-care', 'Tree & Shrub Care'],
  [10, 'garden-installation', 'Garden Installation'],
  [3, 'seasonal-maintenance', 'Seasonal Maintenance'],
  [8, 'lawn-maintenance', 'Lawn Maintenance'],
  [1, 'outdoor-living', 'Outdoor Living'],
];

export function Gallery() {
  const section = useRef(null);
  const track = useRef(null);
  useEffect(() => {
    let frame;
    const tick = () => {
      const box = section.current.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -box.top / (box.height - innerHeight)));
      track.current.style.transform = `translateX(${-p * (track.current.scrollWidth - innerWidth)}px)`;
      for (const li of track.current.children) {
        const r = li.getBoundingClientRect();
        const d = Math.min(1, Math.abs(r.left + r.width / 2 - innerWidth / 2) / innerWidth);
        li.style.filter = `brightness(${1 - d * 0.45})`;
        li.querySelector('img').style.translate = `${-p * 22}% 0`;
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <section className="gallery" ref={section} aria-label="Our services in pictures">
      <div>
        <ul ref={track}>
          {cards.map(([n, slug, title]) => (
            <li key={slug}>
              <Link to={`/services/${slug}`}>
                <img src={`/images/photo-${n}.jpg`} alt="" />
                <span><b>{title}</b><em>Explore →</em></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
