import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => (
  <section className="landing-section" id="landingDiv">
    <div className="landing-container">
      <div className="landing-intro">
        <p className="hero-eyebrow">Hello! I'm</p>
        <h1>{config.developer.name}<br />Gunjal</h1>
        <p className="hero-location">Pune, Maharashtra, India</p>
      </div>
      <div className="hero-art">{children}</div>
      <div className="landing-info">
        <p className="hero-eyebrow">I work as a</p>
        <h2>Quality<br />Engineer</h2>
        <p className="hero-role">QA &amp; Automation</p>
        <div className="hero-actions"><a href="#work">Explore my work</a><a href={import.meta.env.BASE_URL + "resume.pdf?v=dbf77f9"} target="_blank" rel="noreferrer">Resume ↗</a></div>
      </div>
    </div>
  </section>
);
export default Landing;
