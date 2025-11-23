import { useState } from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        alert("Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Server error");
      console.error(err);
    }
  };

  return (
     <section id="contact" className="contact">
     <section className="contact-container">
      <h1 className="contact-title">Let's Connect & Collaborate 🤝</h1>
      <p className="contact-subtitle">
        Whether it's a new project, a collaboration, or just to say hi — I’d love to hear from you!
      </p>

      {/* Social Icons */}
      <div className="contact-icons">
        <a href="https://github.com/" target="_blank"><FaGithub /></a>
        <a href="https://linkedin.com/" target="_blank"><FaLinkedin /></a>
        <a href="mailto:prinspaghadar20@gmail.com"><FaEnvelope /></a>
        <a href="https://wa.me/917863082805" target="7863082805"><FaWhatsapp /></a>
        <a href="https://instagram.com/" target="_blank"><FaInstagram /></a>
        <a href="https://facebook.com/" target="_blank"><FaFacebook /></a>
      </div>
       <h2>Contact Me</h2>
  </section>
     
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          onChange={handleChange}
          required
        />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;
