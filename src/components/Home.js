import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

function Home() {
  const capabilities = [
    ['01', 'Product engineering', 'Web applications and SaaS platforms engineered around your users and operations.'],
    ['02', 'Digital experiences', 'Fast, distinctive websites that establish trust and convert the right customers.'],
    ['03', 'Systems & integrations', 'APIs, cloud systems and integrations that keep your business connected and secure.']
  ];

  return (
    <main>
      <section className="mission-banner" aria-label="Our mission">
        <div className="mission-banner-track">
          <p className="mission-banner-copy">
            At AHlife Technologies LTD, our mission is to empower African businesses with custom software that drives efficiency, revenue, and sustainable job creation. We believe that technology should not be a luxury reserved for large corporations; it should be an accessible, powerful tool that enables every entrepreneur, small business owner, and founder to compete on a global scale.
          </p>
          <p className="mission-banner-copy" aria-hidden="true">
            At AHlife Technologies LTD, our mission is to empower African businesses with custom software that drives efficiency, revenue, and sustainable job creation. We believe that technology should not be a luxury reserved for large corporations; it should be an accessible, powerful tool that enables every entrepreneur, small business owner, and founder to compete on a global scale.
          </p>
        </div>
      </section>
      <section className="hero-section">
        <div className="hero-grid container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="eyebrow">Product engineering partner</span>
            <h1>Digital products built for <em>real growth.</em></h1>
            <p className="hero-copy">
              AHLIFE TECHNOLOGIES LTD designs and engineers secure, scalable software for ambitious businesses across Africa and beyond.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/start-project">Start a project <span aria-hidden="true">→</span></Link>
              <Link className="btn btn-secondary" to="/case-studies">Explore our work</Link>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.12 }}>
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="product-window">
              <div className="window-bar"><span /><span /><span /></div>
              <div className="window-body">
                <div className="window-sidebar"><i /><i /><i /><i /></div>
                <div className="window-content">
                  <div className="metric-row">
                    <div><small>Growth</small><strong>+38%</strong></div>
                    <div><small>Users</small><strong>12.4k</strong></div>
                  </div>
                  <div className="chart-bars">
                    {[42, 58, 48, 76, 64, 88, 96].map((height, index) => (
                      <motion.span key={index} initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ duration: 0.5, delay: 0.45 + index * 0.08 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="proof-bar">
        <motion.div className="container proof-grid" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
          {[
            ['4+', 'Products delivered'],
            ['6+', 'Years of experience'],
            ['100%', 'Client focus'],
            ['24/7', 'Product thinking']
          ].map(([value, label]) => (
            <motion.div key={label} variants={reveal}><strong>{value}</strong><span>{label}</span></motion.div>
          ))}
        </motion.div>
      </section>

      <section className="capabilities container">
        <motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
          <div><span className="eyebrow">What we do</span><h2>From idea to dependable product.</h2></div>
          <Link to="/services">View all services →</Link>
        </motion.div>
        <motion.div className="capability-grid" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={{ show: { transition: { staggerChildren: 0.13 } } }}>
          {capabilities.map(([number, title, copy]) => (
            <motion.article key={number} variants={reveal} whileHover={{ y: -4 }}>
              <span>{number}</span><h3>{title}</h3><p>{copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <motion.section className="home-cta" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5 }}>
        <div className="container home-cta-inner">
          <div><span className="eyebrow">Have a project in mind?</span><h2>Let’s turn it into something that works.</h2></div>
          <Link className="btn btn-primary" to="/start-project">Talk to our team →</Link>
        </div>
      </motion.section>
    </main>
  );
}

export default Home;
