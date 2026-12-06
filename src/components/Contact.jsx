import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, site } from "../data/portfolio";
import LocalTime from "./ui/LocalTime";
import Reveal from "./ui/Reveal";
import RotatingBadge from "./ui/RotatingBadge";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />

      <div className="shell contact__container">
        <div className="contact__head">
          <p className="section-label">{contact.label}</p>
          <RotatingBadge
            className="contact__badge"
            text="SAY HELLO · SAY HELLO · SAY HELLO · "
            duration={18}
          />
        </div>

        <Reveal>
          <h2 className="contact__title">
            <span>{contact.title[0]}</span>
            <span className="contact__title-stroke">{contact.title[1]}</span>
          </h2>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__copy-wrap">
            <p className="contact__copy">{contact.copy}</p>

            <div className="contact__email-row">
              <a
                className="contact__email"
                href={`mailto:${site.email}`}
                data-cursor
                data-cursor-label="EMAIL"
              >
                {site.email}
              </a>

              <button
                type="button"
                className="contact__copy-btn"
                onClick={copyEmail}
                aria-label={copied ? "Email address copied" : "Copy email address"}
              >
                {copied ? (
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={16} strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>{copied ? "COPIED" : "COPY"}</span>
              </button>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard." : ""}
            </span>
          </Reveal>

          <Reveal className="contact__links" delay={0.1}>
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="contact__social"
                data-cursor
                data-cursor-label="OPEN"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={26} strokeWidth={1.4} aria-hidden="true" />
              </a>
            ))}
          </Reveal>
        </div>

        <div className="contact__foot">
          <span>{contact.closing}</span>
          <div className="contact__foot-meta">
            <span>JAIPUR, IN</span>
            <LocalTime />
            <span>© 2026</span>
          </div>
        </div>
      </div>

      <div className="contact__giant" aria-hidden="true">
        SS
      </div>
    </section>
  );
}
