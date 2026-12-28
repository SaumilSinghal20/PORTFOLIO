import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import Effects from './Effects';
import TechBackdrop from './TechBackdrop';

const projects = [
  {
    id: '01', name: 'CommunityLearn', type: 'AI LEARNING PLATFORM / FULL STACK', color: 'orange',
    intro: 'Courses, grading and payments — live.',
    description: 'A live AI learning platform with courses, assignments, AI auto-grading with teacher override, and Razorpay payments — including a first real payment that unlocked a course.',
    tags: ['React + Vite', 'Node / Express', 'Flask AI service', 'Razorpay'],
    date: 'JAN 2025 — PRESENT · LIVE',
    links: [['Live site', 'https://new-comm-seven.vercel.app'], ['GitHub', 'https://github.com/SaumilSinghal20/new-comm']],
    details: [
      'React/Vite frontend on Vercel; a Node.js/Express gatekeeper on Render owns roles, email-OTP auth, courses, discussions and feedback.',
      'A separate Flask AI service is called only by Node — the browser never talks to the AI service directly.',
      'Assignments with PDF handling, AI auto-grading against rubrics, and teacher override before grades are released.',
      'Live Razorpay payments end to end: server-side orders, signature verification, webhook enrolment and an admin payments ledger.',
    ],
  },
  {
    id: '02', name: 'CafeFlow AI', type: 'CAFE OPERATIONS / FLASK SYSTEMS', color: 'cafe',
    intro: 'Bring back regulars. Fill empty tables.',
    description: 'A cafe operations demo: QR table ordering to a kitchen display, anti-prank reservations with refundable tokens, owner-controlled coupons and staff roles with login lockout. Fictional demo cafe — no real client yet.',
    tags: ['Flask', 'SQLite', 'Razorpay (test)', '213 tests'],
    date: 'DEC 2026 · LIVE DEMO',
    links: [['Live demo', 'https://cafeflow-ai.onrender.com'], ['GitHub', 'https://github.com/SaumilSinghal20/cafeflow-ai']],
    details: [
      'Modular-monolith Flask backend: website, QR ordering, kitchen KDS, counter and owner admin on one service and one database.',
      'Reservations with phone verification, 10-minute seat holds, token payment for future dates and double-booking prevention.',
      'Coupon codes are created only by the owner; the system validates eligible items, minimum order and discount caps on the server.',
      'Staff roles (owner/manager/kitchen/cashier), login lockout with audit alerts, and a Razorpay test-mode token payment captured and refunded.',
      '213 automated tests. Demo data is synthetic; production for a real cafe needs Postgres, backups and the cafe’s own payment and WhatsApp accounts.',
    ],
  },
  {
    id: '03', name: 'TruthLens', type: 'COMPUTER VISION / IMAGE CLASSIFICATION', color: 'lavender',
    intro: 'Look closer. Know the confidence.',
    description: 'A deepfake-detection web app running a pretrained three-class model — Real, Deepfake or AI-generated — with an “Uncertain” result below 60% confidence instead of a forced answer.',
    tags: ['React', 'PyTorch', 'Transformers.js / ONNX'],
    date: 'JUL — SEP 2024 · LIVE DEMO',
    links: [['Live demo', 'https://deepfake-detection-plum.vercel.app']],
    details: [
      'Live demo runs a pretrained 3-class model in the browser via Transformers.js/ONNX.',
      'Below 60% confidence the app says “Uncertain” rather than presenting a guess as fact.',
      'Batch preprocessing supports checking more than one image per request.',
    ],
  },
  {
    id: '04', name: 'Career Quest', type: 'RECOMMENDATION SYSTEMS / ML', color: 'lime',
    intro: 'Your interests. A new direction.',
    description: 'A career and course recommender that predicts career paths from interest features with classic ML classifiers, then ranks matching courses by text similarity.',
    tags: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF'],
    date: 'OCT 2023 — JAN 2024',
    links: [['GitHub', 'https://github.com/SaumilSinghal20/career-quest']],
    details: [
      'Decision Tree, Random Forest and Naive Bayes classifiers trained in Scikit-learn on 59 binary interest features.',
      'TF-IDF vectorisation with cosine similarity ranks relevant courses for each predicted career path.',
      'Served through Flask REST APIs with a React/TypeScript frontend.',
    ],
  },
];

