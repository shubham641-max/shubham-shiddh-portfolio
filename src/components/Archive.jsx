import { archive } from "../data/portfolio";
import Reveal from "./ui/Reveal";

export default function Archive() {
  return (
    <section id="archive" className="archive">
      <div className="archive__film" aria-hidden="true" />

      <div className="shell">
        <header className="archive__head">
          <div>
            <p className="section-label">{archive.label}</p>
            <Reveal>
              <h2 className="archive__title">
                <span>{archive.title[0]}</span>
                <span className="archive__title-stroke">{archive.title[1]}</span>
              </h2>
            </Reveal>
          </div>

          <Reveal className="archive__aside" delay={0.1}>
            <p className="archive__note">{archive.note}</p>
            <div className="archive__meta">
              <span>{String(archive.images.length).padStart(2, "0")} FRAMES</span>
              <span>JAIPUR / 2026</span>
            </div>
          </Reveal>
        </header>
      </div>

      <div className="archive__rail-wrap">
        <div
          className="archive__rail"
          tabIndex={0}
          role="region"
          aria-label="Visual archive. Scroll horizontally to view the frames."
        >
          {archive.images.map((image, index) => (
            <figure className="archive__card" key={image.src}>
              <div className="archive__media">
                <picture>
                  <source srcSet={image.webp} type="image/webp" />
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </picture>
                <span className="archive__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <figcaption>
                <span>{image.caption}</span>
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(archive.images.length).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="shell archive__foot">
        <span>DRAG / SCROLL →</span>
        <span>SELF + STOCK</span>
      </div>

      <div className="archive__film archive__film--bottom" aria-hidden="true" />
    </section>
  );
}
