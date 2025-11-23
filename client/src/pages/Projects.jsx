import "./Projects.css";
import virtualImage from "../assets/virtual-react.png";
import farmeaseImage from "../assets/farmease.png";
import portfolioImage from "../assets/portfolio.jpg";

const projects = [
  {
    id: 1,
    title: "Virtual-React",
    description:
      "A custom Virtual DOM based React-like UI framework with component rendering, state management, and DOM diffing.",
    tech: ["React", "JavaScript", "Virtual DOM", "Vite"],
    image: virtualImage,
    code: "https://github.com/prins/virtual-react",
    live: "https://virtual-react-demo.vercel.app",
  },
  {
    id: 2,
    title: "FarmEase",
    description:
      "A smart agriculture web platform for farmers providing crop suggestions, weather analysis, and marketplace support.",
    tech: ["MERN Stack", "Node.js", "MongoDB", "Express"],
    image: farmeaseImage,
    code: "https://github.com/prins/farmease",
    live: "https://farmease.vercel.app",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio built using React and styled with Tailwind and CSS, with smooth animations.",
    tech: ["React", "Tailwind", "Vite", "CSS"],
    image: portfolioImage,
    code: "https://github.com/prins/portfolio",
    live: "https://prins-portfolio.vercel.app",
  },
];

export default function Projects() {
  return (
    <section className="projects-container">
      <h1 className="projects-title">🚀 Projects</h1>
      <p className="projects-subtitle">
        My major works — blending development, innovation & creativity.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="tech-tags">
              {project.tech.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>

            <div className="project-buttons">
              <a href={project.code} target="_blank" className="btn code-btn">💻 Code</a>
              <a href={project.live} target="_blank" className="btn live-btn">🌐 Live</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
