import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Ahlive Technology
      </Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link> {/* ✅ New Link */}
        <Link to="/services" style={styles.link}>Services</Link>
        <Link to="/case-studies" style={styles.link}>Case Studies</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>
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
    fontFamily: 'Inter, sans-serif'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#fff',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  logoIcon: {
    color: '#00A8B5',
    fontSize: '1.8rem'
  },
  links: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'opacity 0.3s'
  }
};

export default Navbar;