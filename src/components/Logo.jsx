import { Link } from 'react-router-dom';

export function Logo({ className: e = '' }) {
  return (
    <Link to="/" className={`logo ${e}`} aria-label="Canopy & Stone Landscape Design home">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 6c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z"
          stroke="#273028"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 18l2 2 4-4"
          stroke="#6E8B5F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 22c0-1.1 0.9-2 2-2s2 0.9 2 2-0.9 2-2 2-2-0.9-2-2z"
          stroke="#273028"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span
        style={{
          fontFamily: 'Georgia, serif',
          fontWeight: '600',
          fontSize: '1.15rem',
          letterSpacing: '-0.01em',
        }}
      >
        {'Canopy & Stone'}
      </span>
    </Link>
  );
}
