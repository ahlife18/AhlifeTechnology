import { motion } from 'framer-motion';

function Services() {
  const services = [
    { title: '🛃 Custom Software', desc: 'Fintech, EdTech, Logistics, and internal business tools built for your exact workflow.' },
    { title: '🌐 Websites & E-commerce', desc: 'Lightning-fast websites and online stores with local payment integration (Paystack/Flutterwave).' },
    { title: '✨ SaaS Product Engineering', desc: 'From MVP to scale. We design, build, and help you productize your ideas.' },
    { title: '🎨 UI/UX Design', desc: 'User-centered design that reduces friction and increases conversion.' },
    { title: '🔐 API Development', desc: 'Connect your stack with secure, documented REST and GraphQL APIs.' },
    { title: '🧑‍💻 DevOps & Scaling', desc: 'We host, monitor, and scale your applications with 99.9% uptime SLA.' }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Services</h1>
      <div style={styles.grid}>
        {services.map((s, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            style={styles.card}
          >
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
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
    background: '#fff',
    padding: '2.5rem',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    textAlign: 'left'
  }
};

export default Services;