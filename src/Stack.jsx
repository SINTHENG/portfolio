import {
  ArrowLeftRight,
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Code2,
  Coffee,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Layout,
  Leaf,
  Lock,
  MonitorSmartphone,
  Network,
  Palette,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { stack } from "./data.js";
import { Reveal } from "./ui.jsx";

const icons = {
  ArrowLeftRight,
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Code2,
  Coffee,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Layout,
  Leaf,
  Lock,
  MonitorSmartphone,
  Network,
  Palette,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
  Zap,
};

export default function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <Reveal>
        <h2 id="stack-title">Tech stack</h2>
        <p className="section-lead">
          Programming languages, frameworks, databases, and tools I use to build full-stack web applications and RESTful APIs.
        </p>
      </Reveal>

      <div className="stack-groups">
        {stack.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.08}>
            <div className="stack-group glass">
              <h3>{g.group}</h3>
              <ul className="tiles">
                {g.items.map((it) => {
                  const Icon = icons[it.icon] || Code2;
                  const tipId = `tip-${it.name.replace(/\W+/g, "-")}`;
                  return (
                    <li key={it.name} className="tile-wrap">
                      <button className="skill" type="button" aria-describedby={tipId}>
                        <Icon size={20} aria-hidden="true" />
                        <span>{it.name}</span>
                      </button>
                      <span role="tooltip" id={tipId} className="tooltip">
                        {it.tip}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
