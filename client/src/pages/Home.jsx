import "./Home.css";
import profileImg from "../assets/profile.jpg"; // <-- Place your image in src/assets

export default function Home() {
  return (
    <div className="hero-container">
      
      {/* Left - Profile Image */}
      <div className="hero-image">
        <img src={profileImg} alt="Profile" />
      </div>

      {/* Right - Text Content */}
      <div className="hero-text">
        <h1>
          Hi, I'm <span className="highlight">Prins Paghadar </span>
        </h1>
        <h3>DevOps Engineer | Mern Stack Developer </h3>

        {/* Tags */}
        <div className="tags">
          <span>React</span>
          <span>Node.js</span>
          <span>Express</span>
          <span>Developer</span>
        </div>

        {/* Info Boxes */}
        <div className="info-cards">
          <div className="info-card">
            📍 Junagadh, Gujarat, India
          </div>
          <div className="info-card">
            💼 DevOps, Mern Stack
          </div>
         <a href="mailto:prinspaghadar20@gmail.com" className="info-card">📧 prinspaghadar20@gmail.com</a>

        </div>

        {/* Social Icons */}
        <div className="social-icons">
          <a href="https://github.com/" target="_blank">🌐</a>
          <a href="https://linkedin.com" target="_blank">🔗</a>
          <a href="mailto:prinspaghadar20@gmail.com" target="prinspaghadar20@gmail.com">✉️</a>
          <a href="https://wa.me/919999999999" target="7863082805">💬</a>
          <a href="#" target="_blank">📘</a>
        </div>
      </div>
    </div>
  );
}
