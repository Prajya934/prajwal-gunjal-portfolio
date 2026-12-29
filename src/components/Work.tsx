import "./styles/Work.css";
import { useEffect, useRef } from "react";
import WorkImage from "./WorkImage";
import { config } from "../config";
import { Link } from "react-router-dom";

const Work = () => {
  const actions = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!actions.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("project-actions-visible", entry.isIntersecting);
    });
    observer.observe(actions.current);
    return () => {
      observer.disconnect();
      document.body.classList.remove("project-actions-visible");
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-heading">
          <h2>
            My <span>Work</span>
          </h2>
          <p>Browser automation, Playwright CI, regression testing, e-commerce QA and AI-assisted test design.</p>
        </div>

        <div className="work-flex">
          {config.projects.map((project, index) => (
            <div className={index === 0 ? "work-box featured-project" : "work-box"} key={project.id}>
              <div className="work-card-top">
                <div className="work-card-number">0{index + 1}</div>
                <div className="work-card-category">{project.category}</div>
              </div>

              <WorkImage
                image={project.image}
                alt={`${project.imageLabel || "Illustration"} — ${project.title}`}
                link={project.link}
              />
              <span className="project-image-label">{project.imageLabel || "Project illustration"}</span>

              <div className="work-info">
                <div className="work-title">
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>
                </div>
                {index === 0 && (
                  <div className="runs">
                    <span>Jenkins smoke · 7/7</span>
                    <span>BDD · 12/12</span>
                  </div>
                )}
                <h5>Tools &amp; features</h5>
                <p className="work-tools">{project.technologies}</p>
                {index === 0 && (
                  <div ref={actions} className="project-actions">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      View on GitHub ↗
                    </a>
                    <button type="button" onClick={() => window.dispatchEvent(new Event("zoro:snapdeal"))}>
                      Ask ZORO about Snapdeal
                    </button>
                  </div>
                )}
                {index !== 0 && project.link && (
                  <div className="project-actions">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.link.includes("github.io") ? "Open Live Site ↗" : "View on GitHub ↗"}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all of my projects and portfolio work in one place.</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
