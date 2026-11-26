import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/services', 'Services'],
    ['/case-studies', 'Case Studies'],
    ['/contact', 'Contact']
  ];

  return (
    <motion.nav className="site-nav" style={styles.nav} initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
      <Link to="/" style={styles.logoLink}>
        <img src="/ahlife-logo.jpeg" alt="AHlife Technologies LTD" style={styles.logoImage} />
        <span style={styles.logoText}>AHlife <b>Technologies LTD</b></span>
      </Link>
      <motion.button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        style={styles.toggle}
        whileTap={{ scale: 0.9 }}
      >
        <span style={styles.toggleLine(menuOpen, 1)} />
        <span style={styles.toggleLine(menuOpen, 2)} />
        <span style={styles.toggleLine(menuOpen, 3)} />
      </motion.button>
      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} style={{ ...styles.links, ...(menuOpen ? styles.linksOpen : {}) }}>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={() => setMenuOpen(false)}
            style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}
          >
            {label}
          </NavLink>
        ))}
        <Link to="/start-project" onClick={() => setMenuOpen(false)} style={styles.navCta}>
          Start a project
        </Link>
      </div>
    </motion.nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '82px',
    padding: '0 max(24px, calc((100% - 1180px) / 2))',
    background: '#071426',
    color: '#fff',
    fontFamily: 'Inter, "Segoe UI", sans-serif',
    width: '100%',
    boxSizing: 'border-box',
    position: 'sticky',
    top: 0,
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
    height: '46px',
    width: '46px',
    borderRadius: '8px',
    objectFit: 'contain'
  },
  logoText: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: '#fff',
    lineHeight: '1.05'
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '26px'
  },
  link: {
    color: 'rgba(255,255,255,0.76)',
    textDecoration: 'none',
    fontSize: '0.92rem',
    fontWeight: '700'
  },
  activeLink: { color: '#fff' },
  navCta: {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '44px',
    padding: '0 18px',
    borderRadius: '7px',
    background: '#ee6a33',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.92rem',
    fontWeight: '800'
  },
  toggle: {
    display: 'none',
    width: '44px',
    height: '44px',
    border: '0',
    background: 'transparent',
    cursor: 'pointer',
    position: 'relative'
  },
  toggleLine: (open, index) => ({
    position: 'absolute',
    left: '8px',
    width: '28px',
    height: '2px',
    background: '#fff',
    transition: 'all 180ms ease',
    transform: open && index === 1 ? 'translateY(8px) rotate(45deg)' : open && index === 3 ? 'translateY(-8px) rotate(-45deg)' : 'none',
    opacity: open && index === 2 ? 0 : 1,
    top: index === 1 ? '13px' : index === 2 ? '21px' : '29px'
  }),
  linksOpen: {
    display: 'flex'
  },
};

export default Navbar;