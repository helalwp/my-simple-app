import React from 'react';

function Projects() {
  const styles = {
    section: { padding: '60px 8%' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '30px' },
    card: { backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }
  };

  return (
    <section style={styles.section}>
      <h2 style={{textAlign: 'center', fontSize: '32px'}}>Recent Work</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>E-Commerce Platform</h3>
          <p style={{color: '#666'}}>A complete shopping experience built with advanced product management features.</p>
        </div>
        <div style={styles.card}>
          <h3>Interactive Dashboard</h3>
          <p style={{color: '#666'}}>Custom elements manager and analytical control center for businesses.</p>
        </div>
        <div style={styles.card}>
          <h3>Booking System</h3>
          <p style={{color: '#666'}}>A specialized scheduling application featuring dynamic tier setups and user flows.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;