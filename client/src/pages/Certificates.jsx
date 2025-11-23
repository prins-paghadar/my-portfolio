import { useState } from "react";
import "./Certificates.css";

// Import your certificate images
import certTech1 from "../assets/cert-tech-1.png";
import certTech2 from "../assets/cert-tech-2.jpg";
import certOther1 from "../assets/cert-other-1.png";

const certificates = [
  {
    id: 1,
    title: "Meta",
    org: "Meta Front-End Developer",
    year: "2025",
    type: "tech",
    image: certTech1,
    link: certTech1, // or a drive / external link
  },
  {
    id: 2,
    title: "Web Wizard Hackathon",
    org: "Hackathon certificate",
    year: "2025",
    type: "tech",
    image: certTech2,
    link: certTech2,
  },
  {
    id: 3,
    title: "IBM",
    org: "IBM Cloud Entroducation",
    year: "2025",
    type: "other",
    image: certOther1,
    link: certOther1,
  },
];

export default function Certificates() {
  const [filter, setFilter] = useState("tech");

  const filteredCerts =
    filter === "all"
      ? certificates
      : certificates.filter((c) => c.type === filter);

  return (
    <section className="cert-page">
      <div className="cert-wrapper">
        <header className="cert-header">
          <h1>
            Certificates <span className="cert-emoji">🏅</span>
          </h1>
          <p className="cert-subtitle">
            Explore my certifications — technical & others.
          </p>

          <div className="cert-filters">
            <button
              className={filter === "tech" ? "active" : ""}
              onClick={() => setFilter("tech")}
            >
              Tech
            </button>
            <button
              className={filter === "other" ? "active" : ""}
              onClick={() => setFilter("other")}
            >
              Others
            </button>
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>
          </div>
        </header>

        <div className="cert-grid">
          {filteredCerts.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-image-wrapper">
                <img src={cert.image} alt={cert.title} />
              </div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <p className="cert-meta">
                  {cert.org} • {cert.year}
                </p>
                <button
                  className="cert-view-btn"
                  onClick={() => window.open(cert.link, "_blank")}
                >
                  View
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
