import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";

export default function RotatingBadge({ text, className = "", duration = 22 }) {
  const reduce = useReducedMotion();
  const pathId = `badge-${useId().replace(/:/g, "")}`;

  return (
    <m.div
      className={`rotating-badge ${className}`}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full" aria-hidden="true">
        <defs>
          <path
            id={pathId}
            d="M70,70 m-51,0 a51,51 0 1,1 102,0 a51,51 0 1,1 -102,0"
          />
        </defs>
        <text
          fill="currentColor"
          style={{
            fontFamily: '"Space Grotesk", sans-serif',
            fontSize: "8.5px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
        <path
          d="M70 54 L74.2 65.8 L86 70 L74.2 74.2 L70 86 L65.8 74.2 L54 70 L65.8 65.8 Z"
          fill="currentColor"
        />
      </svg>
    </m.div>
  );
}
