export default function Marquee({ items, className = "", speed = 34, reverse = false }) {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item, index) => (
        <span className="marquee__item" key={`${item}-${index}`}>
          {item}
          <span className="marquee__star">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${className}`} role="presentation">
      <div
        className="marquee__track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {group}
        {group}
      </div>
    </div>
  );
}
