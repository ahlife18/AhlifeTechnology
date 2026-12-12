import { motion } from 'framer-motion';

function CaseStudies() {
  const cases = [
    { 
      title: 'School Management System (SaaS)', 
      icon: '🏫',
      image: '/case-studies/school-management.png',
      desc: 'Multi-tenant platform for schools to manage attendance, results, and parent communication. Built with React, Firebase, and Paystack integration.',
      result: 'Live & onboarding first paying school.'
    },
    { 
      title: 'Higher Spiritual Paths', 
      icon: '🕯️',
      image: '/case-studies/higher-spiritual-paths.png',
      desc: 'Full E-commerce + Media platform with a podcast player, 78-card Tarot reader, and automated Guardian Angel email service.',
      result: 'Live at higherspiritualpaths.com, generating revenue.'
    },
    { 
      title: 'SecureBank (Fintech Prototype)', 
      icon: '🏦',
      image: '/case-studies/bank.png',
      desc: 'Realistic banking dashboard with OTP authentication, transaction history, and $1.5M balance display. Built with React and Node.js.',
      result: 'Demonstrated as proof-of-concept for investors.'
    },
    {
      title: 'Agricultural Operating System',
      icon: '🌾',
      image: '/case-studies/agric.png',
      desc: 'A centralised agricultural operations platform for managing farm activity, resources, and production data.',
      result: 'AgriHub infrastructure operational and ready for growth.'
    },
    { 
      title: 'AHlife Technologies LTD Website', 
      icon: '🏢',
      image: '/case-studies/ahlife-website.png',
      desc: 'Our company website with professional design, mobile responsiveness, and a lead capture form. Built with React and Framer Motion.',
      result: 'Live & fully functional.'
    },
    {
      title: 'Database',
      icon: '🗄️',
      image: '/case-studies/database.png',
      desc: 'Managed Supabase database infrastructure for AgriHub Tech, with health monitoring and cloud hosting.',
      result: 'Production database online and healthy.'
    },
    {
      title: 'Deployment',
      icon: '🚀',
      image: '/case-studies/deployment.png',
      desc: 'Vercel production deployments for AHLIFE Technology and School Frontend.',
      result: 'Latest AHLIFE Technology deployment is ready.'
    },
  ];

  return (
    <div className="case-studies-container page-cards" style={styles.container}>
      <motion.div className="page-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 style={styles.title}>Real Projects, Real Results</h1>
        <p style={styles.subtitle}>Every project we build is live, tested, and delivering real value.</p>
      </motion.div>
      <div className="case-grid" style={styles.grid}>
        {cases.map((c, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.08, duration: 0.45 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -5 }}
            style={styles.card}
          >
            {c.image ? (
            <img src={c.image} alt={`${c.title} project screenshot`} style={styles.image} />
            ) : (
            <div style={styles.icon}>{c.icon}</div>
          )}
            <h3 style={styles.cardTitle}>{c.title}</h3>
            <p style={styles.cardDesc}>{c.desc}</p>
            <p style={styles.resultLabel}><strong>Result:</strong> {c.result}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '4rem 2rem',
    background: '#fff',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'center'
  },
  title: {
    fontSize: '3rem',
    color: '#0A1E3F',
    marginBottom: '1rem'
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
    background: '#F7F8FA',
    padding: '2.5rem',
    borderRadius: '20px',
    textAlign: 'left'
  },
  image: {
    display: 'block',
    width: '100%',
    height: '200px',
    objectFit: 'contain',
    background: '#fff',
    borderRadius: '12px',
    marginBottom: '1.5rem'
  },
  icon: {
    fontSize: '3rem',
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
    lineHeight: '1.6',
    marginBottom: '1rem'
  },
  resultLabel: {
    color: '#00A8B5',
    fontSize: '0.9rem'
  }
};

export default CaseStudies;