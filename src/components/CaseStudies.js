import { motion } from 'framer-motion';

function CaseStudies() {
  const cases = [
    { title: 'LogiTrack', icon: '💻', label: 'LogiTrack', desc: 'Real-time logistics dashboard. Reporting time down 70%. Fuel costs down 18%.' },
    { title: '📖\nEduSphere', desc: 'Edtech platform. 5,200+ students onboarded. 32% revenue increase.' },
    { title: '🏬\nShopKudi', desc: 'E-commerce + WhatsApp sync. 3x online sales in 4 months.' },
    { title: '❤️‍🩹\nHealthLink', desc: 'Clinic management. Patient wait time reduced from 45min to 18min.' },
    { title: '🧑‍🌾\nAgriConnect', desc: 'Farmer onboarding. 12,000 farmers in 8 weeks. 98% data accuracy.' },
    { title: '🤝\nAgency Partner', desc: 'White-label engineering for UK agency. $84,000 contract value.' }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Case Studies</h1>
      <div style={styles.grid}>
        {cases.map((c, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            style={styles.card}
          >
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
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
    marginBottom: '3rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  card: {
    background: '#F7F8FA',
    padding: '2.5rem',
    borderRadius: '20px'
  }
};

export default CaseStudies;