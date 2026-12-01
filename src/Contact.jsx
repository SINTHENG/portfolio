import { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { contact } from "./data.js";
import { Reveal } from "./ui.jsx";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.email.trim()) e.email = "Enter your email address.";
  else if (!emailOk(f.email)) e.email = "That email address looks incomplete. Check for an @ and a domain.";
  if (f.message.trim().length < 10) e.message = "Write at least 10 characters so I know how to help.";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const errors = validate(form);
  const show = (k) => touched[k] && errors[k];

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const blur = (k) => () => setTouched({ ...touched, [k]: true });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard errors */
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) return;

    if (!contact.formEndpoint) {
      const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        "Portfolio message from " + form.name
      )}&body=${body}`;
      return;
    }

    setState("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("bad status");
      setState("sent");
      setForm({ name: "", email: "", message: "" });
      setTouched({});
    } catch {
      setState("error");
    }
  };

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {k === "message" ? (
        <textarea
          id="f-message"
          rows={5}
          value={form.message}
          onChange={set("message")}
          onBlur={blur("message")}
          aria-invalid={!!show("message")}
          aria-describedby={show("message") ? "e-message" : undefined}
          required
        />
      ) : (
        <input
          id={`f-${k}`}
          value={form[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          aria-invalid={!!show(k)}
          aria-describedby={show(k) ? `e-${k}` : undefined}
          required
          {...props}
        />
      )}
      {show(k) && (
        <p className="error" id={`e-${k}`}>
          <AlertCircle size={14} aria-hidden="true" /> {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <Reveal>
        <h2 id="contact-title">Contact</h2>
        <p className="section-lead">
          Looking for a Full-Stack Developer? Feel free to reach out directly or send a message below.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="contact-grid">
          <form className="form glass" onSubmit={submit} noValidate>
            {field("name", "Name", { autoComplete: "name" })}
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("message", "Message")}
            <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
              <Send size={16} aria-hidden="true" /> {state === "sending" ? "Sending..." : "Send message"}
            </button>
            <div role="status" aria-live="polite">
              {state === "sent" && (
                <p className="ok">
                  <CheckCircle2 size={16} aria-hidden="true" /> Message sent. I'll reply by email.
                </p>
              )}
              {state === "error" && (
                <p className="error">
                  <AlertCircle size={16} aria-hidden="true" /> The message didn't send. Try again, or email me directly.
                </p>
              )}
            </div>
          </form>

          <ul className="links glass">
            <li className="link-row">
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
                <Phone size={18} aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer">
                <Github size={18} aria-hidden="true" />
                <span>{contact.githubHandle}</span>
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} aria-hidden="true" />
                <span>{contact.linkedinHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
