import React, { useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download,
  Code2, Cpu, Database, BrainCircuit, Menu, X, ExternalLink,
  GraduationCap, BriefcaseBusiness, Award, Sparkles, ArrowRight,Monitor,Server
} from 'lucide-react';

const profile = {
  name: 'Kavin K.V',
  role: 'Computer Science Engineering Student',
  location: 'Coimbatore, Tamil Nadu',
  email: 'kavinkvk27@gmail.com',
  phone: '9363712727',
  linkedin: 'https://linkedin.com/in/kavin-k-v',
  github: 'https://github.com/kavin-gittyhub',
  cgpa: '8.24',
};

const projects = [
  {
    number: '01',
    title: 'Heart Rate Monitoring With Alert System',
    category: 'Wearable technology · Health monitoring',
    description: 'Developed an abnormal heart rate detection system using Java and embedded BLE communication to monitor real-time BPM data from a smartwatch PPG sensor.',
    details: 'Implemented threshold-based anomaly detection with a threshold range engine to identify cardiac irregularities and trigger automated emergency responses, including phone calls, SMS notifications and on-device alarms.',
    tags: ['Java', 'BLE', 'Smartwatch PPG', 'Real-time monitoring'],
    icon: <HeartIcon />,
    featured: true,
  },
  {
    number: '02',
    title: 'Intelligent Live Drowsiness Alert System',
    category: 'Computer vision · Driver safety',
    description: 'Built a real-time driver drowsiness detector using Python, OpenCV and facial landmarks on a live webcam feed.',
    details: 'Used Eye Aspect Ratio (EAR) and yawn detection to identify signs of fatigue and trigger instant audio alarms for the driver.',
    tags: ['Python', 'OpenCV', 'Facial landmarks', 'EAR','MAR'],
    icon: <BrainCircuit size={22} />,
    featured: false,
  },
];

function HeartIcon() {
  return <span className="heart-mark">♥</span>;
}

