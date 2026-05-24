import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
// import img from './assets/img';

function App() {
  const globalStyles = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #ffffff; color: #111111; font-family: 'DM Sans', sans-serif; }
    
    /* মেইন লেআউট র্যাপার */
    .app-wrapper {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      padding-top: 90px; /* হেডারের ফিক্সড স্পেস */
    }
    
    /* কন্টেন্ট উইন্ডো - যা বাম পাশের ৮০ পিক্সেল ছেড়ে দিয়ে শুরু হবে */
    .main-content-window {
      margin-left: 80px; 
      flex: 1;
      width: calc(100% - 80px);
    }

    @media (max-width: 768px) {
      .main-content-window {
        margin-left: 0;
        width: 100%;
      }
    }
  `;

  return (
    <Router>
      <style>{globalStyles}</style>
      <div className="app-wrapper">
        {/* হেডার (যার ভেতরেই লেফট সাইডবার এবং রাইট ভার্টিকাল টেক্সট আছে) */}
        <Header />

        {/* ডান পাশের মূল উইন্ডো যেখানে পেজগুলো লোড হবে */}
        <main className="main-content-window">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* ফুটার */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;