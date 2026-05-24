import { useEffect, useRef, useState } from "react";

const homeStyles = `
  /* Theme Variables injection to prevent layout break */
  :root {
    --bg: #0a0a0a;
    --bg2: #111111;
    --bg3: #1a1a1a;
    --accent: #f5a623;
    --accent2: #e09010;
    --text: #ffffff;
    --muted: #888888;
    --border: rgba(255,255,255,0.08);
  }

  .mefolios-wrap { background: var(--bg); overflow-x: hidden; width: 100%; }

  /* HERO */
  .hero {
    min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    position: relative; overflow: hidden; padding-top: 80px;
  }
  .hero-bg-circle {
    position: absolute; width: 420px; height: 420px; border-radius: 50%;
    background: radial-gradient(circle, #f5a623 0%, #e09010 40%, transparent 70%);
    bottom: 60px; left: 50%; transform: translateX(-50%);
    opacity: 0.85; z-index: 0;
  }
  .hero-title {
    font-family: 'Syne', sans-serif; font-size: clamp(64px, 10vw, 120px);
    font-weight: 800; line-height: 0.92; text-align: center;
    color: #fff; position: relative; z-index: 2; letter-spacing: -2px;
    text-transform: uppercase;
  }
  .hero-person-placeholder {
    width: 260px; height: 340px;
    background: linear-gradient(180deg, #555 0%, #222 100%);
    border-radius: 130px 130px 0 0; margin: 0 auto;
    display: flex; align-items: center; justify-content: center;
    color: #666; font-size: 13px; position: relative; z-index: 3;
  }

  /* SOCIAL STATS BAR */
  .stats-bar {
    background: var(--bg3); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    display: grid; grid-template-columns: repeat(4, 1fr); position: relative; z-index: 10;
  }
  .stat-item {
    padding: 22px 30px; display: flex; align-items: center; justify-content: space-between;
    border-right: 1px solid var(--border);
  }
  .stat-item:last-child { border-right: none; }
  .stat-label { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 4px; }
  .stat-count { font-size: 12px; color: var(--muted); }
  .stat-icon {
    width: 42px; height: 42px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 700; color: #fff;
  }

  /* SECTION LABEL */
  .section-label-wrap { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .section-label-bar { width: 3px; height: 40px; background: var(--accent); border-radius: 2px; }
  .section-label-text { font-size: 11px; letter-spacing: 3px; color: var(--muted); text-transform: uppercase; font-weight: 600; }

  /* SERVICES */
  .services-section { padding: 100px 6%; background: var(--bg); }
  .services-section h2, .skills-section h2, .works-section h2, .contact-section h2, .awards-section h2, .blog-section h2 { color: #fff; }
  .services-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 60px; }
  .services-header-left h2 { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 700; color: #fff; margin-top: 6px; }
  .services-header-left p { color: var(--muted); font-size: 15px; line-height: 1.7; max-width: 380px; margin-top: 12px; }
  .more-services-btn {
    display: flex; align-items: center; gap: 8px;
    border: 1px solid var(--border); padding: 10px 20px; border-radius: 4px;
    color: var(--muted); font-size: 13px; background: transparent; cursor: pointer;
    transition: all 0.2s; font-family: 'DM Sans', sans-serif; white-space: nowrap; margin-top: 8px;
  }
  .more-services-btn:hover { border-color: var(--accent); color: var(--accent); }
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
  .service-card {
    background: var(--bg2); padding: 50px 36px;
    transition: background 0.3s; cursor: pointer; border: 1px solid transparent;
  }
  .service-card:hover { background: var(--bg3); border-color: var(--border); }
  .service-card-icon {
    width: 60px; height: 60px; border-radius: 50%;
    background: var(--bg3); display: flex; align-items: center; justify-content: center;
    font-size: 24px; margin-bottom: 28px; position: relative;
  }
  .service-card-icon::before {
    content: ''; position: absolute; width: 6px; height: 6px;
    background: var(--accent); border-radius: 50%; top: 4px; right: 4px;
  }
  .service-card h3 { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 14px; }
  .service-card p { color: var(--muted); font-size: 14px; line-height: 1.7; }

  /* PARTNERS */
  .partners-section {
    padding: 40px 6%; background: var(--bg3);
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  }
  .partners-grid { display: flex; justify-content: space-around; align-items: center; }
  .partner-name {
    font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700;
    color: #333; letter-spacing: 1px; text-transform: uppercase; transition: color 0.2s;
  }
  .partner-name:hover { color: var(--muted); }

  /* SKILLS */
  .skills-section { padding: 100px 6%; background: var(--bg); display: flex; gap: 80px; align-items: center; flex-wrap: wrap; }
  .skills-images { flex: 1; min-width: 280px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .skills-img-placeholder {
    border-radius: 12px; overflow: hidden; background: var(--bg3);
    display: flex; align-items: center; justify-content: center; color: var(--muted); font-size: 13px;
  }
  .skills-img-placeholder.tall { grid-row: span 2; height: 280px; }
  .skills-img-placeholder.short { height: 130px; }
  .skills-content { flex: 1; min-width: 280px; }
  .skills-content h2 { font-family: 'Syne', sans-serif; font-size: 40px; font-weight: 800; color: #fff; line-height: 1.15; margin-bottom: 20px; }
  .skills-content p { color: var(--muted); font-size: 15px; line-height: 1.7; margin-bottom: 40px; }
  .skill-bar-wrap { margin-bottom: 20px; }
  .skill-bar-label { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 8px; }
  .skill-bar-label span:last-child { color: var(--accent); }
  .skill-bar-track { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }
  .skill-bar-fill { height: 100%; background: var(--accent); border-radius: 2px; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }

  /* RECENT WORKS */
  .works-section { padding: 100px 6%; background: var(--bg2); }
  .works-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 50px; }
  .works-header h2 { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 700; color: #fff; margin-top: 6px; }
  .works-nav { display: flex; gap: 10px; margin-top: 8px; }
  .works-nav button {
    width: 42px; height: 42px; border-radius: 4px;
    border: 1px solid var(--border); background: transparent;
    color: var(--muted); font-size: 16px; cursor: pointer; transition: all 0.2s;
  }
  .works-nav button:hover { border-color: var(--accent); color: var(--accent); }
  .works-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .work-card { cursor: pointer; }
  .work-img {
    border-radius: 10px; height: 200px; margin-bottom: 16px;
    display: flex; align-items: center; justify-content: center;
    color: var(--muted); font-size: 13px; transition: transform 0.3s;
  }
  .work-card:hover .work-img { transform: scale(0.98); }
  .work-tags { display: flex; gap: 8px; margin-bottom: 8px; }
  .work-tag { font-size: 11px; color: var(--accent); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
  .work-title { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 600; color: #fff; }

  /* TESTIMONIAL */
  .testimonial-section {
    padding: 100px 6%; background: var(--bg); text-align: center; position: relative; overflow: hidden;
  }
  .testimonial-section::before {
    content: ''; position: absolute; width: 300px; height: 300px; border-radius: 50%;
    background: var(--bg3); left: -100px; top: 50%; transform: translateY(-50%);
  }
  .testimonial-section::after {
    content: ''; position: absolute; width: 220px; height: 220px; border-radius: 50%;
    background: var(--bg3); right: -60px; top: 50%; transform: translateY(-50%);
  }
  .testimonial-inner { position: relative; z-index: 2; max-width: 640px; margin: 0 auto; }
  .quote-icon { font-size: 36px; margin-bottom: 24px; color: var(--accent); }
  .testimonial-section h2 { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 700; color: #fff; margin-bottom: 30px; }
  .testimonial-text { font-size: 17px; color: var(--muted); line-height: 1.8; margin-bottom: 28px; font-style: italic; }
  .testimonial-author { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 20px; }
  .testimonial-avatars { display: flex; justify-content: center; }
  .testimonial-avatars span {
    width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--bg);
    background: var(--bg3); display: inline-flex; align-items: center; justify-content: center;
    font-size: 11px; color: var(--muted); margin-left: -8px;
  }
  .testimonial-avatars span:first-child { margin-left: 0; }

  /* COUNTERS */
  .counters-section {
    padding: 70px 6%; background: var(--bg2);
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--border);
  }
  .counter-item { padding: 40px 30px; text-align: center; border-right: 1px solid var(--border); }
  .counter-item:last-child { border-right: none; }
  .counter-num { font-family: 'Syne', sans-serif; font-size: 56px; font-weight: 800; color: #fff; line-height: 1; }
  .counter-label { font-size: 13px; color: var(--muted); margin-top: 8px; text-transform: uppercase; letter-spacing: 1px; }

  /* CONTACT */
  .contact-section { padding: 100px 6%; background: var(--bg3); display: flex; gap: 80px; flex-wrap: wrap; }
  .contact-info { flex: 1; min-width: 280px; }
  .contact-info h2 { font-family: 'Syne', sans-serif; font-size: 40px; font-weight: 700; color: #fff; margin-bottom: 16px; margin-top: 6px; }
  .contact-info p { color: var(--muted); font-size: 15px; line-height: 1.7; margin-bottom: 36px; }
  .contact-addr { font-size: 14px; color: var(--muted); line-height: 2; }
  .contact-form { flex: 1.2; min-width: 300px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .form-field {
    background: var(--bg2); border: 1px solid var(--border); border-radius: 6px;
    padding: 14px 18px; color: #fff; font-size: 14px; font-family: 'DM Sans', sans-serif;
    outline: none; transition: border-color 0.2s; width: 100%;
  }
  .form-field:focus { border-color: var(--accent); }
  .form-field::placeholder { color: var(--muted); }
  textarea.form-field { resize: none; height: 120px; }
  .submit-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--accent); color: #000; font-size: 14px; font-weight: 700;
    padding: 14px 28px; border-radius: 4px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; margin-top: 8px; transition: background 0.2s;
  }
  .submit-btn:hover { background: var(--accent2); }

  /* AWARDS */
  .awards-section { padding: 80px 6%; background: var(--bg); }
  .awards-section h2 { font-family: 'Syne', sans-serif; font-size: 38px; font-weight: 700; color: #fff; margin-bottom: 40px; margin-top: 6px; }
  .award-row { display: flex; justify-content: space-between; align-items: center; padding: 24px 0; border-bottom: 1px solid var(--border); }
  .award-cat { font-size: 11px; color: var(--accent); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 6px; }
  .award-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: #fff; }
  .award-year { font-size: 14px; color: var(--muted); }

  /* BLOG */
  .blog-section { padding: 100px 6%; background: var(--bg2); }
  .blog-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 50px; }
  .blog-header h2 { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 700; color: #fff; margin-top: 6px; }
  .blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .blog-card { cursor: pointer; border-radius: 10px; overflow: hidden; background: var(--bg3); transition: transform 0.3s; }
  .blog-card:hover { transform: translateY(-4px); }
  .blog-img { height: 200px; position: relative; display: flex; align-items: flex-end; padding: 16px; }
  .blog-category-tag {
    position: absolute; left: 16px; top: 16px;
    background: var(--accent); color: #000; font-size: 10px; font-weight: 700;
    padding: 4px 10px; border-radius: 2px; text-transform: uppercase; letter-spacing: 1px;
  }
  .blog-meta { font-size: 11px; color: var(--muted); position: relative; z-index: 1; }
  .blog-body { padding: 20px; }
  .blog-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: #fff; line-height: 1.5; }

  /* Adjust grids for tablet and smaller viewports */
  @media (max-width: 991px) {
    .services-grid, .works-grid, .blog-grid { grid-template-columns: repeat(2, 1fr); }
    .counters-section { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .services-grid, .works-grid, .blog-grid, .stats-bar, .counters-section { grid-template-columns: 1fr; }
    .stat-item, .counter-item { border-right: none; border-bottom: 1px solid var(--border); }
  }
`;

