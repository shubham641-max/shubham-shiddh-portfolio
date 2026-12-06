import { m, useReducedMotion } from "framer-motion";

export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 34,
  className = "",
  once = true,
}) {
  const reduce = useReducedMotion();
  const Component = m[as] || m.div;

  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
