import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { config } from "../config";
import { Link } from "react-router-dom";


const Work = () => {


  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-heading">
          <h2>
            My <span>Work</span>
          </h2>
          <p>Selected QA, automation and testing projects built from my hands-on work and practice.</p>
        </div>

        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-card-top">
                <div className="work-card-number">0{index + 1}</div>
                <div className="work-card-category">{project.category}</div>
              </div>

              <WorkImage image={project.image} alt={`${project.imageLabel || "Illustration"} — ${project.title}`} link={project.link} />
              <span className="project-image-label">{project.imageLabel || "Project illustration"}</span>

              <div className="work-info">
                <div className="work-title">
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>
                </div>
                <h5>Tools & features</h5>
                <p className="work-tools">{project.technologies}</p>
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
