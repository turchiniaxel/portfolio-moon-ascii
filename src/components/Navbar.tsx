import { Link } from 'react-router-dom';
import { navigationConfig } from '../config';

export default function Navbar() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 40px',
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        fontFamily: "'IBM Plex Mono', monospace",
        boxSizing: 'border-box',
      }}
    >
      <Link
        to="/"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          fontSize: '18px',
          fontWeight: 400,
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          textDecoration: 'none',
        }}
      >
        {navigationConfig.brandName}
      </Link>
      <div style={{ display: 'flex', gap: '32px' }}>
        {navigationConfig.links.map((item, index) => (
          <div key={`${item.label}-${item.href}`} style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <Link
              to={`/${item.href}`}
              style={{
                fontSize: '12px',
                fontWeight: 400,
                color: '#fff',
                textTransform: 'uppercase',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                borderBottom: '1px solid transparent',
                transition: 'border-color 0.2s',
                paddingBottom: '2px',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.borderBottomColor = '#fff';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.borderBottomColor = 'transparent';
              }}
            >
              {item.label}
            </Link>
            {index < navigationConfig.links.length - 1 && (
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>·</span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
