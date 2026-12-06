import { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduce) return;

    setEnabled(true);
    document.body.classList.add("has-cursor");

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target.closest?.("[data-cursor]");
      setActive(Boolean(target));
      setLabel(target?.getAttribute("data-cursor-label") || "");
    };

    const handleLeave = () => {
      setActive(false);
      setLabel("");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      document.body.classList.remove("has-cursor");
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <m.div className="cursor" style={{ x: smoothX, y: smoothY }} aria-hidden="true">
      <div className={`cursor__ring${active ? " is-active" : ""}`} />
      <m.span
        className="cursor__label"
        animate={{ opacity: active && label ? 1 : 0, scale: active ? 1 : 0.8 }}
        transition={{ duration: 0.2 }}
      >
        {label}
      </m.span>
    </m.div>
  );
}