const skills = [
  ['01', 'Generative AI', 'LangChain · RAG · Prompt design · Groq / Gemini APIs · Hugging Face'],
  ['02', 'AI & machine learning', 'PyTorch · Scikit-learn · Sentence Transformers · FAISS · ChromaDB'],
  ['03', 'Interfaces & systems', 'React · Vite · Tailwind CSS · Node.js / Express · Flask · FastAPI · REST APIs'],
  ['04', 'Foundations', 'Python · JavaScript · C++ · SQL · DSA · OOP · DBMS · Git · GitHub Actions'],
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function Art({ kind }) {
  if (kind === 'orange') return (
    <div className="project-art orange" aria-hidden="true">
      <div className="search-visual"><span>▣</span> Assignment submitted <i>✓</i></div>
      <div className="result r1"><b>AI</b> Auto-graded against rubric <span>↗</span></div>
      <div className="result r2"><b>✓</b> Teacher reviewed &amp; released <span>↗</span></div>
      <div className="result r3"><b>₹</b> Payment captured · course unlocked <span>↗</span></div>
      <small>LEARN → SUBMIT → FEEDBACK</small>
    </div>
  );
  if (kind === 'cafe') return (
    <div className="project-art cafe" aria-hidden="true">
      <div className="cafe-board">
        <div className="cafe-row"><b>W2</b><span>Taj Spanish Iced Latte ×2</span><i>PAID</i></div>
        <div className="cafe-row"><b>C1</b><span>Basque Cheesecake</span><i>PREPARING</i></div>
        <div className="cafe-row"><b>S3</b><span>Reservation · 7:30 PM</span><i>TOKEN ₹300</i></div>
      </div>
      <small>QR ORDER → KITCHEN → REGULARS RETURN</small>
    </div>
  );
  if (kind === 'lavender') return (
    <div className="project-art lavender" aria-hidden="true">
      <div className="scan"><div className="face">◒</div><div className="scan-line" />
        <span className="cross c1">+</span><span className="cross c2">+</span><span className="cross c3">+</span><span className="cross c4">+</span></div>
      <div className="art-label">REAL / DEEPFAKE / AI-GENERATED <span>⊕</span></div>
    </div>
  );
  return (
    <div className="project-art lime" aria-hidden="true">
      <div className="path-line" />
      <div className="path-node n1">Your interests <span>↗</span></div>
      <div className="path-node n2">Predicted paths <span>✳</span></div>
      <div className="path-node n3">Courses that fit <span>↗</span></div>
      <small>A PATH THAT STARTS WITH YOU</small>
    </div>
  );
}

function Project({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="project">
      <Art kind={p.color} />
      <div className="project-info">
        <div className="eyebrow">{p.id} / {p.type}</div>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="project-links">
          {p.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label} <Arrow /></a>)}
        </div>
        <button className="details-button" aria-expanded={open} aria-controls={`details-${p.id}`} onClick={() => setOpen(!open)}>
          {open ? 'Close project notes' : 'Explore project'} <span>{open ? '−' : '+'}</span>
        </button>
        {open && (
          <div className="project-details" id={`details-${p.id}`}>
            <span className="eyebrow">{p.date}</span><h4>{p.intro}</h4>
            <ul>{p.details.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}
      </div>
    </article>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('saumilsinghal6395@gmail.com');
      setCopied(true); setTimeout(() => setCopied(false), 2500);
    } catch { window.location.href = 'mailto:saumilsinghal6395@gmail.com'; }
  }
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="logo" href="#home" aria-label="Saumil Singhal home">s<span>✳</span>s.</a>
        <nav className={menu ? 'open' : ''} aria-label="Main navigation">
          {[['Work', 'work'], ['About', 'about'], ['Experience', 'experience']].map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={() => setMenu(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenu(false)}>Let’s talk <Arrow /></a>
        </nav>
        <button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close −' : 'Menu +'}</button>
      </header>
      <main id="main">
        <section className="hero" id="home">
          <Effects /><TechBackdrop />
          <div className="hero-top">
            <span className="eyebrow"><i className="dot" /> SAUMIL SINGHAL / AI &amp; ML</span>
            <span className="eyebrow edition">BASED IN INDIA · CLASS OF ’27</span>
          </div>
          <h1>Intelligence,<br /><span className="hero-bottom">engineered<span className="period">.</span><span className="asterisk" aria-hidden="true">✳</span></span></h1>
          <div className="hero-foot">
            <div className="hero-caption"><span className="hand-arrow" aria-hidden="true">↳</span>
              <p>I turn curious ideas into<br /><strong>AI that does something.</strong></p></div>
            <div className="hero-description">
              <p>CS student at VIT Bhopal building GenAI products end to end — a live learning platform with payments, a cafe operations system, and ML tools people can actually open and use.</p>
              <a className="button dark" href="#work">Explore my work <span>↓</span></a>
            </div>
            <a className="round-link" href="/resume.html" target="_blank" rel="noreferrer" aria-label="Open resume"><Arrow /><span>THE RÉSUMÉ</span></a>
          </div>
          <div className="hero-baseline"><span><i className="dot" /> OPEN TO OPPORTUNITIES</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <div className="ticker" aria-hidden="true"><div>
          {Array.from({ length: 4 }, (_, i) => <span key={i}>CURIOUS BY DEFAULT <b>✳</b> BUILT WITH INTENT <b>✳</b> ALWAYS LEARNING <b>✳</b> </span>)}
        </div></div>

        <section className="work section" id="work">
          <div className="section-head">
            <div><div className="eyebrow">01 / SELECTED WORK</div>
              <h2>Ideas into<br />real things<span className="orange-text">.</span></h2></div>
            <p>Live products first, honest status always.<br />A closer look at what I’ve been building.</p>
            <span className="count">(04)</span>
          </div>
          <div className="projects">{projects.map((p) => <Project key={p.id} p={p} />)}</div>
        </section>

        <section className="about section" id="about">
          <div className="about-intro">
            <div className="eyebrow">02 / A LITTLE ABOUT ME</div>
            <h2>Equal parts<br />logic &amp; <em>curiosity.</em></h2>
            <div className="about-copy">
              <p>I’m Saumil, a Computer Science student specialising in AI &amp; Machine Learning at VIT Bhopal.</p>
              <p>I build complete products, not just models: GenAI and RAG pipelines with LangChain, Flask/FastAPI and Node backends, React interfaces, payments, auth and the unglamorous state handling that makes software trustworthy.</p>
              <a className="text-link" href="/resume.html" target="_blank" rel="noreferrer">Open my résumé <span>↗</span></a>
            </div>
          </div>
          <div className="skills">
            <div className="eyebrow">MY WORKING TOOLKIT</div>
            {skills.map(([n, title, list]) => (
              <div className="skill" key={n}><span>{n}</span><div><h3>{title}</h3><p>{list}</p></div><span className="skill-star">✳</span></div>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-head">
            <div><div className="eyebrow">03 / THE JOURNEY SO FAR</div>
              <h2>Always in<br />build mode<span className="orange-text">.</span></h2></div>
            <p>Learning by doing.<br />Then doing it a little better.</p>
          </div>
          <div className="timeline-row">
            <div className="eyebrow">EXPERIENCE<br /><br />JUL — SEP 2026</div>
            <div>
              <div className="role-top"><h3>Prodigal AI</h3><span className="gold">✳ GOLD-TIER CERTIFICATE</span></div>
              <h4>AI Product Research &amp; Development Intern</h4>
              <p>Analysed companies’ websites and designed a reusable Claude prompt that produces detailed website-improvement reports on the same parameters every time, so findings stay consistent and comparable across companies.</p>
              <p className="quiet">Earned a Gold-tier Certificate of Completion for the three-month internship.</p>
            </div>
          </div>
          <div className="timeline-row">
            <div className="eyebrow">EDUCATION<br /><br />2023 — 2027</div>
            <div>
              <div className="role-top"><h3>VIT Bhopal</h3><span className="cgpa">8.77 <small>/ 10 CGPA</small></span></div>
              <h4>B.Tech · Computer Science &amp; Engineering</h4>
              <p>Specialisation in Artificial Intelligence &amp; Machine Learning</p>
              <div className="school">CLASS XII · ISC <b>81%</b><span /> CLASS X · ICSE <b>87%</b></div>
            </div>
          </div>
          <div className="timeline-row certificates">
            <div className="eyebrow">CERTIFICATIONS</div>
            <div>
              <div><h4>Career Essentials in Generative AI</h4><span>Microsoft &amp; LinkedIn</span></div>
              <div><h4>Applied Machine Learning in Python</h4><span>Coursera</span></div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="eyebrow"><i className="dot" /> GOOD THINGS START WITH A CONVERSATION</div>
          <div className="contact-heading"><h2>Have something<br />in <em>mind?</em></h2>
            <a className="contact-arrow" href="mailto:saumilsinghal6395@gmail.com" aria-label="Email Saumil">↗</a></div>
          <div className="contact-bottom">
            <div><p>Let’s build something worth putting out there.</p>
              <a className="email" href="mailto:saumilsinghal6395@gmail.com">saumilsinghal6395@gmail.com</a>
              <button className="copy" onClick={copyEmail} aria-label="Copy email address" aria-live="polite">{copied ? 'Copied ✓' : 'Copy ↗'}</button></div>
            <div className="socials">
              <a href="https://github.com/SaumilSinghal20" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/saumil-singhal-544ab0278/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="/resume.html" target="_blank" rel="noreferrer">Résumé ↗</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <a className="logo" href="#home">s<span>✳</span>s.</a>
        <span>© {new Date().getFullYear()} SAUMIL SINGHAL</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
