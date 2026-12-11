import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Copy,
  Cpu, ExternalLink, Github, Layers3, Linkedin, Mail, MapPin, Menu,
  Phone, Radio, Send, X
} from 'lucide-react';
import { portfolioData as data } from './data/portfolioData.js';

const navigation = [
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Contact', 'contact']
];

function SocialIcon({ type, size = 19 }) {
  const icons = { github: Github, linkedin: Linkedin, mail: Mail, phone: Phone };
  const Icon = icons[type];
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollableHeight > 0 ? Math.min((window.scrollY / scrollableHeight) * 100, 100) : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

function Header() {
  const [activeSection, setActiveSection] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navigation.map(([, id]) => id);
    const updateFromScroll = () => {
      if (window.scrollY <= 120) {
        setActiveSection('about');
        return;
      }

      let current = 'about';
      sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(entries => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        if (visibleSections.length && window.scrollY > 120) {
          setActiveSection(visibleSections[0].target.id);
        }
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    sectionIds.forEach(id => {
      const section = document.getElementById(id);
      if (section && observer) observer.observe(section);
    });
    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={`${data.name}, home`} onClick={closeMenu}>
          <span className="brand-mark">H<span>.</span></span>
          <span className="brand-name">hemanth<span>reddy</span></span>
        </a>
        <div className="desktop-nav">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="resume-button" href={data.resumePath} target="_blank" rel="noopener noreferrer" download>
            Resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`} aria-hidden={!menuOpen}>
        {navigation.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeSection === id ? 'active' : ''}
            aria-current={activeSection === id ? 'location' : undefined}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {label}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-copy reveal">
          <div className="availability"><span className="pulse-dot" />Open to Embedded Systems, IoT &amp; Software Roles</div>
          <p className="hero-kicker"><span>&lt;</span> ECE · EMBEDDED · CONNECTED SYSTEMS <span>/&gt;</span></p>
          <h1>Vanga Hemanth<br /><span>Reddy</span><span className="cyan-period">.</span></h1>
          <p className="hero-description">
            Final-year B.Tech ECE student &amp; AICTE-EduSkills Certified Microchip Embedded System Developer (Grade O, 100%). Building multi-factor hardware prototypes and real-time cloud-connected IoT dashboards.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore Projects <ArrowDownRight size={18} /></a>
            <a className="button button-secondary" href="#contact">Let’s Connect <ArrowRight size={18} /></a>
            <a className="button button-secondary hero-resume-button" href={data.resumePath} target="_blank" rel="noopener noreferrer" download>Download Resume <ArrowDown size={17} /></a>
          </div>
          <div className="hero-meta">
            <span className="location-tag"><MapPin size={17} aria-hidden="true" />{data.location}</span>
            <div className="social-links" aria-label="Social and direct contact links">
              {data.socialLinks.map(link => (
                <a key={link.label} href={link.href} aria-label={link.label} title={link.label} target="_blank" rel="noopener noreferrer">
                  <SocialIcon type={link.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <aside className="profile-panel reveal" aria-label="Profile and engineering highlights">
          <div className="profile-panel-heading">
            <span className="mono-label">ENGINEERING PROFILE</span>
            <span className="status-live"><span className="pulse-dot" /> AVAILABLE</span>
          </div>
          <div className="profile-frame">
            <img src={data.profilePath} alt="Vanga Hemanth Reddy" />
            <div className="profile-image-shade" aria-hidden="true" />
            <div className="profile-caption"><span>{data.name}</span><span>ECE · CLASS OF 2027</span></div>
          </div>
          <div className="telemetry-grid">
            {data.highlights.map(item => (
              <div className="telemetry-pill" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="profile-panel-footer"><Radio size={17} aria-hidden="true" /><span>HARDWARE MEETS THE CLOUD</span><span className="footer-signal">●●●</span></div>
        </aside>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} aria-hidden="true" /></a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading eyebrow="01 / ABOUT & EDUCATION" title="Engineering, end to end." note="From firmware and circuit design to connected applications, I build systems that work across the whole stack." />
        <div className="about-grid">
          <article className="panel bio-card reveal">
            <div className="card-overline"><span className="icon-tile"><Code2 size={20} /></span><span className="mono-label">THE ENGINEER</span></div>
            <h3>Building at the intersection of hardware and software.</h3>
            <p>I’m a final-year Electronics &amp; Communication Engineering student focused on practical embedded engineering. I work with C, Embedded C, Python, and Verilog; develop microcontroller firmware; design PCBs in KiCad; and take IoT prototypes from first schematic through hardware validation and full-cycle cloud-connected applications.</p>
            <div className="bio-tags"><span>Microcontroller firmware</span><span>KiCad PCB design</span><span>Full-cycle IoT</span></div>
          </article>
          <article className="panel education-card reveal">
            <div className="card-overline"><span className="icon-tile icon-tile-indigo"><Layers3 size={20} /></span><span className="mono-label">EDUCATION TIMELINE</span></div>
            <div className="education-list">
              {data.education.map((item, index) => (
                <div className="education-item" key={item.degree}>
                  <span className="education-index">0{index + 1}</span>
                  <div className="education-details">
                    <h3>{item.degree}</h3>
                    <p>{item.school}{item.location ? ` · ${item.location}` : ''}</p>
                    <div className="education-meta"><span>{item.period}</span><strong>{item.result}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectArt({ index }) {
  if (index === 0) {
    return (
      <div className="project-art parking-art" aria-hidden="true">
        <div className="parking-art-top"><span>Demo view</span><span className="art-online"><i /> SYNCED</span></div>
        <div className="parking-grid">{Array.from({ length: 9 }, (_, slot) => <span key={slot} className={slot === 4 ? 'slot-occupied' : ''}>{`P0${slot + 1}`}</span>)}</div>
        <div className="art-connection"><span /><i /><span>FIREBASE RTDB</span><i /><span>ESP32</span></div>
      </div>
    );
  }

  return (
    <div className="project-art ration-art" aria-hidden="true">
      <div className="ration-signal"><span /><span /><span /><span /><span /></div>
      <div className="ration-chip"><Cpu size={39} /><strong>ATmega328P</strong><span>AUTH → WEIGHT → DISPENSE</span></div>
      <div className="ration-auth"><span>RFID</span><i /><span>BIOMETRIC</span><i /><span>SMS OTP</span></div>
    </div>
  );
}

function Projects() {
  function trackProjectPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - bounds.top}px`);
  }

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading eyebrow="02 / FLAGSHIP PROJECTS" title="Designed. Built. Validated." note="Two end-to-end systems bringing together embedded hardware, secure verification, and real-world interfaces." />
        <div className="project-grid">
          {data.projects.map((project, index) => (
            <article
              className="project-card panel reveal"
              key={project.number}
              onMouseMove={trackProjectPointer}
            >
              <ProjectArt index={index} />
              <div className="project-card-content">
                <div className="project-heading">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className={`project-status status-${project.statusType}`}><i />{project.status}</span>
                </div>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-highlights">
                  {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="tech-list" aria-label="Technology stack">
                  {project.technologies.map(tech => <span key={tech}>{tech}</span>)}
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} aria-hidden="true" />{project.linkLabel}<ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading eyebrow="03 / EXPERIENCE & RESEARCH" title="Applied learning. Published work." note="Embedded systems training, engineering research, and certifications that reinforce hands-on practice." />
        <div className="experience-grid">
          {data.experience.map((item, index) => (
            <article className="experience-card panel reveal" key={item.title}>
              <div className="experience-card-top"><span className="experience-index">0{index + 1}</span><span className="experience-kind">{item.kind}</span></div>
              <h3>{item.title}</h3>
              <p className="experience-org">{item.organization}</p>
              <p className="experience-date">{item.date}</p>
              <p className="experience-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const icons = { code: Code2, cpu: Cpu, layers: Layers3 };
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading eyebrow="04 / ENGINEERING TOOLKIT" title="Built for the full stack." note="A practical toolkit spanning code, embedded systems, electronics design, and cloud development." />
        <div className="skills-grid">
          {data.skills.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <article className="panel skill-card reveal" key={group.title}>
                <div className="skill-top"><span className={`icon-tile ${index === 1 ? 'icon-tile-indigo' : ''}`}><Icon size={20} /></span><span className="mono-label">0{index + 1} / SKILLS</span></div>
                <h3>{group.title}</h3>
                <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState({ status: 'idle', message: '' });
  const [toast, setToast] = useState('');
  const [copiedLabel, setCopiedLabel] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
  }

  function validateForm() {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (form.subject.trim().length < 2) nextErrors.subject = 'Add a subject (at least 2 characters).';
    if (form.message.trim().length < 10) nextErrors.message = 'Write at least 10 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function submitForm(event) {
    event.preventDefault();
    setFormState({ status: 'idle', message: '' });
    if (!validateForm()) return;

    setFormState({ status: 'loading', message: '' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'a0bb84fa-0a65-4ba1-837c-9570ab672dc0',
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        })
      });
      const result = await response.json();
      if (result.success === true) {
        setFormState({ status: 'success', message: 'Message sent! I’ll get back to you soon.' });
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setFormState({ status: 'error', message: result.message || 'Unable to send your message right now.' });
      }
    } catch (error) {
      setFormState({ status: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Please email me directly.' });
    }
  }

  async function copyContact(value, label) {
    window.clearTimeout(toastTimer.current);
    setCopiedLabel('');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable in this browser.');
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setToast(`${label} copied to clipboard.`);
    } catch {
      setToast(`Could not copy ${label.toLowerCase()}. Select and copy it directly.`);
    }
    toastTimer.current = window.setTimeout(() => {
      setToast('');
      setCopiedLabel('');
    }, 2600);
  }

  const contactCards = [
    { label: 'Email', value: data.email, href: `mailto:${data.email}`, icon: Mail },
    { label: 'Phone', value: data.phone, href: 'tel:+916303505893', icon: Phone },
    { label: 'Location', value: data.location, href: 'https://maps.google.com/?q=Hyderabad%2C+Telangana%2C+India', icon: MapPin }
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading eyebrow="05 / CONTACT" title="Let’s build something useful." note="Open to embedded systems, IoT, and software roles, as well as thoughtful engineering collaborations." />
        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-cards reveal">
              {contactCards.map(({ label, value, href, icon: Icon }) => (
                <article className="contact-card panel" key={label}>
                  <span className="contact-icon"><Icon size={21} aria-hidden="true" /></span>
                  <div className="contact-card-copy">
                    <span className="contact-label">{label}</span>
                    <a href={href} target={label === 'Location' ? '_blank' : undefined} rel={label === 'Location' ? 'noopener noreferrer' : undefined}>{value}</a>
                  </div>
                  <button type="button" className="copy-button" onClick={() => copyContact(value, label)} aria-label={`Copy ${label.toLowerCase()}`}>
                    {copiedLabel === label ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}<span>Copy</span>
                  </button>
                </article>
              ))}
            </div>
            <div className="contact-note"><span className="pulse-dot" />Currently open to engineering opportunities</div>
          </div>
          <form className="contact-form panel reveal" onSubmit={submitForm} noValidate>
            <div className="form-heading"><span className="mono-label">SEND A MESSAGE</span><span className="form-secure"><span className="pulse-dot" /> Direct to inbox</span></div>
            <div className="form-row">
              <label>Name
                <input name="name" value={form.name} onChange={updateField} placeholder="Your name" autoComplete="name" required aria-invalid={Boolean(errors.name)} />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </label>
              <label>Email
                <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" autoComplete="email" required aria-invalid={Boolean(errors.email)} />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </label>
            </div>
            <label>Subject
              <input name="subject" value={form.subject} onChange={updateField} placeholder="What would you like to discuss?" required aria-invalid={Boolean(errors.subject)} />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </label>
            <label>Message
              <textarea name="message" value={form.message} onChange={updateField} placeholder="Tell me a little about it..." rows="5" required aria-invalid={Boolean(errors.message)} />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </label>
            <div className="form-footer">
              <button className="button button-primary submit-button" type="submit" disabled={formState.status === 'loading'}>
                {formState.status === 'loading' ? <><span className="spinner" />Sending…</> : <>Send message <Send size={17} /></>}
              </button>
              <span className="form-footnote">Your message goes directly to my inbox.</span>
            </div>
            {formState.message && (
              <div className={`form-feedback feedback-${formState.status}`} role={formState.status === 'error' ? 'alert' : 'status'}>
                {formState.message}
                {formState.status === 'error' && <> <a href={`mailto:${data.email}`}>Email me directly</a>.</>}
              </div>
            )}
          </form>
        </div>
      </div>
      <div className={`toast ${toast ? 'toast-visible' : ''}`} role="status" aria-live="polite">
        {toast.startsWith('Could not') ? <X size={17} /> : <Check size={17} />}{toast}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#home" aria-label={`${data.name}, back to top`}>
          <span className="brand-mark">H<span>.</span></span><span className="brand-name">hemanth<span>reddy</span></span>
        </a>
        <p>Designed with intent. Built with curiosity.</p>
        <div className="footer-right"><span>© {new Date().getFullYear()} {data.name}</span><a href="#home">Back to top <ArrowUpRight size={16} /></a></div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealElements.forEach(element => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.documentElement.classList.add('reveal-ready');
    revealElements.forEach(element => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
