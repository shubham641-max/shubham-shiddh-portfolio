import { ArrowUp } from "lucide-react";
import { footer, site } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p>
          © 2026 <span>{site.name}</span>
        </p>
        <p>{footer.note}</p>
        <a href="#home" data-cursor data-cursor-label="TOP">
          Back to top
          <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
