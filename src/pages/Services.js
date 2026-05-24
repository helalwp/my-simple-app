import React from 'react';

function Services() {
  const styles = {
    section: { padding: '60px 8%' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '30px' },
    card: { backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }
  };

  return (
    <section style={styles.section}>
      <h2 style={{textAlign: 'center', fontSize: '32px'}}>What I Do</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={{color: '#007bff'}}>Web Design</h3>
          <p style={{color: '#666'}}>Creating modern, interactive, and user-friendly layouts optimized for all devices.</p>
        </div>
        <div style={styles.card}>
          <h3 style={{color: '#007bff'}}>Frontend Development</h3>
          <p style={{color: '#666'}}>Building fast and responsive interfaces using React.js and modern JavaScript ecosystem.</p>
        </div>
        <div style={styles.card}>
          <h3 style={{color: '#007bff'}}>Custom Solutions</h3>
          <p style={{color: '#666'}}>Developing tailor-made web tools, integration dashboards, and custom plugins.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;