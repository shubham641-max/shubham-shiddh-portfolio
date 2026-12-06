import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "../data/portfolio";
import LocalTime from "./ui/LocalTime";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const burgerRef = useRef(null);
  const menuRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll("a[href], button:not([disabled])") || []);

    const timer = window.setTimeout(() => focusables()[0]?.focus(), 90);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const items = focusables();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (wasOpen.current && !open) burgerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#home">
          <span className="nav__mark" aria-hidden="true">
            {site.mark}
          </span>
          <span className="nav__name">
            SHUBHAM
            <br />
            SHIDDH
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                className={`nav__link${isActive ? " is-active" : ""}`}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="nav__link-num">{link.number}</span>
                {link.label}
              </a>
            );
          })}
        </nav>

        <a className="nav__cta" href="#contact" data-cursor data-cursor-label="HELLO">
          Let&apos;s talk
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          ref={burgerRef}
          type="button"
          className={`nav__burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__inner">
              <p className="section-label">MENU / 04 SECTIONS</p>

              <nav className="mobile-menu__nav" aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <m.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + index * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="mobile-menu__num">{link.number}</span>
                    {link.label}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </m.a>
                ))}
              </nav>

              <div className="mobile-menu__foot">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <div className="mobile-menu__meta">
                  <span>{site.city}, IN</span>
                  <LocalTime />
                </div>
                <div className="mobile-menu__socials">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
