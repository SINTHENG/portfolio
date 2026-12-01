import { useEffect, useRef, useState } from "react";
import { contact, profile, projects, stack } from "./data.js";

const commands = {
  help: () => [
    "Available commands:",
    "  about      who I am",
    "  education  academic background",
    "  skills     my tech stack",
    "  projects   featured work",
    "  contact    how to reach me",
    "  clear      clear the screen",
  ],
  about: () => [profile.bio, `${profile.school} — ${profile.program}.`, `Based in ${profile.location}.`],
  education: () =>
    profile.education.map((e) => `${e.institution} (${e.period})\n  ${e.degree} — ${e.detail}`),
  skills: () => stack.map((g) => `${g.group.padEnd(18)} ${g.items.map((i) => i.name).join(", ")}`),
  projects: () => projects.map((p) => `${p.name} [${p.category}]\n  ${p.stack.join(", ")}`),
  contact: () => [
    `email     ${contact.email}`,
    `phone     ${contact.phone}`,
    `github    ${contact.github}`,
    `linkedin  ${contact.linkedin}`,
  ],
};

const WELCOME = ['Welcome. Type "help" to see available commands.'];

export default function Terminal() {
  const [lines, setLines] = useState(WELCOME.map((t) => ({ kind: "out", t })));
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const box = useRef(null);
  const input = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [lines]);

  const run = (e) => {
    e.preventDefault();
    const cmd = value.trim().toLowerCase();
    setValue("");
    setCursor(-1);
    if (!cmd) return;
    setHistory((h) => [cmd, ...h]);
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const out = commands[cmd]
      ? commands[cmd]()
      : [`command not found: ${cmd}. Type "help" for the list.`];
    setLines((l) => [...l, { kind: "cmd", t: cmd }, ...out.map((t) => ({ kind: "out", t }))]);
  };

  const onKey = (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next >= 0 ? history[next] : "");
    }
  };

  return (
    <div className="terminal glass" onClick={() => input.current?.focus()}>
      <div className="terminal-bar" aria-hidden="true">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url">sintheng@portfolio ~</span>
      </div>
      <div className="terminal-out" ref={box} role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((l, i) => (
          <pre key={i} className={l.kind === "cmd" ? "line-cmd" : "line-out"}>
            {l.kind === "cmd" ? `$ ${l.t}` : l.t}
          </pre>
        ))}
      </div>
      <form className="terminal-form" onSubmit={run}>
        <label htmlFor="term-input" className="prompt">
          $
        </label>
        <input
          id="term-input"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder="type a command, e.g. help"
          aria-label="Terminal command"
        />
      </form>
    </div>
  );
}
