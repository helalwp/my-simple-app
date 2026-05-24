import React from 'react';
import { Link } from 'react-router-dom';

const footerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');

  .footer-container {
    background-color: #0a0a0a;
    color: #ffffff;
    padding: 100px 8% 40px 8%;
    font-family: 'DM Sans', sans-serif;
    margin-left: 80px; /* লেফট সোশ্যাল বারের সাথে ব্যালেন্স রাখার জন্য */
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    box-sizing: border-box;
  }

  /* টপ পার্ট: ইমেইল, ফোন এবং লোগো */
  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 40px;
    margin-bottom: 70px;
  }

  .footer-brand {
    font-family: 'Syne', sans-serif;
    font-size: 38px;
    font-weight: 800;
    letter-spacing: -1px;
    color: #ffffff;
  }

  .footer-brand span {
    color: #f5a623; /* Mefolios গোল্ডেন অ্যাকসেন্ট */
  }

  .footer-contact-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    text-align: right;
  }

  .footer-link-huge {
    font-family: 'Syne', sans-serif;
    font-size: 32px;
    font-weight: 700;
    color: #ffffff;
    text-decoration: none;
    transition: all 0.3s ease;
    letter-spacing: -0.5px;
  }

  .footer-link-huge:hover {
    color: #f5a623;
    transform: translateX(-5px);
  }

  /* মিডল পার্ট: ক্যাটালগ ট্যাগসমূহ */
  .footer-middleware {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 60px;
  }

  .footer-tag {
    font-size: 12px;
    font-weight: 600;
    color: #888888;
    padding: 10px 24px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 30px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.01);
  }

  .footer-tag:hover {
    color: #ffffff;
    border-color: #f5a623;
    background: rgba(245, 166, 35, 0.05);
  }

  /* বটম পার্ট: কপিরাইট ও পলিসি লিংক */
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding-top: 35px;
    flex-wrap: wrap;
    gap: 20px;
  }

  .footer-copy {
    font-size: 14px;
    color: #666666;
  }
  
  .footer-copy span {
    color: #ffffff;
    font-weight: 500;
  }

  .footer-bottom-links {
    display: flex;
    gap: 30px;
  }

  .footer-bottom-links a {
    color: #666666;
    font-size: 14px;
    text-decoration: none;
    transition: color 0.2s ease;
    font-weight: 500;
  }

  .footer-bottom-links a:hover {
    color: #ffffff;
  }

  /* মোবাইল ও ট্যাবলেট রেসপনসিভনেস */
  @media (max-width: 991px) {
    .footer-container {
      margin-left: 0;
      padding: 80px 6% 40px 6%;
    }
  }

  @media (max-width: 768px) {
    .footer-top {
      flex-direction: column;
      gap: 30px;
      margin-bottom: 50px;
    }
    .footer-contact-info {
      text-align: left;
    }
    .footer-link-huge {
      font-size: 24px;
    }
    .footer-link-huge:hover {
      transform: translateX(5px);
    }
    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: 15px;
    }
  }
`;

export default function Footer() {
  return (
    <>
      <style>{footerStyles}</style>

      <footer className="footer-container">
        {/* টপ সেকশন */}
        <div className="footer-top">
          <div className="footer-brand">
            Mefolios<span>.</span>
          </div>
          <div className="footer-contact-info">
            <a href="tel:+90899900011" className="footer-link-huge">
              +908 999 000 11
            </a>
            <a href="mailto:INFO@WEBMAIL.COM" className="footer-link-huge">
              INFO@WEBMAIL.COM
            </a>
          </div>
        </div>

        {/* মিডেল ক্যাটাগরি/ট্যাগ সেকশন */}
        <div className="footer-middleware">
          <span className="footer-tag">Creative Design</span>
          <span className="footer-tag">User Centered Design</span>
          <span className="footer-tag">User Experience Design</span>
        </div>

        {/* বটম কপিরাইট সেকশন */}
        <div className="footer-bottom">
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} <span>Mefolios.</span> All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </footer>
    </>
  );
}