const socialStats = [
  { label: "Dribbble",  count: "12500 Followers", icon: "🏀", bg: "#ea4c89" },
  { label: "Behance",   count: "22900 Followers", icon: "Bē", bg: "#053eff" },
  { label: "TikTok",    count: "1.5M Followers",  icon: "♪",  bg: "#111"    },
  { label: "LinkedIn",  count: "9800 Followers",  icon: "in", bg: "#0077b5" },
];

const services = [
  { icon: "🧠", title: "User Interface Design",  desc: "Own to seed open above. May dry may likeness without moveth." },
  { icon: "🌐", title: "Website Development",    desc: "Own to seed open above. May dry may likeness without moveth." },
  { icon: "💼", title: "Business Consultancy",   desc: "Own to seed open above. May dry may likeness without moveth." },
];

const skillsList = [
  { label: "Built With UX",   pct: 82 },
  { label: "Product Design",   pct: 60 },
  { label: "Web Development", pct: 75 },
];

const works = [
  { tags: ["Design", "App"],        title: "Helix iOS App Design",  color: "#1a1f3a" },
  { tags: ["Website", "Dashboard"], title: "Jikson Big Dashboard",  color: "#1a2a1a" },
  { tags: ["UI", "UX", "iOS"],      title: "Maono UX Service",      color: "#2a1a2a" },
];

