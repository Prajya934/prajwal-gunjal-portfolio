import "./styles/WhatIDo.css";
import { config } from "../config";
const WhatIDo = () => <section className="whatIDO section-container">
  <h2>What I <span>Do</span></h2>
  <div className="what-grid">{[config.skills.develop,config.skills.design].map(skill => <article className="what-content" key={skill.title}>
    <h3>{skill.title}</h3><h4>{skill.description}</h4><p>{skill.details}</p><h5>Skillset &amp; tools</h5>
    <div className="what-content-flex">{skill.tools.map(tool => <span className="what-tags" key={tool}>{tool}</span>)}</div>
  </article>)}</div>
</section>;
export default WhatIDo;
