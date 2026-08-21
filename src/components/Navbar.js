import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect if user is on mobile/tablet
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1025); // Tablet & mobile
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  // If on mobile, show hamburger. If on desktop, show links.
  const showDesktopLinks = !isMobile;
  const showHamburger = isMobile || menuOpen;

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logoLink}>
        <img src="/ahlife-logo.jpg" alt="Ahlife Technology" style={styles.logoImage} />
        <span style={styles.logoText}>Ahlife Technology</span>
      </Link>

      {/* Desktop Links (only shown on desktop) */}
      {showDesktopLinks && (
        <div style={styles.desktopLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/services" style={styles.link}>Services</Link>
          <Link to="/case-studies" style={styles.link}>Case Studies</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
        </div>
      )}

      {/* Hamburger (shown on mobile/tablet OR when menu is open) */}
      {showHamburger && (
        <div style={styles.hamburger} onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </div>
      )}

      {/* Mobile Dropdown */}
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
  desktopLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500'
  },
  hamburger: {
    fontSize: '2rem',
    cursor: 'pointer',
    color: '#fff'
  },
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
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
  },
  mobileLink: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.2rem',
    padding: '0.5rem 0',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  }
};

export default Navbar;