import { useState } from "react";
import { config } from "../config";
import "./styles/ProfileDetails.css";

const categories = ["All", "QA & Testing", "AI & Automation", "Data & Analytics", "Cloud & Architecture"];

export default function ProfileDetails() {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState<string[]>([]);
  const certificates = config.certifications.filter(c => category === "All" || c.category === category);
  const toggle = (title: string) => setExpanded(prev => prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]);
  return (
    <section className="profile-details section-container" id="education">
      <h2>My <span>Education</span></h2>
      <div className="profile-grid">{config.education.map(e => <article key={e.title}><small>{e.period}</small><h3>{e.title}</h3><p>{e.school}</p><strong>{e.score}</strong></article>)}</div>
      <h2>Technical <span>Skillset</span></h2>
      <div className="profile-grid">{Object.entries(config.skillGroups).map(([name,tools]) => <article key={name}><h3>{name}</h3><div className="profile-tags">{tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>)}</div>
      <h2 id="certifications">Training &amp; <span>Certifications</span></h2>
      <p className="certification-intro">Explore my ten original course completion certificates, training credentials and virtual job simulations. Filter by skill area, read what each course involved, or open the original certificate.</p>
      <div className="certificate-filters" role="group" aria-label="Filter certificates by skill area">
        {categories.map(item => <button type="button" key={item} className={category === item ? "certificate-filter active" : "certificate-filter"} aria-pressed={category === item} onClick={() => setCategory(item)} data-cursor="disable">{item}</button>)}
      </div>
      <p className="certificate-count" aria-live="polite">Showing {certificates.length} of {config.certifications.length} credentials</p>
      <div className="certificate-grid">
        {certificates.map(c => {
          const isExpanded = expanded.includes(c.title);
          return <article className="certificate-card" key={c.title}>
            <a className="certificate-preview" href={c.document} target="_blank" rel="noopener noreferrer" data-cursor="disable" aria-label={`View original certificate: ${c.title}`}><img src={c.image} alt={`${c.title} certificate issued by ${c.issuer}`} loading="lazy" decoding="async" /><span className="certificate-preview-overlay" aria-hidden="true">View certificate ↗</span></a>
            <div className="certificate-body">
              <div className="certificate-meta"><span>{c.issuer}</span><time>{c.date}</time></div>
              <h3>{c.title}</h3>
              <p className="certificate-detail">{c.detail}</p>
              <p>{c.description}</p>
              <button className="certificate-details-toggle" type="button" onClick={() => toggle(c.title)} aria-expanded={isExpanded} data-cursor="disable">{isExpanded ? "Hide skill highlights −" : "Explore skill highlights +"}</button>
              {isExpanded && <div className="profile-tags certificate-tags">{c.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
              <a href={c.document} target="_blank" rel="noopener noreferrer" data-cursor="disable" className="certificate-open">View original certificate <span aria-hidden="true">↗</span></a>
            </div>
          </article>;
        })}
      </div>
      <h2 className="experience-record-heading">Professional <span>Experience</span></h2>
      <article className="experience-record" aria-label="Personal portfolio summary of Cognizant experience, not an official certificate">
        <div className="experience-record-label">PERSONAL PORTFOLIO RECORD · NOT AN OFFICIAL CERTIFICATE</div>
        <div className="experience-record-company">Cognizant Technology Solutions</div>
        <h3>Prajwal Subhash Gunjal</h3>
        <p className="experience-record-role">Analyst Trainee · Quality Engineering</p>
        <p className="experience-record-dates">14 February 2026 – 19 October 2026 · Full-time</p>
        <div className="experience-record-skills">
          <span>Manual &amp; functional testing</span><span>Java &amp; Selenium WebDriver</span><span>IDH test automation</span><span>SQL data validation</span>
        </div>
        <p className="experience-record-description">Performed manual and functional testing of enterprise applications, designed and executed test cases, automated IDH workflows including pagination and data validation, and supported defect management. Used XPath, explicit waits and SQL to validate application behavior and backend data.</p>
        <p className="experience-record-note">Self-authored summary of employment and testing responsibilities. This card is not issued or endorsed by Cognizant. The employment letter is not published.</p>
      </article>
    </section>
  );
}
