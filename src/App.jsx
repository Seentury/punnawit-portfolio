import React, { useEffect, useState } from 'react';

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';

const profile = {
  name: 'Punnawit Jantakard',
  role: 'Front-End / Full Stack Developer',
  location: 'Nonthaburi, Thailand',
  email: 'seentury1999@gmail.com',
  phone: '093-575-8302',
  linkedin: 'https://www.linkedin.com/in/punnawit-jantakard-1248b1250/',
  github: 'https://github.com/',
  summary:
    'Developer with more than 3 years of experience building responsive web applications, business dashboards, reporting systems, and internal management tools using React.js and Next.js.',
};

const skills = [
  'React.js',
  'Next.js',
  'JavaScript',
  'TypeScript',
  'Ant Design',
  'Lodash',
  'REST API',
  'Git',
  'Responsive Design',
  'Figma to Web',
];

const experiences = [
  {
    period: 'Dec 2022 — Present',
    company: 'Rapidtech',
    role: 'Full Stack Developer (Front-End Focus)',
    description:
      'Developed and maintained web applications with React.js and Next.js. Responsible for dashboards, tracking, reports, user management, quotations, sales orders, invoices, and POS-related workflows.',
  },
];

const projects = [
  {
    title: 'Rapidwork',
    type: 'Business Web Application',
    description:
      'A business operations platform featuring dashboard, tracking, reports, user management, quotation, sales order, and invoice modules.',
    tech: ['React.js', 'Ant Design', 'REST API', 'Lodash'],
    link: '#',
  },
  {
    title: 'Toll POS',
    type: 'Point of Sale System',
    description:
      'A POS interface designed for operational speed, clear transaction flows, and reliable use in real business environments.',
    tech: ['React.js', 'JavaScript', 'Responsive UI'],
    link: '#',
  },
  {
    title: 'Developer Portfolio',
    type: 'Personal Website',
    description:
      'A responsive portfolio website used to present experience, skills, selected projects, and contact information.',
    tech: ['React', 'Vite', 'CSS'],
    link: '#',
  },
];

const navItems = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('home')}>
          PJ<span>.</span>
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
          <button
            className="theme-button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Switch theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I’m</p>
            <h1>{profile.name}</h1>
            <h2>{profile.role}</h2>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              {/* <button className="primary-button" onClick={() => scrollTo('projects')}>
                View projects <ArrowUpRight size={18} />
              </button> */}
              <a className="secondary-button" href={`mailto:${profile.email}`}>
                Contact me
              </a>
            </div>

            <div className="quick-info">
              <span><MapPin size={17} /> {profile.location}</span>
              <span><BriefcaseBusiness size={17} /> 3+ years experience</span>
            </div>
          </div>

          <div className="hero-card" aria-label="Developer profile card">
            <div className="avatar-placeholder">PJ</div>
            <div>
              <p className="status"><span /> Available for opportunities</p>
              <h3>Building practical web experiences</h3>
              <p>Focused on clean interfaces, maintainable code, and reliable business workflows.</p>
            </div>
          </div>
        </section>

        <section className="section split-section" id="about">
          <div>
            <p className="section-kicker">About me</p>
            <h2 className="section-title">Turning business requirements into usable products.</h2>
          </div>
          <div className="about-copy">
            <p>
              I specialize in front-end development with React.js and Next.js,
              creating responsive interfaces for dashboards, reports, tracking,
              user management, and business document workflows.
            </p>
            <p>
              I enjoy simplifying complex processes into interfaces that are
              clear for users and easy for development teams to maintain.
            </p>
          </div>
        </section>

        <section className="section">
          <p className="section-kicker">Core skills</p>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <Code2 size={20} />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">Professional journey</h2>

          <div className="timeline">
            {experiences.map((item) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-dot" />
                <p className="period">{item.period}</p>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Projects and systems</h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">0{index + 1}</div>
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
                <a href={project.link} onClick={(event) => project.link === '#' && event.preventDefault()}>
                  {/* Project details <ArrowUpRight size={17} /> */}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">Let’s build something useful together.</h2>
            <p>
              I’m open to Front-End Developer and Full Stack Developer opportunities.
            </p>
          </div>

          <div className="contact-list">
            <a href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
            <a href={`tel:${profile.phone}`}><Phone /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
            {/* <a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a> */}
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Designed and built with React.</p>
      </footer>
    </div>
  );
}

export default App;
