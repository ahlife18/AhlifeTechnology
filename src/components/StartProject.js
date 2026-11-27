import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  WHATSAPP_URL
} from '../constants/contactDetails';

function StartProject() {
  const [formData, setFormData] = useState({
    serviceType: '',
    projectName: '',
    projectDescription: '',
    contactMethod: '',
    contactInfo: '',
    timeline: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [deliveryFailed, setDeliveryFailed] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setDeliveryFailed(false);

    // Validate required fields
    if (!formData.serviceType) {
      setError('Please select a service type.');
      setLoading(false);
      return;
    }
    if (!formData.projectDescription) {
      setError('Please describe your project.');
      setLoading(false);
      return;
    }
    if (!formData.contactMethod) {
      setError('Please select how we can reach you.');
      setLoading(false);
      return;
    }
    if (!formData.contactInfo) {
      setError('Please provide your contact information.');
      setLoading(false);
      return;
    }

    // ============================================
    // 📧 EMAIL THE LEAD TO YOUR INBOX
    // ============================================
    try {
      const serviceID = 'service_bksgbfs'; // Replace with your EmailJS Service ID
      const templateID = 'template_1hygtd2'; // Replace with your EmailJS Template ID
      const publicKey = '868cFAcGA6sQXfBjN'; // Replace with your EmailJS Public Key

      const emailMessage = `
        <div style="font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px;">
          <div style="background: #071426; color: white; padding: 15px; border-radius: 5px;">
            <h2 style="margin: 0;">📩 New Project Inquiry</h2>
            <p style="margin: 5px 0 0;">From AHlife Technologies LTD Website</p>
          </div>
          
          <div style="background: white; padding: 20px; margin-top: 15px; border-radius: 5px;">
            <h3 style="color: #0A1E3F;">Service Type: ${formData.serviceType}</h3>
            
            <p><strong>Project Name:</strong> ${formData.projectName}</p>
            
            <div style="margin-top: 15px;">
              <strong>Project Description:</strong>
              <p style="white-space: pre-wrap;">${formData.projectDescription}</p>
            </div>
            
            <div style="margin-top: 15px;">
              <strong>Timeline:</strong> ${formData.timeline}
            </div>
            
            <div style="margin-top: 15px; background: #f0f0f0; padding: 10px; border-radius: 5px;">
              <strong>Contact Method:</strong> ${formData.contactMethod}
            </div>
            
            <div style="margin-top: 10px;">
              <strong>Contact Info:</strong> ${formData.contactInfo}
            </div>
          </div>
        </div>
      `;

      await emailjs.send(serviceID, templateID, {
        to_email: CONTACT_EMAIL,
        subject: `New Project Inquiry: ${formData.serviceType}`,
        message_html: emailMessage
      }, publicKey);

      setSuccess(true);
    } catch (error) {
      console.error('Email sending failed:', error);
      setError('We could not submit your inquiry automatically. It has not been sent yet.');
      setDeliveryFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const inquiryMessage = [
    'New Project Inquiry - AHLife Technologies',
    `Service: ${formData.serviceType}`,
    `Project name: ${formData.projectName || 'Not provided'}`,
    `Description: ${formData.projectDescription}`,
    `Timeline: ${formData.timeline || 'Not provided'}`,
    `Preferred contact: ${formData.contactMethod || 'Not selected'}`,
    `Contact information: ${formData.contactInfo}`
  ].join('\n');
  const emailSubject = `New Project Inquiry: ${formData.serviceType}`;
  const whatsappInquiryUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(inquiryMessage)}`;
  const emailInquiryUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(inquiryMessage)}`;

  const serviceOptions = [
    { value: 'Web Application', icon: '💻', label: 'Web Application', desc: 'SaaS, Dashboards, Portals, Internal Tools' },
    { value: 'Website', icon: '🌐', label: 'Website', desc: 'Corporate Sites, Landing Pages, E-commerce' },
    { value: 'Mobile App', icon: '📱', label: 'Mobile App', desc: 'Android, iOS, Cross-Platform' },
    { value: 'API & Integration', icon: '🔗', label: 'API & Integration', desc: 'Connect services, Payments, Data Sync' },
    { value: 'UI/UX Design', icon: '🎨', label: 'UI/UX Design', desc: 'Product Design, Prototyping, User Research' },
    { value: 'DevOps & Maintenance', icon: '⚙️', label: 'DevOps & Maintenance', desc: 'Hosting, Monitoring, Security, Scaling' }
  ];

  return (
    <motion.div className="start-project-page" style={styles.container} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <motion.div className="page-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <h1 style={styles.title}>Start Your Project</h1>
        <p style={styles.subtitle}>Tell us about your vision. We'll handle the rest.</p>
      </motion.div>

      {success ? (
        <motion.div className="project-success" style={styles.successCard} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <div style={styles.successIcon}>✅</div>
          <h2>Thank You!</h2>
          <p>Your project inquiry has been received. Our team will reach out within 24 hours.</p>
          <a href="/" style={styles.homeBtn}>Back to Home</a>
        </motion.div>
      ) : (
        <motion.form className="project-form" onSubmit={handleSubmit} style={styles.form} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          {/* STEP 1: SELECT SERVICE TYPE */}
          <div style={styles.formSection}>
            <h3 style={styles.sectionTitle}>1. What type of project do you need?</h3>
            <div className="serviceGrid" style={styles.serviceGrid}>
              {serviceOptions.map((service) => (
                <motion.button
                  type="button"
                  className="service-option"
                  key={service.value}
                  onClick={() => setFormData({ ...formData, serviceType: service.value })}
                  style={{
                    ...styles.serviceCard,
                    borderColor: formData.serviceType === service.value ? '#00A8B5' : '#e2e8f0',
                    backgroundColor: formData.serviceType === service.value ? '#f0fafb' : 'white'
                  }}
                  aria-pressed={formData.serviceType === service.value}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div style={styles.serviceIcon}>{service.icon}</div>
                  <div style={styles.serviceLabel}>{service.label}</div>
                  <div style={styles.serviceDesc}>{service.desc}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* STEP 2: PROJECT NAME (Optional) */}
          <div style={styles.formSection}>
            <h3 style={styles.sectionTitle}>2. Project Name (Optional)</h3>
            <input
              type="text"
              name="projectName"
              placeholder="e.g., School Portal, Inventory System, E-commerce Store"
              value={formData.projectName}
              onChange={handleInputChange}
              style={styles.input}
            />
          </div>

          {/* STEP 3: DESCRIBE YOUR PROJECT */}
          <div style={styles.formSection}>
            <h3 style={styles.sectionTitle}>3. Describe your project (Max 2000 words)</h3>
            <textarea
              name="projectDescription"
              placeholder="Tell us about your project: What problem are you solving? Who are your users? What features do you need?"
              value={formData.projectDescription}
              onChange={handleInputChange}
              style={styles.textarea}
              maxLength="2000"
              rows="10"
              required
            />
            <div style={styles.wordCount}>
              {formData.projectDescription.length} / 2000 words
            </div>
          </div>

          {/* STEP 4: TIMELINE */}
          <div style={styles.formSection}>
            <h3 style={styles.sectionTitle}>4. Timeline (Optional)</h3>
            <select
              name="timeline"
              value={formData.timeline}
              onChange={handleInputChange}
              style={styles.select}
            >
              <option value="">Select Timeline</option>
              <option value="2-4 Weeks">2-4 Weeks</option>
              <option value="1-3 Months">1-3 Months</option>
              <option value="3-6 Months">3-6 Months</option>
              <option value="6-12 Months">6-12 Months</option>
              <option value="Flexible">Flexible</option>
            </select>
          </div>

          {/* STEP 5: CONTACT INFO */}
          <div style={styles.formSection}>
            <h3 style={styles.sectionTitle}>5. How can we reach you?</h3>
            <div className="contactOptions" style={styles.contactOptions}>
              {['WhatsApp', 'Email', 'Phone Call'].map((method) => (
                <label key={method} style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="contactMethod"
                    value={method}
                    checked={formData.contactMethod === method}
                    onChange={handleInputChange}
                    style={styles.radio}
                  />
                  {method}
                </label>
              ))}
            </div>
            <input
              type="text"
              name="contactInfo"
              placeholder="Your WhatsApp number, email address, or phone number"
              value={formData.contactInfo}
              onChange={handleInputChange}
              style={styles.input}
              required
            />
          </div>

          {error && <p role="alert" style={styles.error}>{error}</p>}
          {deliveryFailed && (
            <div style={styles.fallback}>
              <p style={styles.fallbackDescription}>
                You can still send these details directly. WhatsApp and email will open with your inquiry ready; press Send in that app to deliver it.
              </p>
              <div style={styles.fallbackActions}>
                <a href={whatsappInquiryUrl} target="_blank" rel="noopener noreferrer" style={{ ...styles.fallbackLink, ...styles.whatsappLink }}>
                  Send by WhatsApp
                </a>
                <a href={emailInquiryUrl} style={styles.fallbackLink}>
                  Send by email
                </a>
                <a href={`tel:${CONTACT_PHONE}`} style={{ ...styles.fallbackLink, ...styles.callLink }}>
                  Call us
                </a>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} style={loading ? { ...styles.submitBtn, opacity: 0.7 } : styles.submitBtn}>
            {loading ? 'Submitting...' : 'Submit Project Inquiry 🚀'}
          </button>
        </motion.form>
      )}
    </motion.div>
  );
}

const styles = {
  container: {
    padding: '4rem 2rem',
    background: '#F7F8FA',
    fontFamily: 'Inter, sans-serif',
    maxWidth: '800px',
    margin: '0 auto'
  },
  title: {
    fontSize: '2.5rem',
    color: '#0A1E3F',
    textAlign: 'center',
    marginBottom: '0.5rem'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#4A5568',
    textAlign: 'center',
    marginBottom: '3rem'
  },
  form: {
    background: 'white',
    padding: '2.5rem',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
  },
  formSection: {
    marginBottom: '2rem'
  },
  sectionTitle: {
    fontSize: '1.2rem',
    color: '#0A1E3F',
    marginBottom: '1rem'
  },
  serviceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem'
  },
  serviceCard: {
    padding: '1.5rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'all 0.3s'
  },
  serviceIcon: {
    fontSize: '2rem',
    marginBottom: '0.5rem'
  },
  serviceLabel: {
    fontWeight: '700',
    color: '#0A1E3F',
    marginBottom: '0.3rem'
  },
  serviceDesc: {
    fontSize: '0.9rem',
    color: '#4A5568'
  },
  input: {
    width: '100%',
    padding: '0.8rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    marginTop: '0.5rem'
  },
  textarea: {
    width: '100%',
    padding: '0.8rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    marginTop: '0.5rem',
    lineHeight: '1.5'
  },
  wordCount: {
    textAlign: 'right',
    fontSize: '0.8rem',
    color: '#888',
    marginTop: '0.5rem'
  },
  select: {
    width: '100%',
    padding: '0.8rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    marginTop: '0.5rem'
  },
  contactOptions: {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '0.5rem'
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1rem',
    color: '#4A5568'
  },
  radio: {
    width: 'auto'
  },
  error: {
    color: '#e53e3e',
    marginBottom: '1rem',
    fontWeight: '600'
  },
  fallback: {
    marginBottom: '1.5rem',
    padding: '1rem',
    borderRadius: '8px',
    background: '#fff8e6',
    border: '1px solid #f3d48b'
  },
  fallbackDescription: {
    margin: '0 0 1rem',
    color: '#4A5568',
    lineHeight: 1.5
  },
  fallbackActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem'
  },
  fallbackLink: {
    display: 'inline-block',
    padding: '0.7rem 1rem',
    borderRadius: '8px',
    background: '#00A8B5',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '600'
  },
  whatsappLink: {
    background: '#128C7E'
  },
  callLink: {
    background: '#0A1E3F'
  },
  submitBtn: {
    width: '100%',
    padding: '1rem',
    background: '#00A8B5',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1.1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  successCard: {
    textAlign: 'center',
    padding: '4rem 2rem',
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
  },
  successIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  homeBtn: {
    display: 'inline-block',
    marginTop: '1.5rem',
    padding: '0.8rem 2rem',
    background: '#0A1E3F',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: '600'
  }
};

export default StartProject;