const counters = [
  { num: "84", label: "Active Projects"          },
  { num: "3K", label: "Project Already Done"     },
  { num: "0M", label: "Multi-Platform Followers" },
  { num: "70", label: "Country Touched"          },
];

const awards = [
  { cat: "Best Designer Award",     title: "Visualisation & Conceptual Art",   year: 2026 },
  { cat: "ADM Awards",              title: "Pantone H&D Saatchi Group AWG",    year: 2026 },
  { cat: "CSS Design Awards",       title: "The Journey of One Project",        year: 2026 },
  { cat: "Infinity Designer Award", title: "Festival of Digital Culture 2026", year: 2026 },
];

const blogs = [
  { tag: "Business", date: "Jan 21, 2026", author: "Miranda H.", title: "Cras accumsan nulla nec lacus ultricies placerat."  },
  { tag: "Business", date: "Jan 21, 2026", author: "Miranda H.", title: "Dras accumsan nulla nec lacus ultricies placerat."  },
  { tag: "Business", date: "Jan 21, 2026", author: "Miranda H.", title: "Seas accumsan nulla nec lacus ultricies placerat."  },
];

function AnimatedSkillBar({ label, pct }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setWidth(pct); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct]);
  return (
    <div className="skill-bar-wrap" ref={ref}>
      <div className="skill-bar-label"><span>{label}</span><span>{pct}%</span></div>
      <div className="skill-bar-track"><div className="skill-bar-fill" style={{ width: `${width}%` }} /></div>
    </div>
  );
}

