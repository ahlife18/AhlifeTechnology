import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_RECIPIENT_EMAIL,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID
} from '../constants/emailjsConfig';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL
} from '../constants/contactDetails';

function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: EMAILJS_RECIPIENT_EMAIL,
        subject: `Website message from ${formData.name}`,
        message_html: `
          <div style="font-family: Arial, sans-serif;">
            <h2>New Website Message</h2>
            <p><strong>Name:</strong> ${escapeHtml(formData.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(formData.email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(formData.message)}</p>
          </div>
        `
      }, EMAILJS_PUBLIC_KEY);
      setStatus({ type: 'success', message: 'Thanks! Your message has been sent.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Footer contact message failed to send:', error);
      setStatus({ type: 'error', message: 'Your message could not be sent. Please email us directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.footer className="site-footer" style={styles.footer} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
      <div className="footer-content" style={styles.container}>
        <motion.div style={styles.brandSection} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div style={styles.brandHeader}>
            <img src="/ahlife-logo.png" alt="AHlife Technologies logo" style={styles.brandLogo} />
            <h3 style={styles.brandName}>AHLIFE TECHNOLOGIES LTD</h3>
          </div>
          <p style={styles.brandDesc}>Building software that grows with you.</p>
          <div style={styles.socialLinks} aria-label="Social media links">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow AHlife Technologies on Facebook"
              title="Facebook"
              style={styles.socialLink}
            >
              f
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow AHlife Technologies on Instagram"
              title="Instagram"
              style={styles.socialLink}
            >
              ig
            </a>
          </div>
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
          <form onSubmit={handleSubmit} style={styles.form}>
            <h3 style={styles.formTitle}>Send us a message</h3>
            <label style={styles.formLabel}>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                autoComplete="name"
                required
                style={styles.input}
              />
            </label>
            <label style={styles.formLabel}>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                autoComplete="email"
                required
                style={styles.input}
              />
            </label>
            <label style={styles.formLabel}>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="3"
                required
                style={styles.textarea}
              />
            </label>
            {status.message && (
              <p role={status.type === 'error' ? 'alert' : 'status'} style={status.type === 'error' ? styles.error : styles.success}>
                {status.message}
              </p>
            )}
            <button type="submit" disabled={loading} style={styles.submitButton}>
              {loading ? 'Sending...' : 'Send message'}
            </button>
          </form>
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
  brandHeader: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem'
  },
  brandLogo: {
    display: 'block',
    width: '130px',
    maxWidth: '40%',
    height: 'auto',
    borderRadius: '4px'
  },
  brandName: {
    fontSize: '1.2rem',
    margin: 0
  },
  brandDesc: {
    fontSize: '0.9rem',
    opacity: 0.8
  },
  socialLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    marginTop: '0.75rem'
  },
  socialLink: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    border: '1px solid rgba(255,255,255,0.22)',
    borderRadius: '50%',
    color: '#fff',
    background: 'rgba(255,255,255,0.08)',
    textDecoration: 'none',
    fontSize: '0.82rem',
    fontWeight: '900',
    textTransform: 'uppercase',
    transition: 'background 0.2s ease, transform 0.2s ease'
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
  form: {
    display: 'grid',
    gap: '0.65rem',
    maxWidth: '320px',
    marginTop: '1.25rem',
    textAlign: 'left'
  },
  formTitle: {
    margin: '0 0 0.25rem',
    fontSize: '1rem'
  },
  formLabel: {
    display: 'grid',
    gap: '0.3rem',
    fontSize: '0.85rem'
  },
  input: {
    width: '100%',
    padding: '0.6rem',
    border: '1px solid rgba(255,255,255,0.35)',
    borderRadius: '5px',
    background: 'rgba(255,255,255,0.08)',
    color: '#fff'
  },
  textarea: {
    width: '100%',
    padding: '0.6rem',
    border: '1px solid rgba(255,255,255,0.35)',
    borderRadius: '5px',
    background: 'rgba(255,255,255,0.08)',
    color: '#fff',
    resize: 'vertical'
  },
  submitButton: {
    padding: '0.7rem 1rem',
    border: 0,
    borderRadius: '5px',
    background: '#00A8B5',
    color: '#fff',
    fontWeight: '700',
    cursor: 'pointer'
  },
  error: {
    margin: 0,
    color: '#ffc3b5',
    fontSize: '0.85rem'
  },
  success: {
    margin: 0,
    color: '#b8f5d0',
    fontSize: '0.85rem'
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