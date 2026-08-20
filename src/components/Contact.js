
function Contact() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Let's Build Something Great</h1>
      <div style={styles.card}>
        <p style={styles.desc}>
          Ready to turn your idea into a working product?<br/>
          We are one call or email away.
        </p>
        <div style={styles.info}>
          <p><strong>📧 Email:</strong> hello@ahlifetech.com</p>
          <p><strong>📍 Location:</strong> Ibadan, Nigeria</p>
          <p><strong>☎️ Phone:</strong> +234(081)08491093</p>
        </div>
        <a href="mailto:hello@ahlifetech.com" style={styles.cta}>Send a Message →</a>
      </div>
    </div>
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
  cta: {
    display: 'inline-block',
    padding: '1rem 2.5rem',
    background: '#00A8B5',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '50px',
    fontWeight: '600'
  }
};

export default Contact;