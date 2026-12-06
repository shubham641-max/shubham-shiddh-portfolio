import { m, useReducedMotion } from "framer-motion";

export default function SplitText({ text, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  const characters = Array.from(text);

  return (
    <span className={className} aria-hidden="true">
      {characters.map((character, index) => (
        <span key={`${character}-${index}`} className="split-char">
          <m.span
            className="split-char__inner"
            initial={reduce ? false : { y: "115%", rotate: 5 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{
              duration: 0.85,
              delay: delay + index * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {character === " " ? "\u00A0" : character}
          </m.span>
        </span>
      ))}
    </span>
  );
}
