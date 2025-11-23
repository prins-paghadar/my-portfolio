import "./About.css";
import profileImg from "../assets/profile.jpg"; // Replace with your image path

export default function About() {
  return (
    <section className="about-container">
      {/* Profile Section */}
      <div className="about-header">
        <img src={profileImg} alt="Profile" className="about-image" />
        <div>
          <h1>About Me</h1>
          <p className="intro-text">
            Hi, I'm <span className="highlight">Prins Paghadar Girishbhai</span> <br />
            DevOps Engineer & MERN Stack Developer
          </p>
        </div>
      </div>

      {/* Education Section */}
      <div className="about-section">
        <h2>Education</h2><br/>
        <div className="edu-cards">

          <div className="edu-card">
            <h3>10th Grade</h3>
            <p>Saraswati Vidhya Mandir,Mendarda<br />(2020)</p>
          </div>

          <div className="edu-card">
            <h3>12th Grade</h3>
            <p>Orbit Career Institute,Junagadh <br />(2023)</p>
          </div>

          <div className="edu-card">
            <h3>B.Tech CSE</h3>
            <p>Charusat University, Changa<br />(2023 - 2027)</p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="about-section">
        
        
      </div>

      {/* Goals Section */}
      <div className="about-section">
        <h2>Goals</h2><br/>
        <p>
          My goal is to become a skilled DevOps Cloud Engineer
          and build scalable full-stack applications. I am passionate about 
          automation, cloud deployment, and solving real-world problems with technology.
        </p>
      </div>
    </section>
  );
}
