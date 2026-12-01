import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { contact, projects } from "./data.js";
import { Reveal } from "./ui.jsx";

function BrowserPreview({ image, url, name }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url">{url}</span>
      </div>
      <div className="screen-img-wrap">
        <img className="screen-img" src={image} alt={`${name} interface preview`} loading="lazy" />
      </div>
    </div>
  );
}

function ProjectCard({ p }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 18 });

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };

  const motionProps = reduce
    ? {}
    : {
        style: { rotateX: rx, rotateY: ry, transformPerspective: 900 },
        whileHover: { y: -5 },
        onMouseMove: move,
        onMouseLeave: leave,
      };

  return (
    <motion.article className="card glass" {...motionProps}>
      <BrowserPreview image={p.image} url={p.url} name={p.name} />
      <div className="card-head">
        <span className="card-category">{p.category}</span>
        <h3>{p.name}</h3>
      </div>
      <p>{p.summary}</p>
      {p.highlights?.length > 0 && (
        <ul className="card-highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="badges" aria-label={`${p.name} technologies`}>
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {(p.demo || p.repo) && (
        <div className="card-actions">
          {p.demo && (
            <a className="btn btn-primary btn-sm" href={p.demo} target="_blank" rel="noreferrer">
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </a>
          )}
          {p.repo && (
            <a className="btn btn-ghost btn-sm" href={p.repo} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" /> Source code
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <Reveal>
        <div className="section-header">
          <div>
            <h2 id="projects-title">Featured projects</h2>
            <p className="section-lead">
              Full-stack web applications and backend APIs built with Spring Boot, Laravel, Next.js, and PostgreSQL.
            </p>
          </div>
          <a
            className="btn btn-ghost btn-sm"
            href={contact.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} aria-hidden="true" /> All repositories <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
      <div className="cards">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
