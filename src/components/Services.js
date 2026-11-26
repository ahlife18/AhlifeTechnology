import { motion } from 'framer-motion';

function Services() {
  const services = [
    { title: 'Custom Software Development', icon: '💻', desc: 'Build custom systems that match your exact workflow. No forcing your business to fit a template.' },
    { title: 'Website Design & Development', icon: '🌐', desc: 'Performance-first websites that convert visitors into customers. Average load time < 1.8s.' },
    { title: 'Web Applications & SaaS', icon: '🚀', desc: 'Productize your ideas. MVP development in 6–8 weeks, cloud deployment, and monitoring.' },
    { title: 'UI/UX Design', icon: '🎨', desc: 'User-centered design that reduces friction and increases conversion.' },
    { title: 'API Development & Integrations', icon: '🔗', desc: 'Connect Paystack, Flutterwave, Google Maps, and your internal tools securely.' },
    { title: 'DevOps & Scaling', icon: '⚙️', desc: '99.9% uptime SLA. We host, monitor, security-patch, and scale your applications.' }
  ];

  return (
    <div className="services-container page-cards" style={styles.container}>
      <motion.div className="page-intro"
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
      >
        <h1 style={styles.title}>Our Services</h1>
        <p style={styles.subtitle}>From idea to scale. Everything you need to build, launch, and grow.</p>
      </motion.div>

      <div className="service-grid" style={styles.grid}>
        {services.map((s, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.08, duration: 0.45 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -5 }}
            style={styles.card}
          >
            <div style={styles.icon}>{s.icon}</div>
            <h3 style={styles.cardTitle}>{s.title}</h3>
            <p style={styles.cardDesc}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '4rem 2rem',
    background: '#F7F8FA',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'center',
    width: '100%'
  },
  title: {
    fontSize: '3rem',
    color: '#0A1E3F',
    marginBottom: '0.5rem'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#4A5568',
    marginBottom: '3rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  card: {
    background: '#fff',
    padding: '2.5rem',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    textAlign: 'left'
  },
  icon: {
    fontSize: '2.5rem',
    marginBottom: '1rem'
  },
  cardTitle: {
    fontSize: '1.4rem',
    color: '#0A1E3F',
    marginBottom: '1rem'
  },
  cardDesc: {
    color: '#4A5568',
    fontSize: '1rem',
    lineHeight: '1.6'
  }
};

export default Services;