import { lazy, Suspense } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Projects from "./Projects.jsx";
import Stack from "./Stack.jsx";
import Contact from "./Contact.jsx";
import { Reveal } from "./ui.jsx";
import { contact, profile } from "./data.js";

// The terminal is below the fold, so it loads separately.
const Terminal = lazy(() => import("./Terminal.jsx"));

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <section className="section" id="terminal" aria-labelledby="terminal-title">
          <Reveal>
            <h2 id="terminal-title">Ask the terminal</h2>
            <p className="section-lead">
              Prefer typing? Try <code>help</code>, <code>education</code>, <code>projects</code>, or <code>contact</code>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Suspense fallback={<div className="terminal glass terminal-loading">Loading terminal...</div>}>
              <Terminal />
            </Suspense>
          </Reveal>
        </section>
        <Contact />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <div className="footer-links">
            <a href={`mailto:${contact.email}`} aria-label="Email">
              <Mail size={16} aria-hidden="true" />
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={16} aria-hidden="true" />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a className="back-top" href="#top" aria-label="Back to top">
              <ArrowUp size={16} aria-hidden="true" /> Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
