import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { contact, profile } from "./data.js";
import { Magnetic, Typing } from "./ui.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-main">
          <p className="status-badge">
            <span className="pulse" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title">
            Hi, I'm <span className="accent">{profile.name}</span>
          </h1>
          <p className="hero-typed">
            <Typing phrases={profile.typed} />
          </p>
          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-actions">
            <Magnetic>
              <a className="btn btn-primary" href="#projects">
                View projects <ArrowDown size={18} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#contact">
                <Mail size={18} aria-hidden="true" /> Contact me
              </a>
            </Magnetic>
            <div className="hero-socials" aria-label="Social links">
              <a
                className="icon-btn"
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                className="icon-btn"
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo glass">
            <img src={profile.avatar} alt={profile.name} />
          </div>
        </div>
      </div>

      <dl className="hero-stats" aria-label="Quick summary">
        {profile.highlights.map((item) => (
          <div key={item.label} className="stat-item glass">
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
