import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ArrowUpRight, Menu, X, Cloud, ShieldCheck, Workflow,
  Activity, Server, Gauge, Bot, CheckCircle2, Layers3, Terminal,
  Linkedin, Mail, ChevronDown
} from 'lucide-react';
import './styles.css';

const services = [
  {
    icon: Cloud, number: '01', title: 'Cloud & Infrastructure Engineering',
    text: 'Design, migrate and operate dependable cloud and hybrid environments, from foundational infrastructure to production readiness.',
    tags: [
  'AWS',
  'Microsoft Azure',
  'Google Cloud (GCP)',
  'Oracle Cloud (OCI)',
  'Hybrid & On-prem'
]
  },
  {
    icon: Workflow, number: '02', title: 'DevOps & Platform Engineering',
    text: 'Build repeatable software delivery and platform workflows that help teams release safely, consistently and faster.',
    tags: ['CI/CD', 'Kubernetes', 'Terraform', 'Ansible', 'GitOps']
  },
  {
    icon: Activity, number: '03', title: 'SRE & Reliability Engineering',
    text: 'Improve service reliability with measurable objectives, actionable observability, incident response and operational excellence.',
    tags: ['SLI / SLO', 'Error Budgets', 'Incident Management', 'RCA']
  },
  {
    icon: Bot, number: '04', title: 'AIOps & Intelligent Operations',
    text: 'Apply AI-assisted operations to reduce alert noise, identify unusual behaviour, correlate events and accelerate incident investigation.',
    tags: ['Alert Correlation', 'Anomaly Detection', 'Incident Intelligence', 'Automated RCA']
  },
  {
    icon: Layers3, number: '05', title: 'GenAI, RAG & SRE Assistants',
    text: 'Create knowledge-grounded assistants that help engineers search runbooks, query operational knowledge and get context during incidents.',
    tags: ['RAG', 'Vector Search', 'SRE Chatbots', 'Runbook Assistant']
  },
  {
    icon: Terminal, number: '06', title: 'Automation & Cloud Optimization',
    text: 'Reduce repetitive work and operational cost with Python automation, infrastructure as code, workflow integration and resource optimization.',
    tags: ['Python', 'Self-healing Workflows', 'FinOps', 'Cost Optimization']
  }
];