function SectionLabel({ text }) {
  return (
    <div className="section-label-wrap">
      <div className="section-label-bar" />
      <span className="section-label-text">{text}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <style>{homeStyles}</style>

      <div className="mefolios-wrap">

        {/* HERO */}
        {/* HERO */}
<section className="hero">
  <div className="hero-bg-circle" />
  <div className="hero-title" style={{ position: "relative", zIndex: 2 }}>FREELANCE</div>
  
  <div className="hero-person-placeholder">
    <img 
      src={require("../assets/img/main2.png")} 
      alt="Freelance Designer Profile" 
      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "130px 130px 0 0" }}
    />
  </div>
  
  <div className="hero-title" style={{ position: "relative", zIndex: 2 }}>DESIGNER</div>
</section>

        {/* SOCIAL STATS BAR */}
        <div className="stats-bar">
          {socialStats.map((s) => (
            <div className="stat-item" key={s.label}>
              <div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-count">{s.count}</div>
              </div>
              <div className="stat-icon" style={{ background: s.bg, borderRadius: 10 }}>{s.icon}</div>
            </div>
          ))}
        </div>

        {/* SERVICES */}
        <section className="services-section">
          <div className="services-header">
            <div className="services-header-left">
              <SectionLabel text="Services" />
              <h2>What I Do?</h2>
              <p>Above creature the rule blessed brought. Multiply they're one. Gathering own waters beast blessed.</p>
            </div>
            <button className="more-services-btn">⊙ More Service →</button>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div className="service-card-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PARTNERS */}
        <div className="partners-section">
          <div className="partners-grid">
            {["DIGISTYLE", "reboot", "pax.world", "PARAGEN"].map((n) => (
              <div className="partner-name" key={n}>{n}</div>
            ))}
          </div>
        </div>

        {/* SKILLS */}
        <section className="skills-section">
          <div className="skills-images">
            <div className="skills-img-placeholder tall" style={{ background: "#1a1a2e" }}>Photo 1</div>
            <div className="skills-img-placeholder short" style={{ background: "#1e2a1e" }}>Photo 2</div>
            <div className="skills-img-placeholder short" style={{ background: "#2a1e1e" }}>Photo 3</div>
          </div>
          <div className="skills-content">
            <SectionLabel text="Skillset" />
            <h2>Create Products That Make People Happy</h2>
            <p>Above creature the rule blessed brought. Multiply they're one. Gathering own waters beast blessed.</p>
            {skillsList.map((s) => <AnimatedSkillBar key={s.label} {...s} />)}
          </div>
        </section>

        {/* RECENT WORKS */}
        <section className="works-section">
          <div className="works-header">
            <div>
              <SectionLabel text="Portfolio" />
              <h2>Recent Works</h2>
              <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 8, maxWidth: 360 }}>
                Above creature the rule blessed brought. Multiply they're one.
              </p>
            </div>
            <div className="works-nav">
              <button>←</button>
              <button>→</button>
            </div>
          </div>
          <div className="works-grid">
            {works.map((w, i) => (
              <div className="work-card" key={i}>
                <div className="work-img" style={{ background: w.color }}>[ Project Image ]</div>
                <div className="work-tags">{w.tags.map((t) => <span className="work-tag" key={t}>{t}</span>)}</div>
                <div className="work-title">{w.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="testimonial-section">
          <div className="testimonial-inner">
            <div className="quote-icon">❝❞</div>
            <h2>Client Talking About Me</h2>
            <p className="testimonial-text">
              "I use animation as a third dimension by which to simplify experiences and guiding thro each and every interaction. I'm not adding motion just to spruce."
            </p>
            <div className="testimonial-author">Alexis browni JR.</div>
            <div className="testimonial-avatars">
              <span>A</span><span>B</span><span>C</span>
            </div>
          </div>
        </section>

        {/* COUNTERS */}
        <div className="counters-section">
          {counters.map((c, i) => (
            <div className="counter-item" key={i}>
              <div className="counter-num">{c.num}</div>
              <div className="counter-label">{c.label}</div>
            </div>
          ))}
        </div>

        {/* CONTACT */}
        <section className="contact-section">
          <div className="contact-info">
            <SectionLabel text="Contact" />
            <h2>Feel Free To Ask Anything</h2>
            <p>Above creature the rule blessed brought. Multiply they're one. Gathering own waters beast blessed.</p>
            <div className="contact-addr">
              251 Purple Sunset Avenue<br />Brooklyn, BKY 92101<br />Mefolios@example.com
            </div>
            <br />
            <button className="more-services-btn" style={{ marginTop: 16 }}>⊙ Directions →</button>
          </div>
          <div className="contact-form">
            <div className="form-row">
              <input className="form-field" placeholder="First Name" />
              <input className="form-field" placeholder="Email" />
            </div>
            <div className="form-row">
              <input className="form-field" placeholder="Subject" />
              <select className="form-field" style={{ background: "var(--bg2)", cursor: "pointer" }}>
                <option value="">$ Budget</option>
                <option>$500 - $1000</option>
                <option>$1000 - $5000</option>
                <option>$5000+</option>
              </select>
            </div>
            <textarea className="form-field" placeholder="Write comments" style={{ width: "100%", marginBottom: 4 }} />
            <button className="submit-btn">⊙ Submit Request →</button>
          </div>
        </section>

        {/* AWARDS */}
        <section className="awards-section">
          <SectionLabel text="Awards" />
          <h2>Awards & Recognitions</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 30, maxWidth: 400 }}>
            Above creature the rule blessed brought. Multiply they're one. Gathering own waters beast blessed.
          </p>
          {awards.map((a, i) => (
            <div className="award-row" key={i}>
              <div>
                <div className="award-cat">{a.cat}</div>
                <div className="award-title">{a.title}</div>
              </div>
              <div className="award-year">{a.year}</div>
            </div>
          ))}
        </section>

        {/* BLOG */}
        <section className="blog-section">
          <div className="blog-header">
            <div>
              <SectionLabel text="Insights" />
              <h2>Blog & Insights</h2>
              <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 8, maxWidth: 360 }}>
                Above creature the rule blessed brought. Multiply they're one. Gathering own waters beast blessed.
              </p>
            </div>
            <button className="more-services-btn">⊙ More News →</button>
          </div>
          <div className="blog-grid">
            {blogs.map((b, i) => (
              <div className="blog-card" key={i}>
                <div className="blog-img" style={{ background: `hsl(${i * 40 + 200},20%,15%)` }}>
                  <span className="blog-category-tag">{b.tag}</span>
                  <div className="blog-meta">{b.date} &nbsp; {b.author}</div>
                </div>
                <div className="blog-body">
                  <div className="blog-title">{b.title}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}