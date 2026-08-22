import { motion } from 'framer-motion';

function Home() {
  return (
    <div style={styles.container}>
      <motion.div 
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        style={styles.hero}
      >
        <h1 style={styles.title}>
          Building Software That <span style={{ color: '#00A8B5' }}>Grows With You</span>
        </h1>
        <p style={styles.subtitle}>
          AHLIFE TECHNOLOGY is a Nigerian product engineering company.<br />
          We build custom software that makes businesses faster, more profitable, and easier to run.
        </p>
        <a href="/start-project" style={styles.cta}>Start Your Project →</a>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        style={styles.stats}
      >
        {/* ✅ HONEST STATS - MATCHING YOUR REAL PORTFOLIO */}
        <div style={styles.statItem}><h3>4+</h3><p>Projects Delivered</p></div>
        <div style={styles.statItem}><h3>6+</h3><p>Years Experience</p></div>
        <div style={styles.statItem}><h3>100%</h3><p>On-Time Delivery</p></div>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '80vh',
    background: '#F7F8FA',
    fontFamily: 'Inter, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  hero: {
    textAlign: 'center',
    padding: '6rem 2rem',
    maxWidth: '800px'
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: '800',
    color: '#0A1E3F',
    marginBottom: '1.5rem',
    lineHeight: '1.2'
  },
  subtitle: {
    fontSize: '1.3rem',
    color: '#4A5568',
    marginBottom: '2.5rem',
    lineHeight: '1.7'
  },
  cta: {
    display: 'inline-block',
    padding: '1rem 2.5rem',
    background: '#00A8B5',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '50px',
    fontWeight: '600',
    fontSize: '1.1rem',
    transition: 'transform 0.2s'
  },
  stats: {
    display: 'flex',
    gap: '4rem',
    padding: '3rem 2rem',
    borderTop: '1px solid #E2E8F0',
    width: '100%',
    justifyContent: 'center'
  },
  statItem: {
    textAlign: 'center'
  }
};

export default Home;