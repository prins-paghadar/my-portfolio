import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills-container">
      <h1 className="skills-title">My Skills</h1>
      <p className="skills-subtitle">
        These are the technologies and tools I work with.
      </p>

      {/* Skill Sections */}
      <div className="skills-grid">

        {/* Frontend */}
        <div className="skill-card">
          <h3>Frontend Development</h3>
          <div className="skill-tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Bootstrap</span>
          </div>
        </div>

        {/* Backend */}
        <div className="skill-card">
          <h3>Backend Development</h3>
          <div className="skill-tags">
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>REST API</span>
          </div>
        </div>

        {/* DevOps */}
        <div className="skill-card">
          <h3>DevOps & Cloud</h3>
          <div className="skill-tags">
            <span>Linux</span>
            <span>Docker</span>
            <span>Kubernetes</span>
            <span>Terraform</span>
            <span>CI/CD</span>
            <span>Git & GitHub</span>
            <span>Shell Scripting</span>
          </div>
        </div>

        {/* Tools */}
        <div className="skill-card">
          <h3>Tools & Technologies</h3>
          <div className="skill-tags">
            <span>Postmen</span>
            <span>Ubuntu</span>
            <span>AWS</span>
            <span>MongoDB</span>
            
          </div>
        </div>

        {/* Soft Skills */}
        <div className="skill-card">
          <h3>Soft Skills</h3>
          <div className="skill-tags">
            <span>Problem Solving</span>
            <span>Teamwork</span>
            <span>Time Management</span>
            <span>Communication</span>
          </div>
        </div>

      </div>
    </section>
  );
}
