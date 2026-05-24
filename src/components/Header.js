import React from 'react';
import { Link } from 'react-router-dom';

const headerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');

  :root {
    --bg-light: #ffffff;
    --text-main: #111111;
    --accent-blue: #007bff;
    --muted-gray: #666666;
    --border-line: #efefef;
  }

  /* NAVBAR */
  .nav {
    position: fixed; 
    top: 0; 
    left: 0; 
    right: 0; 
    z-index: 1000;
    display: flex; 
    align-items: center; 
    justify-content: space-between;
    padding: 25px 6%; 
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px); 
    border-bottom: 1px solid var(--border-line);
    height: 90px;
  }
  
  .nav-logo { 
    font-family: 'Syne', sans-serif; 
    font-size: 24px; 
    font-weight: 800; 
    color: var(--text-main); 
    text-decoration: none;
  }
  
  .nav-logo span { color: var(--accent-blue); }
  .nav-links { display: flex; gap: 32px; }
  .nav-links a { 
    font-family: 'DM Sans', sans-serif;
    color: var(--muted-gray); 
    font-size: 15px; 
    font-weight: 500; 
    text-decoration: none; 
    transition: color 0.2s; 
  }
  .nav-links a:hover { color: var(--text-main); }

  .nav-cta {
    background: var(--text-main); color: #fff; 
    font-size: 13px; font-weight: 600;
    padding: 12px 24px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; text-transform: uppercase;
    letter-spacing: 1px; transition: background 0.2s;
  }
  .nav-cta:hover { background: var(--accent-blue); }

  /* SIDE FIXED SOCIALS (Left Side) */
  .side-social {
    position: fixed; 
    left: 0; 
    top: 90px; 
    bottom: 0;
    width: 80px;
    border-right: 1px solid var(--border-line);
    display: flex; 
    flex-direction: column; 
    justify-content: center;
    align-items: center;
    gap: 35px; 
    z-index: 999;
    background: #ffffff;
  }
  
  .side-social-item {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    text-decoration: none; color: var(--text-main); transition: transform 0.2s;
  }
  .side-social-item:hover { transform: translateY(-2px); }
  .social-icon { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; }
  .social-count { font-family: 'DM Sans', sans-serif; font-size: 10px; color: var(--muted-gray); }

  /* VERTICAL TEXT CONTACT (Right Side) */
  .side-contact {
    position: fixed; 
    right: -120px; 
    top: 50%; 
    transform: translateY(-50%) rotate(90deg);
    transform-origin: center center;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px; letter-spacing: 2px; color: var(--muted-gray); 
    z-index: 999; text-transform: uppercase; font-weight: 500;
  }

  @media (max-width: 768px) {
    .side-social, .side-contact { display: none; }
    .nav-links { display: none; } /* মোবাইলের জন্য পরে মেনু ঠিক করা যাবে */
  }
`;

export default function Header() {
  return (
    <>
      <style>{headerStyles}</style>
      <nav className="nav">
        <Link to="/" className="nav-logo">Mefolios<span>.</span></Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About me</Link>
          <Link to="/services">Services</Link>
          <Link to="/pages">Pages</Link>
          <Link to="/news">News</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <button className="nav-cta">⊙ Download CV</button>
      </nav>

      <div className="side-social">
        <a href="#dribbble" className="side-social-item">
          <span className="social-icon">Dr</span>
          <span className="social-count">12.5k</span>
        </a>
        <a href="#behance" className="side-social-item">
          <span className="social-icon">Bē</span>
          <span className="social-count">22.9k</span>
        </a>
        <a href="#tiktok" className="side-social-item">
          <span className="social-icon">Tt</span>
          <span className="social-count">1.5M</span>
        </a>
        <a href="#linkedin" className="side-social-item">
          <span className="social-icon">In</span>
          <span className="social-count">9.8k</span>
        </a>
      </div>

      <div className="side-contact">
        +908 999 000 11 &nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp; INFO@WEBMAIL.COM
      </div>
    </>
  );
}