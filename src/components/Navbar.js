import { Link } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logoLink}>
        <img src="/ahlife-logo.jpeg" alt="Ahlife Technology" style={styles.logoImage} />
        <span style={styles.logoText}>AHLIFE TECHNOLOGY</span>
      </Link>

      {/* Desktop Links (Hidden on Mobile) */}
      <div style={styles.desktopLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/services" style={styles.link}>Services</Link>
        <Link to="/case-studies" style={styles.link}>Case Studies</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>

      {/* Mobile Hamburger Menu */}
      <div style={styles.hamburger} onClick={toggleMenu}>
        {menuOpen ? '✕' : '☰'}
      </div>

      {/* Mobile Dropdown Links */}
      {menuOpen && (
        <div style={styles.mobileLinks}>
          <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/services" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/case-studies" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Case Studies</Link>
          <Link to="/contact" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.2rem 2.5rem',
    background: '#0A1E3F',
    color: '#fff',
    fontFamily: 'Inter, sans-serif',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 1000
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    color: '#fff'
  },
  logoImage: {
    height: '45px',
    width: 'auto',
    objectFit: 'contain'
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#fff'
  },
  // Desktop Links (hidden on mobile)
  desktopLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'opacity 0.3s'
  },
  // Hamburger (hidden on desktop)
  hamburger: {
    display: 'none',
    fontSize: '2rem',
    cursor: 'pointer',
    color: '#fff'
  },
  // Mobile Dropdown
  mobileLinks: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    background: '#0A1E3F',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem 2.5rem',
    gap: '1rem',
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
    animation: 'fadeIn 0.3s ease'
  },
  mobileLink: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.2rem',
    padding: '0.5rem 0',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  }
};

// Add CSS for mobile responsiveness
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @media (max-width: 768px) {
    .desktopLinks {
      display: none !important;
    }
    .hamburger {
      display: block !important;
    }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleTag);

export default Navbar;