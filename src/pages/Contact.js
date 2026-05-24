import React from 'react';

function Contact() {
  const style = {
    padding: '80px 20px',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto'
  };

  return (
    <section style={style}>
      <h2 style={{fontSize: '32px', marginBottom: '20px'}}>Get In Touch</h2>
      <p style={{color: '#666', marginBottom: '30px'}}>Have a project in mind or want to chat? Drop me a message!</p>
      <form style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
        <input type="text" placeholder="Your Name" style={{padding: '12px', borderRadius: '5px', border: '1px solid #ccc'}} />
        <input type="email" placeholder="Your Email" style={{padding: '12px', borderRadius: '5px', border: '1px solid #ccc'}} />
        <textarea placeholder="Your Message" rows="5" style={{padding: '12px', borderRadius: '5px', border: '1px solid #ccc'}}></textarea>
        <button type="submit" style={{padding: '12px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}}>Send Message</button>
      </form>
    </section>
  );
}

export default Contact;