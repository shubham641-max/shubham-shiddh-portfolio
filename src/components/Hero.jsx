import { useEffect, useRef, useState } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { hero, site } from "../data/portfolio";
import LocalTime from "./ui/LocalTime";
import RotatingBadge from "./ui/RotatingBadge";
import SplitText from "./ui/SplitText";

const CYCLE_MS = 4300;

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [hovered, setHovered] = useState(false);

  const frames = hero.frames;
  const total = frames.length;
  const activeFrame = frames[index];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 76]);
  const titleX1 = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const titleX2 = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20, mass: 0.4 });

  const collageRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const collageRotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const miniOneX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const miniOneY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const miniTwoX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const miniTwoY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const titleDriftX = useTransform(smoothX, [-0.5, 0.5], [6, -6]);
  const shapeX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const shapeY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !playing || hovered) return undefined;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [reduce, playing, hovered, total]);

  const handlePointerMove = (event) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const chooseFrame = (next) => {
    setIndex(next);
    setPlaying(false);
  };

  const pad = (value) => String(value).padStart(2, "0");
  const progressState = playing && !hovered && !reduce ? "running" : "paused";

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero__aura" aria-hidden="true" />
      <div className="hero__gridlines" aria-hidden="true" />

      <div className="shell hero__container">
        <div className="hero__meta">
          <span>{hero.eyebrow}</span>
          <span className="hero__coords">26.9124° N / 75.7873° E</span>
          <span className="hero__time">
            <LocalTime />
          </span>
        </div>

        <div className="hero__stage">
          <m.div
            className="hero__watermark"
            aria-hidden="true"
            style={{ x: reduce ? 0 : shapeX, y: reduce ? 0 : shapeY }}
          >
            DATA
          </m.div>

          <m.div
            className="hero__title-wrap"
            style={{
              y: reduce ? 0 : titleY,
              x: reduce ? 0 : titleDriftX,
              opacity: reduce ? 1 : titleOpacity,
            }}
          >
            <h1 className="hero__title" aria-label={`${site.firstName} ${site.lastName}`}>
              <m.span
                className="hero__line"
                style={{ x: reduce ? 0 : titleX1 }}
              >
                <SplitText text={hero.lines[0]} />
              </m.span>
              <m.span
                className="hero__line hero__line--stroke"
                style={{ x: reduce ? 0 : titleX2 }}
              >
                <SplitText text={hero.lines[1]} delay={0.12} />
              </m.span>
            </h1>
          </m.div>

          <m.div
            className="hero__portrait"
            style={{
              y: reduce ? 0 : portraitY,
              rotate: reduce ? 0 : portraitRotate,
            }}
          >
            <div
              className="hero__collage"
              onPointerEnter={() => setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              onFocusCapture={() => setHovered(true)}
              onBlurCapture={() => setHovered(false)}
            >
              <span className="hero__collage-orbit" aria-hidden="true" />
              <span className="hero__collage-word" aria-hidden="true">
                SELF / PORTRAIT / 2026
              </span>

              <m.div
                className="hero__collage-tilt"
                style={{
                  rotateX: reduce ? 0 : collageRotateX,
                  rotateY: reduce ? 0 : collageRotateY,
                }}
              >
                <m.div
                  className="hero__main"
                  initial={
                    reduce
                      ? false
                      : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0, scale: 1.05 }
                  }
                  animate={{
                    clipPath: "inset(0% 0% 0% 0%)",
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 1.1,
                    delay: 0.28,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  <div className="hero__portrait-media">
                    {frames.map((frame, frameIndex) => {
                      const active = frameIndex === index;
                      return (
                        <m.div
                          key={frame.src}
                          className={`hero__slide${active ? " is-active" : ""}`}
                          aria-hidden={!active}
                          animate={{
                            clipPath: active
                              ? "inset(0% 0% 0% 0%)"
                              : "inset(0% 0% 100% 0%)",
                            opacity: active ? 1 : 0,
                          }}
                          transition={{
                            duration: 0.9,
                            ease: [0.76, 0, 0.24, 1],
                          }}
                        >
                          <picture>
                            <source srcSet={frame.webp} type="image/webp" />
                            <img
                              src={frame.src}
                              alt={active ? frame.alt : ""}
                              width={frame.width}
                              height={frame.height}
                              style={{ objectPosition: frame.position }}
                              fetchpriority={frameIndex === 0 ? "high" : "auto"}
                              loading={frameIndex === 0 ? "eager" : "lazy"}
                              decoding="async"
                              draggable="false"
                            />
                          </picture>
                          <span className="hero__slide-glitch" aria-hidden="true">
                            <img
                              src={frame.webp}
                              alt=""
                              style={{ objectPosition: frame.position }}
                              loading="lazy"
                              decoding="async"
                              draggable="false"
                            />
                          </span>
                        </m.div>
                      );
                    })}

                    <span className="hero__portrait-glow" aria-hidden="true" />
                    <span className="hero__scanlines" aria-hidden="true" />
                    <span className="hero__corner hero__corner--tl" aria-hidden="true" />
                    <span className="hero__corner hero__corner--br" aria-hidden="true" />
                  </div>
                </m.div>

                <m.div
                  className="hero__mini hero__mini--top"
                  style={{
                    x: reduce ? 0 : miniOneX,
                    y: reduce ? 0 : miniOneY,
                    rotate: -7,
                  }}
                  initial={reduce ? false : { opacity: 0, scale: 0.64 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                >
                  <picture>
                    <source srcSet={frames[1].webp} type="image/webp" />
                    <img
                      src={frames[1].src}
                      alt=""
                      width={frames[1].width}
                      height={frames[1].height}
                      decoding="async"
                      draggable="false"
                    />
                  </picture>
                  <span aria-hidden="true">02</span>
                </m.div>

                <m.div
                  className="hero__mini hero__mini--bottom"
                  style={{
                    x: reduce ? 0 : miniTwoX,
                    y: reduce ? 0 : miniTwoY,
                    rotate: 5,
                  }}
                  initial={reduce ? false : { opacity: 0, scale: 0.64 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
                >
                  <picture>
                    <source srcSet={frames[2].webp} type="image/webp" />
                    <img
                      src={frames[2].src}
                      alt=""
                      width={frames[2].width}
                      height={frames[2].height}
                      decoding="async"
                      draggable="false"
                    />
                  </picture>
                  <span aria-hidden="true">03</span>
                </m.div>

                <RotatingBadge
                  className="hero__badge"
                  text="SELF · DATA · JAIPUR · SELF · DATA · JAIPUR · "
                  duration={20}
                />
              </m.div>

              <div className="hero__collage-meta">
                <span className="hero__frame-label">
                  {activeFrame.caption}
                  <em>{hero.portraitNote}</em>
                </span>
                <span className="hero__frame-count">
                  {pad(index + 1)} / {pad(total)}
                </span>
              </div>

              <div className="hero__slide-progress" aria-hidden="true">
                <span
                  key={`${index}-${progressState}`}
                  style={{ animationPlayState: progressState }}
                />
              </div>

              <div className="hero__frame-controls">
                <div className="hero__thumbs" role="group" aria-label="Portrait frames">
                  {frames.map((frame, frameIndex) => (
                    <button
                      key={frame.src}
                      type="button"
                      className={`hero__thumb${frameIndex === index ? " is-active" : ""}`}
                      onClick={() => chooseFrame(frameIndex)}
                      aria-label={`Show portrait frame ${frameIndex + 1}`}
                      aria-pressed={frameIndex === index}
                    >
                      <img src={frame.webp} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>

                {!reduce && (
                  <button
                    type="button"
                    className="hero__play"
                    onClick={() => setPlaying((value) => !value)}
                    aria-label={playing ? "Pause portrait slideshow" : "Play portrait slideshow"}
                  >
                    {playing ? (
                      <Pause size={12} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Play size={12} strokeWidth={2} aria-hidden="true" />
                    )}
                    <span>{playing ? "PAUSE" : "PLAY"}</span>
                  </button>
                )}
              </div>
            </div>
          </m.div>

          <div className="hero__shapes" aria-hidden="true">
            <m.div
              className="hero__shape hero__shape--ring"
              style={{ x: reduce ? 0 : shapeX, y: reduce ? 0 : shapeY }}
            />
            <m.div
              className="hero__shape hero__shape--cross"
              style={{ x: reduce ? 0 : shapeY, y: reduce ? 0 : shapeX }}
            >
              ✦
            </m.div>
          </div>
        </div>

        <div className="hero__bottom">
          <div className="hero__intro">
            <p className="hero__serif">{hero.serif}</p>
            <p className="hero__lede">{hero.lede}</p>
          </div>

          <div className="hero__actions">
            <a
              className="hero__cta"
              href="#work"
              data-cursor
              data-cursor-label="VIEW"
            >
              <span>{hero.primaryCta}</span>
              <span className="hero__cta-icon" aria-hidden="true">
                <ArrowDown size={22} strokeWidth={1.6} />
              </span>
            </a>

            <a
              className="hero__secondary"
              href="#contact"
              data-cursor
              data-cursor-label="HELLO"
            >
              {hero.secondaryCta}
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
