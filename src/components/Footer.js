import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL
} from '../constants/contactDetails';

function Footer() {
  return (
    <motion.footer className="site-footer" style={styles.footer} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
      <div className="footer-content" style={styles.container}>
        <motion.div style={styles.brandSection} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 style={styles.brandName}>AHLIFE TECHNOLOGIES LTD</h3>
          <p style={styles.brandDesc}>Building software that grows with you.</p>
        </motion.div>
        <motion.div className="footer-links" style={styles.linkSection} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/services" style={styles.link}>Services</Link>
          <Link to="/case-studies" style={styles.link}>Case Studies</Link>
        </motion.div>
        <motion.div className="footer-contact" style={styles.contactSection} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          {/* ✅ BULLETPROOF ALIGNMENT - NO FLEXBOX NEEDED */}
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📧</span>
            <a href={`mailto:${CONTACT_EMAIL}`} style={styles.textRight}>{CONTACT_EMAIL}</a>
          </div>
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📞</span>
            <a href={`tel:${CONTACT_PHONE}`} style={styles.textRight}>{CONTACT_PHONE_DISPLAY}</a>
          </div>
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>💬</span>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={styles.textRight}>WhatsApp us</a>
          </div>
          <div style={styles.contactRow}>
            <span style={styles.iconLeft}>📍</span>
            <span style={styles.textRight}>Ibadan, Nigeria</span>
          </div>
        </motion.div>
      </div>
      <div style={styles.copyright}>
        © 2026 AHLIFE TECHNOLOGIES LTD. All Rights Reserved.
      </div>
    </motion.footer>
  );
}

const styles = {
  footer: {
    width: '100%',
    background: '#0A1E3F',
    color: '#fff',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '700',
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
    display: 'inline-block',
    color: 'inherit',
    textDecoration: 'none'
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