const principles = [
  ['Reliability first', 'Build for availability, resilience and predictable operations—not just a successful deployment.'],
  ['Automation with purpose', 'Automate repeatable work to reduce manual effort, inconsistency and avoidable risk.'],
  ['Clear operational visibility', 'Make system health easier to understand with meaningful metrics, logs, alerts and service objectives.'],
  ['Practical engineering', 'Choose solutions that fit the business, team capability and operating budget.']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    closeMenu();
  };

  return (
    <div className="site-shell">
      <div className="top-strip"><div className="container strip-inner"><span>Cloud infrastructure · SRE · DevOps · Automation</span><span className="strip-right">Engineering for dependable digital services <span className="pulse-dot" /></span></div></div>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Narevix home"><img src="/narevix-logo.webp" alt="Narevix AI Technologies — Reliable Infrastructure. Intelligent Automation." /></a>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <button className="nav-cta" onClick={() => scrollTo('contact')}>Let's talk <ArrowUpRight size={16} /></button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> TECHNOLOGY THAT WORKS IN THE REAL WORLD</div>
              <h1>Build resilient systems.<br /><span>Move forward</span> with confidence.</h1>
                <p className="hero-subtitle"> Multi-Cloud | SRE | DevOps | AIOps | Generative AI</p>
              <p className="hero-lede">Narevix helps businesses engineer reliable cloud platforms, modernize DevOps delivery and apply AI to make IT operations more intelligent.</p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => scrollTo('contact')}>Discuss a project <ArrowRight size={17} /></button>
                <button className="btn btn-quiet" onClick={() => scrollTo('services')}>Explore our services <ArrowUpRight size={17} /></button>
              </div>
              <div className="hero-proof">
                <div className="proof-icon"><ShieldCheck size={19} /></div>
                <div><strong>Reliability-minded engineering</strong><small>Cloud · SRE · DevOps · AIOps</small></div>
              </div>
            </div>
            <div className="hero-visual" aria-label="Cloud infrastructure and automation illustration">
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="visual-glow" />
              <div className="visual-card main-card">
                <div className="card-top"><span className="window-dots"><i /><i /><i /></span><span className="live-label"><b /> SYSTEM OVERVIEW</span></div>
                <div className="visual-title">Infrastructure health</div>
                <div className="health-row"><div className="health-icon"><Activity size={18} /></div><div><strong>Service reliability</strong><small>Monitoring & observability</small></div><span className="status-pill">VISIBLE</span></div>
                <div className="health-row"><div className="health-icon blue"><Workflow size={18} /></div><div><strong>Delivery workflow</strong><small>Repeatable automation</small></div><span className="status-pill blue-pill">STREAMLINED</span></div>
                <div className="health-row"><div className="health-icon violet"><Cloud size={18} /></div><div><strong>Cloud foundation</strong><small>Scalable infrastructure</small></div><span className="status-pill">READY</span></div>
                <div className="signal-chart"><div className="signal-label"><span>Operational visibility</span><span>METRICS · LOGS · TRACES</span></div><svg viewBox="0 0 440 88" role="img" aria-label="Illustrative rising monitoring line"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#17a9e8" stopOpacity=".22"/><stop offset="100%" stopColor="#17a9e8" stopOpacity="0"/></linearGradient></defs><path d="M0 65 C30 61 32 42 65 49 S105 70 135 43 S185 48 210 31 S255 51 282 25 S330 42 355 18 S410 28 440 7 L440 88 L0 88Z" fill="url(#area)"/><path d="M0 65 C30 61 32 42 65 49 S105 70 135 43 S185 48 210 31 S255 51 282 25 S330 42 355 18 S410 28 440 7" fill="none" stroke="#159bd8" strokeWidth="3" strokeLinecap="round"/></svg></div>
              </div>
              <div className="float-chip chip-top"><span className="chip-symbol"><CheckCircle2 size={17} /></span><span><strong>Designed for resilience</strong><small>Operational confidence</small></span></div>
              <div className="float-chip chip-bottom"><span className="chip-symbol chip-symbol-dark"><Terminal size={17} /></span><span><strong>Less manual effort</strong><small>More repeatable delivery</small></span></div>
              <div className="visual-caption">ENGINEER · AUTOMATE · IMPROVE</div>
            </div>
          </div>
          <div className="container hero-bottom"><span>BUILT AROUND WHAT MATTERS</span><div className="hero-bottom-items"><span><CheckCircle2 size={15} /> Resilience</span><span><CheckCircle2 size={15} /> Visibility</span><span><CheckCircle2 size={15} /> Efficiency</span></div></div>
        </section>

        <section className="intro-band">
          <div className="container intro-inner"><div className="section-kicker">THE NAREVIX FOCUS</div><p>Technology should make business operations <em>more reliable, intelligent and easier to run.</em></p><div className="intro-mark"><Layers3 size={28} /></div></div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading"><div><div className="section-kicker">WHAT WE DO</div><h2>Engineering foundations<br />for <span>what's next.</span></h2></div><p>From multi-cloud foundations to AI-assisted incident intelligence, we connect proven SRE and DevOps practices with practical automation.</p></div>
            <div className="service-grid">{services.map((s) => <article className="service-card" key={s.number}><div className="service-card-top"><div className="service-icon"><s.icon size={22} /></div><span>{s.number}</span></div><h3>{s.title}</h3><p>{s.text}</p><div className="tag-list">{s.tags.map(t => <span key={t}>{t}</span>)}</div><div className="card-arrow"><ArrowUpRight size={18} /></div></article>)}</div>
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="container approach-layout">
            <div className="approach-left"><div className="section-kicker light-kicker">HOW WE THINK</div><h2>Good engineering is more than getting it <span>running.</span></h2><p>It is about making systems understandable, maintainable and ready for the demands placed on them.</p><button className="btn btn-light" onClick={() => scrollTo('contact')}>Talk through your needs <ArrowRight size={17} /></button></div>
            <div className="principle-list">{principles.map(([title, text], i) => <div className="principle" key={title}><div className="principle-number">0{i+1}</div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="principle-arrow" size={18} /></div>)}</div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="about-visual"><div className="about-logo-wrap"><img src="/narevix-logo.webp" alt="Narevix AI Technologies logo" /></div><div className="about-note"><span className="note-line" /> RELIABLE BY DESIGN</div></div>
            <div className="about-copy"><div className="section-kicker">ABOUT NAREVIX</div><h2>Practical technology.<br /><span>Lasting confidence.</span></h2><p className="about-lede">Narevix AI Technologies is an independent technology services venture focused on multi-cloud infrastructure across AWS, Microsoft Azure, Google Cloud and Oracle Cloud Infrastructure (OCI), Site Reliability Engineering, DevOps automation and AI-powered IT operations.</p><div className="about-points"><span><CheckCircle2 size={17} /> Engineering-led thinking</span><span><CheckCircle2 size={17} /> Automation where it adds value</span><span><CheckCircle2 size={17} /> Reliability throughout the lifecycle</span></div></div>
          </div>
        </section>

        <section className="faq-section">
          <div className="container faq-layout"><div><div className="section-kicker">WORKING TOGETHER</div><h2>Start with the<br /><span>challenge.</span></h2><p>Every environment is different. A useful first conversation starts with the problem you want to solve.</p></div><div className="faq-list">{[
            ['What kind of work can Narevix support?', 'AWS, Azure and Google Cloud infrastructure; SRE and observability; CI/CD and platform engineering; Kubernetes; Terraform and Ansible; AIOps; RAG-based SRE assistants; and incident automation.'],
            ['Can we start with a small engagement?', 'Yes. A focused assessment, a specific automation task or a reliability improvement can be a sensible starting point. Scope and delivery can be discussed around your needs.'],
            ['What does AI-assisted SRE or AIOps mean?', 'Examples include RAG assistants grounded in runbooks and incident history, alert correlation, anomaly detection, incident summarization and guided or automated RCA. Any remediation should have appropriate approvals, guardrails and auditability.']
          ].map(([q,a],i)=><div className={faqOpen===i?'faq-item active':'faq-item'} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><ChevronDown size={18}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-card"><div className="contact-orb" /><div className="contact-content"><div className="section-kicker light-kicker">HAVE A PROJECT IN MIND?</div><h2>Let's make your<br /><span>next step stronger.</span></h2><p>Tell us what you are building, modernizing or trying to make more reliable. Let's explore how cloud, SRE, DevOps and AI-assisted operations can help.</p><a className="btn btn-light" href="mailto:support@narevix.in?subject=Narevix%20-%20Project%20Enquiry">Email Narevix <ArrowUpRight size={17}/></a><small className="contact-hint">support@narevix.in</small></div><div className="contact-side"><div className="contact-side-icon"><Mail size={22}/></div><span>OPEN TO DISCUSSIONS</span><strong>Cloud · SRE · DevOps<br/>AIOps · GenAI</strong><div className="side-line" /><small>India · Working with teams everywhere</small></div></div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-main"><a className="footer-brand" href="#home"><img src="/narevix-logo.webp" alt="Narevix AI Technologies" /></a><div className="footer-tagline">Reliable Infrastructure.<br/><span>Intelligent Automation.</span></div><div className="footer-links"><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Narevix AI Technologies. All rights reserved.</span><span>Built with a reliability-first mindset.</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
