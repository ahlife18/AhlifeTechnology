import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logoLink}>
        <img src="/ahlife-logo.jpeg" alt="Ahlife Technology" style={styles.logoImage} />
        <span style={styles.logoText}>AHLIFE TECHNOLOGY</span>
      </Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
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
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',           /* Space between the logo and the text */
    textDecoration: 'none',
    color: '#fff'
  },
  logoImage: {
    height: '50px',
    width: 'auto',
    objectFit: 'contain'
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    fontFamily: 'Inter, sans-serif',
    color: '#fff'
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