const skills = [
  { title: 'Programming', items: ['Java', 'Python', 'C'], icon: <Code2 /> },
  { title: 'Frontend', items: ['React','HTML', 'CSS'], icon: <Monitor /> },
  { title: 'Backend', items: ['SpringBoot', 'MySQL', 'RestAPIs'], icon: <Server /> },
  { title: 'Core concepts', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems (Basic)'], icon: <Cpu /> },
  { title: 'Area of interest', items: ['Full Stack Development','AI Machine Learning'], icon: <Sparkles /> },
];

const experience = [
  {
    company: 'IO Solutions',
    role: 'Data Science Intern',
    description: 'Learned machine learning techniques and developed a machine learning model to detect and classify brain tumor disease.',
    index: '01',
  },
  {
    company: 'Code Infinite',
    role: 'Full Stack Development Intern',
    description: 'Learned frontend and backend operations and developed a consumer-product website.',
    index: '02',
  },
];

const education = [
  { school: 'KPR Institute of Engineering and Technology', qualification: 'B.E. Computer Science and Engineering', score: 'CGPA 8.24 / 10.00', date: '2026' },
  { school: 'Amrita Vidyalayam (CBSE)', qualification: 'Higher Secondary Education', score: '80.2%', date: '2024' },
  { school: 'Amrita Vidyalayam (CBSE)', qualification: 'Secondary Education', score: '89.8%', date: '2022' },
];

const certifications = [
  'CodeChef — Problem Solving, Java',
  'Coursera — HTML, CSS, JavaScript for Web Developers',
  'NPTEL — Introduction to Industry 4.0 and Industrial Internet of Things',
  'NPTEL — Introduction to Information Retrieval',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoExists, setPhotoExists] = useState(true);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><img className="brand-avatar" src="/profile.webp" alt="Kavin profile" /><span>KAVIN<span className="brand-dot"> K.V</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="/KAVIN_K_V_RESUME.pdf" download>Resume <Download size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hello">Hello, I'm</p>
            <h1>Kavin <span>K.V.</span></h1>
            <h2>Building ideas into <span className="gradient-text">digital experiences.</span></h2>
            <p className="hero-description">Computer Science Engineering student with a passion for programming, problem-solving and full-stack development. I enjoy creating practical technology solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Let's connect <ArrowRight size={16} /></a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="social-divider" />
              <span className="location"><MapPin size={14} /> {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-orbit orbit-a" />
            <div className="photo-orbit orbit-b" />
            <div className="photo-card">
              <div className="photo-topline"><span>PROFILE / 001</span><span className="photo-live">● ONLINE</span></div>
              <div className="photo-frame">
                {photoExists && <img src="/profile.webp" alt="Kavin K.V profile" onError={() => setPhotoExists(false)} />}
                {!photoExists && <div className="photo-placeholder"><span>KK</span><small>ADD YOUR PHOTO</small></div>}
              </div>
              <div className="photo-caption"><div><strong>Kavin K.V</strong><span>Developer in progress</span></div><span className="photo-arrow"><ArrowUpRight size={20} /></span></div>
            </div>
            <div className="float-chip chip-code"><Code2 size={16} /> <span>Problem solver</span></div>
            <div className="float-chip chip-cgpa"><strong>8.24</strong><span>Current CGPA</span></div>
            <div className="hero-grid" />
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-space" id="about">
          <SectionHeading kicker="A LITTLE ABOUT ME" title="Curious mind. <span>Builder's mindset.</span>" />
          <div className="about-grid">
            <div className="about-copy">
              <p className="large-copy">I'm an engineering student at <strong>KPR Institute of Engineering and Technology</strong>, focused on strengthening my programming fundamentals and turning what I learn into useful applications.</p>
              <p>I enjoy exploring how software can solve real-world problems — from wearable health monitoring to computer-vision-based driver safety. I'm a quick learner who values teamwork, adaptability and continuous improvement.</p>
              <div className="about-tags"><span>Problem solving</span><span>Teamwork</span><span>Continuous learning</span></div>
            </div>
            <div className="stats-grid">
              <div className="stat-card"><span className="stat-number">8.24</span><span className="stat-label">CGPA / 10</span></div>
              <div className="stat-card"><span className="stat-number">02</span><span className="stat-label">PROJECTS</span></div>
              <div className="stat-card"><span className="stat-number">02</span><span className="stat-label">INTERNSHIPS</span></div>
              <div className="stat-card"><span className="stat-number">04</span><span className="stat-label">CERTIFICATES</span></div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap section-space" id="skills">
          <SectionHeading kicker="WHAT I WORK WITH" title="Skills & <span>toolkit.</span>" />
          <div className="skills-grid">
            {skills.map((group, i) => <div className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div><span className="skill-index">0{i + 1}</span>
              <h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </div>)}
          </div>
          <div className="soft-skills"><span className="soft-label">ALSO BRINGING</span><span>Leadership</span><i /> <span>Teamwork</span><i /> <span>Time management</span><i /> <span>Multitasking</span><i /> <span>Flexibility</span></div>
          <p className="language-line"><span>LANGUAGES</span> English <b>·</b> Tamil</p>
        </section>

        <section className="projects-section section-wrap section-space" id="projects">
          <SectionHeading kicker="SELECTED WORK" title="Projects that <span>solve problems.</span>" />
          <div className="projects-list">
            {projects.map(project => <article className={`project-card ${project.featured ? 'project-featured' : ''}`} key={project.number}>
              <div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className="project-icon">{project.icon}</span></div>
              <div className="project-content"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><p className="project-details">{project.details}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <div className="project-foot"><span>PERSONAL / ACADEMIC PROJECT</span><span className="project-open"><ArrowUpRight size={19} /></span></div>
            </article>)}
          </div>
        </section>

        <section className="experience-section section-wrap section-space" id="experience">
          <SectionHeading kicker="WHERE I'VE LEARNED" title="Experience & <span>education.</span>" />
          <div className="experience-grid">
            <div className="timeline-column"><div className="column-title"><BriefcaseBusiness size={18} /> INTERNSHIPS</div>
              <div className="timeline">{experience.map(item => <div className="timeline-item" key={item.company}><span className="timeline-dot" /><div className="timeline-meta"><span>{item.index} / INTERNSHIP</span><span>{item.duration}</span></div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p></div>)}</div>
            </div>
            <div className="education-column"><div className="column-title"><GraduationCap size={19} /> EDUCATION</div>
              <div className="education-list">{education.map((item, i) => <div className="education-item" key={item.school + item.date}><div className="education-date">{item.date}</div><div><h3>{item.school}</h3><p>{item.qualification}</p><span>{item.score}</span></div></div>)}</div>
            </div>
          </div>
        </section>

        <section className="cert-section section-wrap section-space" id="certifications">
          <SectionHeading kicker="ALWAYS LEARNING" title="Certifications & <span>courses.</span>" />
          <div className="cert-list">{certifications.map((cert, i) => <div className="cert-item" key={cert}><span className="cert-no">0{i + 1}</span><Award size={18} /><span>{cert}</span><ArrowUpRight size={16} className="cert-arrow" /></div>)}</div>
        </section>

        <section className="contact-section section-wrap section-space" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <div className="contact-content"><span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let's make something <span>meaningful.</span></h2><p>I'm open to connecting, learning and exploring opportunities in software development.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} /></a></div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={17} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={16} /></a>
              <a href={`tel:${profile.phone}`}><Phone size={17} /><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={16} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /><span><small>LINKEDIN</small>Connect with me</span><ExternalLink size={15} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /><span><small>GITHUB</small>Explore my code</span><ExternalLink size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><img className="brand-avatar" src="/profile.webp" alt="Kavin profile" /><span>KAVIN<span className="brand-dot">.</span></span></a><span>Designed & built by Kavin K.V</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

function SectionHeading({ kicker, title }) {
  return <div className="section-heading"><span className="section-kicker">{kicker}</span><h2 dangerouslySetInnerHTML={{ __html: title }} /></div>;
}

export default App;
