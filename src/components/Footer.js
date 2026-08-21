import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brandSection}>
          <h3 style={styles.brandName}>AHLIFE TECHNOLOGY</h3>
          <p style={styles.brandDesc}>Building software that grows with you.</p>
        </div>
        <div style={styles.linkSection}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/services" style={styles.link}>Services</Link>
          <Link to="/case-studies" style={styles.link}>Case Studies</Link>
        </div>
        <div style={styles.contactSection}>
          {/* ✅ BULLETPROOF ALIGNMENT - NO FLEXBOX NEEDED */}
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📧</span>
            <span style={styles.textRight}>hello@ahlifetech.com</span>
          </div>
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📞</span>
            <span style={styles.textRight}>+234 810 491 093</span>
          </div>
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📍</span>
            <span style={styles.textRight}>Ibadan, Nigeria</span>
          </div>
        </div>
      </div>
      <div style={styles.copyright}>
        © 2026 Ahlife Technology. All Rights Reserved.
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    width: '100%',
    background: '#0A1E3F',
    color: '#fff',
    fontFamily: 'Inter, sans-serif',
    padding: '2rem 0 0 0',
    marginTop: 'auto'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2.5rem',
    flexWrap: 'wrap',
    gap: '2rem'
  },
  brandSection: {
    flex: 1,
    minWidth: '200px'
  },
  brandName: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem'
  },
  brandDesc: {
    fontSize: '0.9rem',
    opacity: 0.8
  },
  linkSection: {
    display: 'flex',
    gap: '1.5rem',
    flexWrap: 'wrap'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.9rem',
    opacity: 0.8,
    transition: 'opacity 0.3s'
  },
  contactSection: {
    textAlign: 'right',
    minWidth: '200px'
  },
  contactRow: {
    position: 'relative', // ✅ This is key
    display: 'block',     // ✅ No flexbox needed
    marginBottom: '0.5rem',
    fontSize: '0.9rem',
    opacity: 0.8,
    textAlign: 'left'     // ✅ Always left-aligns the row
  },
  iconLeft: {
    display: 'inline-block', // ✅ Inline-block keeps things on one line
    width: '25px',
    textAlign: 'center'
  },
  textRight: {
    display: 'inline-block'  // ✅ Inline-block keeps things on one line
  },
  copyright: {
    textAlign: 'center',
    padding: '1.5rem 0',
    marginTop: '2rem',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    fontSize: '0.8rem',
    opacity: 0.8
  }
};

export default Footer;