import { motion } from 'framer-motion';

function About() {
  const values = [
    "Craft: We ship code and designs we are proud of. No shortcuts.",
    "Ownership: Your business problem becomes our problem.",
    "Speed + Quality: We move fast without breaking things.",
    "Radical Transparency: Weekly demos, clear pricing, no surprises.",
    "Impact First: If it doesn't move a business metric, we don't build it."
  ];

  return (
    <div style={styles.container}>
      <motion.div 
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
      >
        <h1 style={styles.title}>About Ahlife Technology</h1>
        <p style={styles.subtitle}>
          Building Software That Grows With You.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
        style={styles.card}
      >
        <h2 style={styles.sectionTitle}>Our Mission</h2>
        <p style={styles.text}>
          At Ahlife Technology, our mission is to empower African businesses with custom software that drives efficiency, revenue, and sustainable job creation. We believe that technology should not be a luxury reserved for large corporations it should be an accessible, powerful tool that enables every entrepreneur, small business owner, and founder to compete on a global scale.

          We exist to bridge the gap between raw ideas and operational excellence. We don't just build websites or mobile apps; we build digital infrastructure that transforms how businesses think, operate, and grow. From a single corner shop in Ibadan to a logistics fleet in Lagos, our goal is to provide software that not only solves today's problems but anticipates tomorrow's opportunities. We are committed to delivering technology that is fast, secure, and deeply aligned with the unique cultural and operational realities of the African market.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, delay: 0.1 }}
        style={styles.card}
      >
        <h2 style={styles.sectionTitle}>Our Vision</h2>
        <p style={styles.text}>
          To be the most trusted product engineering partner in Africa by 2030. We envision a future where African businesses no longer depend on foreign software that fails to understand local nuances. Instead, we see a thriving ecosystem of homegrown tech companies built on software engineered right here on the continent.

          We see a future where a founder in Abuja can launch a SaaS product that serves users in London, Nairobi, and New York without leaving their desk. We see a generation of entrepreneurs who view technology as their greatest competitive advantage, not as a cost center. We see a continent where innovation is not imported but exported. By 2030, Ahlife Technology will not just be a company; we will be a movement that has sparked a new era of digital entrepreneurship across Africa and beyond.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, delay: 0.2 }}
        style={styles.card}
      >
        <h2 style={styles.sectionTitle}>Our Core Values</h2>
        <ul style={styles.list}>
          {values.map((val, i) => (
            <li key={i} style={styles.listItem}>{val}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    padding: '4rem 2rem',
    background: '#F7F8FA',
    fontFamily: 'Inter, sans-serif',
    textAlign: 'center',
    minHeight: '80vh'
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
  card: {
    maxWidth: '700px',
    margin: '0 auto 2rem',
    background: '#fff',
    padding: '2.5rem',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    textAlign: 'left'
  },
  sectionTitle: {
    color: '#0A1E3F',
    marginBottom: '1rem',
    fontSize: '1.5rem'
  },
  text: {
    color: '#4A5568',
    fontSize: '1.05rem',
    lineHeight: '1.7'
  },
  list: {
    paddingLeft: '1.5rem',
    margin: 0
  },
  listItem: {
    color: '#4A5568',
    fontSize: '1.05rem',
    lineHeight: '2',
    marginBottom: '0.5rem'
  }
};

export default About;