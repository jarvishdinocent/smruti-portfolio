import Navbar from "@/components/Navbar";
import {
  articles, email, heroLandscape, incidentArticle, investigationExample, medium, profiles, projects,
} from "./portfolio-content";

const publicationDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const cvUrl = "/Smruti-Ranjan-Pradhan-CV.pdf";

const specialties = [
  { name: "Threat Hunting", icon: "shield" },
  { name: "Threat Intelligence", icon: "network" },
  { name: "Web Application Security", icon: "globe" },
  { name: "OSINT", icon: "search" },
  { name: "SOC Operations", icon: "monitor" },
  { name: "DFIR", icon: "timeline" },
  { name: "AI & Automation", icon: "chip" },
] as const;

function SpecialtyIcon({ icon }: { icon: (typeof specialties)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === "shield" && <path d="M12 2 4 5v6c0 5 3.4 8.2 8 11 4.6-2.8 8-6 8-11V5l-8-3ZM9 12l2 2 4-4" />}
      {icon === "network" && <><path d="M12 7v3m-2 4-4 3m8-3 4 3" /><circle cx="12" cy="12" r="2.5" /><circle cx="12" cy="4.5" r="2" /><circle cx="4.5" cy="18.5" r="2" /><circle cx="19.5" cy="18.5" r="2" /></>}
      {icon === "globe" && <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 7.5h14M5 16.5h14" /></>}
      {icon === "monitor" && <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8m-4-4v4m-6-9h3l2-3 2 5 2-2h3" /></>}
      {icon === "timeline" && <><path d="M12 3v4m0 4v3m0 4v3M5 7h3m8 7h3M5 20h3" /><circle cx="12" cy="9" r="2" /><circle cx="12" cy="16" r="2" /></>}
      {icon === "chip" && <><rect x="5" y="5" width="14" height="14" rx="3" /><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3m-12-3h4m-2-2v4" /></>}
      {icon === "search" && <><circle cx="10" cy="10" r="6" /><path d="m14.5 14.5 5 5M7.5 11l1.5-2 1.5 2 2-3" /></>}
    </svg>
  );
}

const trail = ["Observe", "Corroborate", "Assess", "Decide"];

function EvidenceTrail() {
  return (
    <div className="evidence-trail" aria-hidden="true">
      {trail.map((stage) => <span key={stage}>{stage}</span>)}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar cvUrl={cvUrl} />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          {/* The local derivatives are already optimized and this scenery is decorative. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-landscape" src={heroLandscape} srcSet="/hero-landscape-small.webp 800w, /hero-landscape.webp 1672w" sizes="100vw" alt="" fetchPriority="high" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="identity">Independent Security Researcher</p>
              <h1 id="hero-title">Smruti Ranjan <em>Pradhan</em></h1>
              <p className="hero-catchline">Every finding needs a trail.</p>
              <p className="hero-intro">I hunt threats, reconstruct intrusions, and build tools that help security teams verify what happened.</p>
              <div className="actions">
                <a className="button button-primary" href="#projects">Explore my work</a>
                <a className="button button-secondary" href="#research">Read my research</a>
              </div>
            </div>
            <EvidenceTrail />
          </div>
        </section>

        <div className="specialties-band">
          <ul className="shell hero-specialties" aria-label="Areas of practice">
            {specialties.map(({ name, icon }) => (
              <li key={name}><SpecialtyIcon icon={icon} /><span>{name}</span></li>
            ))}
          </ul>
        </div>

        <section className="section paper" id="projects" tabIndex={-1} aria-labelledby="work-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="work-title">Selected work</h2>
              <p>Open-source projects and practical examples from threat hunting, intelligence, and web security.</p>
            </div>
            <div className="project-grid">
              {projects.map((item) => (
                <article className={`project project-${item.icon}`} key={item.title}>
                  <div className="project-visual" aria-hidden="true"><SpecialtyIcon icon={item.icon} /></div>
                  <p className="eyebrow">{item.kind}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="project-links">
                    {item.links.map(({ label, href }) => (
                      <a className="text-link" href={href} key={href}>{label}</a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section method-section" id="method" tabIndex={-1} aria-labelledby="method-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="method-title">How I investigate</h2>
              <p>Start with a question the telemetry can answer. Test the simplest benign explanation and document what would change the decision.</p>
            </div>
            <figure className="investigation-example">
              <figcaption className="eyebrow">Illustrative investigation</figcaption>
              <ol>
                {investigationExample.map((step) => (
                  <li key={step.title}><strong>{step.title}</strong><p>{step.description}</p></li>
                ))}
              </ol>
            </figure>
          </div>
        </section>

        <section className="section paper research-section" id="research" tabIndex={-1} aria-labelledby="research-title">
          <div className="shell">
            <div className="section-heading"><h2 id="research-title">Research &amp; writing</h2></div>
            <div className="research-grid">
              <article className="featured-article">
                <p className="eyebrow">{incidentArticle.category}</p>
                <h3>{incidentArticle.title}</h3>
                <p>{incidentArticle.description}</p>
                <a className="text-link" href={incidentArticle.href}>Read the investigation</a>
              </article>
              <div className="reading-list" id="writing">
                {articles.map((article) => (
                  <article key={article.href}>
                    <p className="eyebrow article-meta">
                      {article.category} <time dateTime={article.date}>{publicationDate.format(new Date(article.date))}</time>
                    </p>
                    <h3><a href={article.href}>{article.title}</a></h3>
                    <p>{article.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <a className="text-link more-writing" href={medium}>More writing on Medium</a>
          </div>
        </section>

        <section className="section about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="shell split-layout">
            <h2 id="about-title">About me</h2>
            <div className="body-copy">
              <p>I came to security operations through IT support. It taught me what normal looks like in a real environment, which still matters when I’m investigating suspicious activity or deciding whether an alert warrants escalation.</p>
              <p>My work spans SIEM engineering, incident response, and authorized web application testing. I build intelligence workflows with OpenCTI and MISP and automate repeatable tasks so analysts can spend more time weighing evidence.</p>
              <div className="cv-panel" id="cv" tabIndex={-1}>
                <a className="button button-secondary" href={cvUrl} download>Download CV</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <div className="shell split-layout">
            <h2 id="contact-title">Open a <em>channel.</em></h2>
            <div className="body-copy">
              <p>Available for cybersecurity roles, research collaborations, and freelance work worldwide. For OSINT projects, I can investigate suspected brand impersonation and verify suspicious public content.</p>
              <div className="actions">
                <a className="button button-primary" href={`mailto:${email}?subject=Cybersecurity%20role%20or%20collaboration`}>Get in touch</a>
              </div>
              <ul className="profile-links">
                {profiles.map(({ label, href }) => (
                  <li key={href}><a className="text-link" href={href}>{label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-layout">
          <strong>Smruti Ranjan Pradhan</strong>
          <a href="/.well-known/security.txt">Report a site vulnerability</a>
        </div>
      </footer>
    </>
  );
}
