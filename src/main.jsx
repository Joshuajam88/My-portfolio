import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowBigDown, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Github, Layers3, Menu, Sparkles } from 'lucide-react';
import './styles.css';
import { FaWhatsapp } from "react-icons/fa";


const projects = [
  { name: 'The Academy By DOA', type: 'Learning academy website', year: '2026', description: 'A business learning academy website for entrepreneurs, executives, and career professionals.', stack: ['CSS', 'HTML'], url: 'https://github.com/Joshuajam88/The-Academy-By-DOA', tone: 'violet' },

  { name: 'Business Template', type: 'Responsive website template', year: '2026', description: 'A modern, responsive business website template for small businesses and entrepreneurs.', stack: ['CSS', 'HTML'], url: 'https://github.com/Joshuajam88/business-template', tone: 'blue' },

  { name: 'COT Church Web', type: 'Church website', year: '2026', description: 'A church website project with pages and assets for church information and activities.', stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://github.com/Joshuajam88/cot-church-web', tone: 'mint' },

  { name: 'Bet Spinner', type: 'Web project', year: '2026', description: 'A web project built with HTML. Open the repository to explore the implementation.', stack: ['HTML'], url: 'https://github.com/Joshuajam88/Bet-spinner', tone: 'violet' },

  { name: 'Falcon Wallet', type: 'Wallet interface project', year: '2026', description: 'A wallet related web project. Visit the repository for its current source and details.', stack: ['HTML'], url: 'https://github.com/Joshuajam88/Falcon-wallet', tone: 'blue' },

  { name: 'Chainbridge', type: 'Web project', year: '2026', description: 'A JavaScript project. Visit the source repository to see the current implementation.', stack: ['JavaScript'], url: 'https://github.com/Joshuajam88/chainbridge', tone: 'mint' },

  { name: 'NovaChain Website', type: 'Website', year: '2025', description: 'A website project built with HTML.', stack: ['HTML'], url: 'https://github.com/Joshuajam88/NovaChain-website', tone: 'violet' },

  { name: 'My Calculator', type: 'Calculator', year: '2024', description: 'A calculator project built with HTML.', stack: ['HTML'], url: 'https://github.com/Joshuajam88/My-calculator', tone: 'blue' },

  { name: 'Pravtech Nigeria Limited', type: 'Company website', year: '2024', description: 'A CSS based company website project.', stack: ['CSS', 'HTML'], url: 'https://github.com/Joshuajam88/Pravtech-Nigeria-Limited', tone: 'mint' },

  { name: 'Ark of Noah', type: 'Website', year: '2023', description: 'A website project built with HTML.', stack: ['HTML'], url: 'https://github.com/Joshuajam88/Ark-of-Noah', tone: 'violet' },

  { name: 'Shopping Cart', type: 'Shopping cart project', year: '2021', description: 'A JavaScript project exploring shopping cart interactions.', stack: ['JavaScript'], url: 'https://github.com/Joshuajam88/Shopping-cart', tone: 'blue' },
];

const knownSkills = ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite.js', 'Node.js', 'Git & GitHub'];

const learningSkills = ['Supabase', 'Database design', 'Authentication', 'Backend fundamentals'];



function App() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const project = projects[active];
  const move = (direction) => setActive((current) => (current + direction + projects.length) % projects.length);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <>
    <header className="topbar wrap">
      <a className="brand" href="#home" aria-label="Joshua James, home">
        <span className="brand-mark">&lt;/&gt;</span>
        <span>Joshua
          <span className="brand-muted">James</span>
          <i>.</i>
        </span>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <Menu />
      </button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a>
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" /> FRONTEND DEVELOPER
              <span className="availability-divider">/</span>
              OPEN TO OPPORTUNITIES
            </div>
            <h1>Building the web,<br />one
              <span className="gradient-text">experience</span><br />at a time
              <span className="period">.</span>
            </h1>
            <p className="hero-intro">Hey, I’m <strong>Joshua James</strong> — a frontend developer who enjoys turning thoughtful ideas into useful, polished web experiences.</p>
            <p className="hero-detail">I’m growing my skills toward full-stack development, currently learning Supabase and the backend foundations behind the interfaces I build.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work
                <ArrowDown size={16} />
              </a>
              <a className="button button-quiet" href="#contact">Get in touch
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <b>developer.js</b>
              </div>
              <div className="code-content">
                <p><i>const</i> developer <em>=</em> {'{'}</p>
                <p className="indent">focus: <strong>'frontend'</strong>,</p>
                <p className="indent">curiosity: <strong>true</strong>,</p>
                <p className="indent">learning: [</p>
                <p className="indent two">'full-stack',</p>
                <p className="indent two">'supabase'</p><p className="indent">],</p>
                <p>{'}'};</p>
                <div className="code-cursor" />
              </div>
            </div>
            <div className="floating-chip chip-react">
              <span>⚛</span> React
            </div>
            <div className="floating-chip chip-css">
              <Code2 size={15} /> CSS
            </div>
            <div className="floating-chip chip-supa">
              <span>✳</span> Supabase
            </div>
            <div className="hero-spark">
              <Sparkles size={19} />
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#work">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </a>
      </section>

      <section className="work section-pad" id="work">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span>01</span> / SELECTED WORK
              </p>
              <h2>Things I’ve <span className="serif-accent">built.</span></h2>
            </div>
            <p className="section-aside">A few projects from my<br />frontend development journey.</p>
          </div>
          <div className="slider-layout">
            <div className={`project-visual visual-${project.tone}`} key={project.name}>
              <div className="visual-grid" />
              <div className="visual-browser">
                <div className="browser-top">
                  <div className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>{project.name.toLowerCase().replaceAll(' ', '-')}.github.io</span>
                  <ArrowUpRight size={13} />
                </div>
                <div className="mock-ui">
                  <div className="mock-nav"><b>{project.name.toUpperCase()}</b>
                    <span>ABOUT&nbsp;&nbsp;&nbsp; WORK&nbsp;&nbsp;&nbsp; CONTACT</span>
                  </div>
                  <div className="mock-body">
                    <div className="mock-copy">
                      <i>JOSHUA JAMES · WEB PROJECT</i>
                      <strong>{project.name}<br /><em>Experience.</em></strong>
                      <span>Explore the project source<br />and implementation.</span>
                      <b>VIEW SOURCE ↗</b>
                    </div>
                    <div className="mock-shape">
                      <div className="shape-inner">{String(active + 1).padStart(2, '0')}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="visual-caption">
                <span>PROJECT PREVIEW</span>
                <span>{String(active + 1).padStart(2, '0')} — {String(projects.length).padStart(2, '0')}</span>
              </div>
            </div>
            <article className="project-info" key={`${project.name}-info`}>
              <div className="project-count">PROJECT
                <span>{String(active + 1).padStart(2, '0')}</span>
                <span className="count-line" />{project.year}
              </div>
              <h3>{project.name}</h3>
              <p className="project-type">{project.type}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">{project.stack.map((item) =>
                <span key={item}>{item}</span>)}
              </div>
              <div className="project-links">
                <a href={project.url} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={15} /></a>
                <a href={project.url} target="_blank" rel="noreferrer">View source
                  <Github size={15} />
                </a>
              </div>
              <div className="slider-controls">
                <div className="slider-dots" aria-label={`Project ${active + 1} of ${projects.length}`}>{projects.map((item, index) =>
                  <button key={item.name} aria-label={`Show ${item.name}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}
                </div>
                <div className="slider-arrows">
                  <button onClick={() => move(-1)} aria-label="Previous project">
                    <ArrowLeft size={17} />
                  </button>
                  <button onClick={() => move(1)} aria-label="Next project">
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span>02</span> / MY TOOLKIT
              </p>
              <h2>Learning by
                <span className="serif-accent">making.</span>
              </h2>
            </div>
            <p className="section-aside">Growing my toolkit with every
              <br />project, problem, and curiosity.
            </p>
          </div>
          <div className="skill-columns">
            <div className="skill-group">
              <div className="skill-group-title">
                <span className="skill-icon">
                  <Layers3 size={17} />
                </span>
                <div>
                  <h3>What I work with</h3>
                  <p>My current frontend toolkit</p>
                </div>
              </div>
              <div className="skill-list">{knownSkills.map((skill, i) =>
                <div className="skill-row" key={skill}>
                  <span className="skill-index">0{i + 1}</span>
                  <span>{skill}</span>
                  <span className="skill-status">IN USE</span>
                </div>)}
              </div>
            </div>
            <div className="skill-group learning-group">
              <div className="skill-group-title">
                <span className="skill-icon skill-icon-bright">
                  <Sparkles size={17} />
                </span>
                <div>
                  <h3>What I’m exploring</h3>
                  <p>My path toward full-stack</p>
                </div>
              </div>
              <div className="skill-list">{learningSkills.map((skill, i) =>
                <div className="skill-row" key={skill}>
                  <span className="skill-index">0{i + 1}</span>
                  <span>{skill}</span>
                  <span className="skill-status learning-status">LEARNING</span>
                </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="journey section-pad" id="journey">
        <div className="wrap journey-inner">
          <div>
            <p className="eyebrow"><span>03</span> / THE NEXT CHAPTER</p>
            <h2>Frontend is where
              <br />I started.
              <span className="serif-accent">Full stack
                <br />is where I’m headed.

              </span>
            </h2>
          </div>
          <div className="journey-copy">
            <div className="journey-badge">
              <Code2 size={18} />
              <span>ALWAYS IN PROGRESS</span>
            </div>
            <p>I love the craft of the frontend: making interfaces feel clear, useful, and good to use. Now I’m curious about the whole journey behind that experience, from data and auth to what happens when a user clicks “submit.”</p>

            <p>Supabase is my current step into that world. This portfolio will grow as my skills and projects do.</p>
            <a href="#contact" className="journey-link">Follow along
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="wrap contact-inner">
          <div>
            <p className="eyebrow">
              <span>04</span> / SAY HELLO
            </p>
            <h2>Have a project
              <br />in
              <span className="serif-accent">mind?</span>
            </h2>
          </div>
          <div className="contact-right">
            <p>I’m open to connecting with teams, collaborators, and people building interesting things.</p>
            <h2><b>Hire <span>me</span></b> <ArrowBigDown /></h2>
            <a className="email-link" href="mailto:jj6787409@gmail.com">jj6787409@gmail.com <ArrowUpRight size={18} /></a>

            <a className="whatsapp-link" href={`https://wa.me/2349038154101?text=${encodeURIComponent(
              `Hello Joshua, I came across your portfolio and would like to discuss a potential project with you. Please let me know your availability for a chat.`)}`} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={15} color="#25D366" />
              Chat on WhatsApp
              <ArrowUpRight size={18} />
            </a>
            <div className="social-links">
              <a href="https://github.com/">GitHub <ArrowUpRight size={14} /></a>
              <a href="https://www.linkedin.com/">LinkedIn <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer wrap">
      <a className="brand" href="#home">
        <span className="brand-mark">&lt;/&gt;</span>
        <span>Joshua
          <span className="brand-muted">James</span>
          <i>.</i>
        </span>
      </a>
      <span>DESIGNED & BUILT WITH CURIOSITY</span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
