import { motion } from 'framer-motion';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL
} from '../constants/contactDetails';

function Contact() {
  return (
    <motion.div className="contact-page" style={styles.container} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <motion.h1 style={styles.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>Let's Build Something Great</motion.h1>
      <motion.div className="contact-card" style={styles.card} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} whileHover={{ y: -4 }}>
        <p className="contact-description" style={styles.desc}>
          Ready to turn your idea into a working product?<br/>
          We are one call or email away.
        </p>
        <div className="contact-info" style={styles.info}>
          <p><strong>📧 Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          <p><strong>📍 Location:</strong> Ibadan, Nigeria</p>
          <p><strong>☎️ Phone:</strong> <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE_DISPLAY}</a></p>
        </div>
        <div style={styles.actions}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ ...styles.cta, ...styles.whatsapp }}>
            WhatsApp us
          </a>
          <a href={`tel:${CONTACT_PHONE}`} style={{ ...styles.cta, ...styles.call }}>
            Call us
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} style={styles.cta}>
            Email us
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

const styles = {
  container: {
    minHeight: '80vh',
    padding: '4rem 2rem',
    background: '#F7F8FA',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'center'
  },
  title: {
    fontSize: '3rem',
    color: '#0A1E3F',
    marginBottom: '2rem'
  },
  card: {
    maxWidth: '500px',
    margin: '0 auto',
    background: '#fff',
    padding: '3rem',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
  },
  desc: {
    fontSize: '1.2rem',
    color: '#4A5568',
    marginBottom: '2rem'
  },
  info: {
    textAlign: 'left',
    marginBottom: '2rem',
    lineHeight: '1.8',
    fontSize: '1.05rem'
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem'
  },
  cta: {
    display: 'inline-block',
    padding: '0.9rem 1.5rem',
    background: '#00A8B5',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: '600'
  },
  whatsapp: {
    background: '#128C7E'
  },
  call: {
    background: '#0A1E3F'
  }
};

export default Contact;