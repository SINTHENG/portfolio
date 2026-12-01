import { GraduationCap, Languages, MapPin } from "lucide-react";
import { profile } from "./data.js";
import { Reveal } from "./ui.jsx";

function FlagIcon({ code }) {
  if (code === "kh") {
    return (
      <svg className="lang-flag" viewBox="0 0 24 18" aria-hidden="true">
        <rect width="24" height="18" rx="3" fill="#032EA1" />
        <rect y="4.5" width="24" height="9" fill="#E00025" />
        <path
          d="M7.5 11.5h9v-1.2h-1.2V8.2l-1-.9-.9.9V7.1L12 5.8l-1.4 1.3v1.1l-.9-.9-1 .9v2.1H7.5v1.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  return (
    <svg className="lang-flag" viewBox="0 0 24 18" aria-hidden="true">
      <rect width="24" height="18" rx="3" fill="#012169" />
      <path d="M0 0l24 18M24 0L0 18" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0l24 18M24 0L0 18" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0v18M0 9h24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0v18M0 9h24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <Reveal>
        <h2 id="about-title">About &amp; Education</h2>
        <p className="section-lead">{profile.about}</p>
      </Reveal>

      <div className="about-grid">
        <Reveal delay={0.08}>
          <div className="about-card glass">
            <div className="about-card-head">
              <GraduationCap size={20} aria-hidden="true" />
              <h3>Education</h3>
            </div>
            <ul className="edu-list">
              {profile.education.map((edu) => (
                <li key={edu.institution} className="edu-item">
                  <div className="edu-top">
                    <strong>{edu.institution}</strong>
                    <span className="edu-period">{edu.period}</span>
                  </div>
                  <p className="edu-degree">{edu.degree}</p>
                  <p className="edu-detail">{edu.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="about-card glass">
            <div className="about-card-head">
              <Languages size={20} aria-hidden="true" />
              <h3>Languages &amp; Location</h3>
            </div>
            <ul className="lang-list">
              {profile.languages.map((lang) => (
                <li key={lang.name} className="lang-item">
                  <span className="lang-name">
                    <FlagIcon code={lang.flag} />
                    <span>{lang.name}</span>
                  </span>
                  <span className="lang-level">{lang.level}</span>
                </li>
              ))}
            </ul>
            <div className="location-note">
              <MapPin size={16} aria-hidden="true" />
              <span>{profile.address}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
