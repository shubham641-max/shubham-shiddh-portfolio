const sentimentBars = [
  74, 118, 92, 156, 128, 196, 164, 226, 148, 258, 204, 292, 236, 178, 272,
  214, 166, 246, 198, 138, 184, 116, 158, 88,
];

const salesBars = [84, 118, 146, 190, 228, 276, 318, 364];

export default function ProjectArt({ kind, accent }) {
  if (kind === "sentiment") {
    return (
      <svg
        viewBox="0 0 640 480"
        className="art-svg art-sentiment"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sentiment-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.32" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="640" height="480" fill="#101013" />
        <g stroke="#f2eee3" strokeOpacity="0.07" strokeWidth="1">
          <path d="M0 120H640M0 240H640M0 360H640" />
          <path d="M160 0V480M320 0V480M480 0V480" />
        </g>

        <text
          x="42"
          y="64"
          fill="#f2eee3"
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "4px" }}
        >
          SENTIMENT / SIGNAL
        </text>
        <text
          x="598"
          y="64"
          textAnchor="end"
          fill={accent}
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "3px" }}
        >
          03 CLASSES
        </text>

        <path
          d="M42 300 C110 290 148 210 206 228 C270 248 296 320 356 292 C420 262 450 172 518 186 C562 196 584 226 598 238"
          fill="none"
          stroke={accent}
          strokeOpacity="0.9"
          strokeWidth="2.5"
          className="sent-wave"
        />
        <path
          d="M42 300 C110 290 148 210 206 228 C270 248 296 320 356 292 C420 262 450 172 518 186 C562 196 584 226 598 238 L598 404 L42 404 Z"
          fill="url(#sentiment-fade)"
        />

        <g>
          {sentimentBars.map((height, index) => (
            <rect
              key={index}
              x={44 + index * 24.4}
              y={404 - height}
              width="9"
              height={height}
              fill={index % 3 === 0 ? accent : index % 3 === 1 ? "#ff5a3c" : "#5b6cff"}
              opacity={0.48 + (index % 4) * 0.12}
              className="sent-bar"
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transitionDelay: `${index * 14}ms`,
              }}
            />
          ))}
        </g>

        <g
          fill="#8f8a81"
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "10px", letterSpacing: "2.5px" }}
        >
          <text x="44" y="436">POSITIVE</text>
          <text x="286" y="436" textAnchor="middle">NEUTRAL</text>
          <text x="596" y="436" textAnchor="end">NEGATIVE</text>
        </g>
      </svg>
    );
  }

  if (kind === "sales") {
    return (
      <svg
        viewBox="0 0 640 480"
        className="art-svg art-sales"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sales-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.28" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="640" height="480" fill="#101013" />
        <g stroke="#f2eee3" strokeOpacity="0.07" strokeWidth="1">
          <path d="M0 120H640M0 240H640M0 360H640" />
          <path d="M120 0V480M280 0V480M440 0V480" />
        </g>

        <text
          x="42"
          y="64"
          fill="#f2eee3"
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "4px" }}
        >
          SALES / FORECAST
        </text>
        <text
          x="598"
          y="64"
          textAnchor="end"
          fill={accent}
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "3px" }}
        >
          REGRESSION
        </text>

        <g>
          {salesBars.map((height, index) => (
            <rect
              key={index}
              x={54 + index * 70}
              y={404 - height}
              width="38"
              height={height}
              fill={index === salesBars.length - 1 ? accent : "#242429"}
              stroke={index === salesBars.length - 1 ? accent : "#3b3b42"}
              strokeWidth="1"
              className="sales-bar"
              style={{
                transformBox: "fill-box",
                transformOrigin: "bottom",
                transitionDelay: `${index * 30}ms`,
              }}
            />
          ))}
        </g>

        <path
          d="M54 330 C130 320 168 286 224 270 C292 250 344 226 404 190 C468 152 520 132 592 92"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray="9 9"
          className="sales-line"
        />
        <circle cx="592" cy="92" r="8" fill={accent} className="sales-dot" />

        <g
          fill="#8f8a81"
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "10px", letterSpacing: "2.5px" }}
        >
          <text x="54" y="440">TRAINING DATA</text>
          <text x="592" y="440" textAnchor="end">NEXT QUARTER</text>
        </g>
      </svg>
    );
  }

  if (kind === "dashboard") {
    return (
      <svg
        viewBox="0 0 640 480"
        className="art-svg art-dashboard"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="640" height="480" fill="#101013" />
        <g stroke="#f2eee3" strokeOpacity="0.07" strokeWidth="1">
          <path d="M0 120H640M0 240H640M0 360H640" />
          <path d="M160 0V480M320 0V480M480 0V480" />
        </g>

        <text
          x="42"
          y="58"
          fill="#f2eee3"
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "4px" }}
        >
          DASHBOARD / VIEW
        </text>
        <text
          x="598"
          y="58"
          textAnchor="end"
          fill={accent}
          style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "3px" }}
        >
          LIVE LAYOUT
        </text>

        <g className="dash-panel dash-panel--1">
          <rect x="42" y="88" width="250" height="156" fill="#17171b" stroke="#303038" />
          <path
            d="M58 208 C86 198 96 170 124 178 C154 186 164 148 192 152 C220 156 236 126 274 116"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
          <circle cx="274" cy="116" r="4" fill={accent} />
          <text
            x="58"
            y="112"
            fill="#8f8a81"
            style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "9px", letterSpacing: "2px" }}
          >
            TREND / 01
          </text>
        </g>

        <g className="dash-panel dash-panel--2">
          <rect x="310" y="88" width="288" height="156" fill="#17171b" stroke="#303038" />
          {[44, 70, 52, 88, 64, 102, 78].map((height, index) => (
            <rect
              key={index}
              x={330 + index * 36}
              y={220 - height}
              width="18"
              height={height}
              fill={index === 4 ? "#ff5a3c" : index === 6 ? accent : "#34343b"}
            />
          ))}
          <text
            x="330"
            y="112"
            fill="#8f8a81"
            style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "9px", letterSpacing: "2px" }}
          >
            COMPARE / 02
          </text>
        </g>

        <g className="dash-panel dash-panel--3">
          <rect x="42" y="262" width="188" height="176" fill="#17171b" stroke="#303038" />
          <circle
            cx="136"
            cy="336"
            r="42"
            fill="none"
            stroke="#34343b"
            strokeWidth="14"
          />
          <circle
            cx="136"
            cy="336"
            r="42"
            fill="none"
            stroke={accent}
            strokeWidth="14"
            strokeDasharray="168 264"
            transform="rotate(-90 136 336)"
          />
          <text
            x="136"
            y="342"
            textAnchor="middle"
            fill="#f2eee3"
            style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "12px", letterSpacing: "1px" }}
          >
            MIX
          </text>
          <text
            x="58"
            y="288"
            fill="#8f8a81"
            style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "9px", letterSpacing: "2px" }}
          >
            SHARE / 03
          </text>
        </g>

        <g className="dash-panel dash-panel--4">
          <rect x="248" y="262" width="350" height="176" fill="#17171b" stroke="#303038" />
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect
                x="266"
                y={292 + row * 26}
                width={row % 2 === 0 ? 178 : 126}
                height="6"
                fill={row === 0 ? accent : "#34343b"}
              />
              <rect x="474" y={292 + row * 26} width="104" height="6" fill="#242429" />
            </g>
          ))}
          <text
            x="266"
            y="284"
            fill="#8f8a81"
            style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "9px", letterSpacing: "2px" }}
          >
            RECORDS / 04
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 480"
      className="art-svg art-neural"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="480" fill="#101013" />
      <g stroke="#f2eee3" strokeOpacity="0.07" strokeWidth="1">
        <path d="M0 120H640M0 240H640M0 360H640" />
        <path d="M160 0V480M320 0V480M480 0V480" />
      </g>

      <text
        x="42"
        y="58"
        fill="#f2eee3"
        style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "4px" }}
      >
        NEURAL / NET
      </text>
      <text
        x="598"
        y="58"
        textAnchor="end"
        fill={accent}
        style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "11px", letterSpacing: "3px" }}
      >
        FORWARD PASS
      </text>

      <g className="neural-lines">
        {[130, 210, 290, 370].map((y1) =>
          [150, 240, 330].map((y2) => (
            <line
              key={`a-${y1}-${y2}`}
              x1="152"
              y1={y1}
              x2="320"
              y2={y2}
              stroke="#3b3b43"
              strokeWidth="1"
              className="neural-line"
            />
          ))
        )}
        {[150, 240, 330].map((y1) =>
          [190, 290].map((y2) => (
            <line
              key={`b-${y1}-${y2}`}
              x1="320"
              y1={y1}
              x2="492"
              y2={y2}
              stroke="#3b3b43"
              strokeWidth="1"
              className="neural-line"
            />
          ))
        )}
      </g>

      <g className="neural-nodes">
        {[130, 210, 290, 370].map((y, index) => (
          <g key={`in-${y}`}>
            <circle
              cx="152"
              cy={y}
              r="17"
              fill="#17171b"
              stroke={index === 1 ? accent : "#4a4a52"}
              strokeWidth="1.5"
            />
            <circle cx="152" cy={y} r="4" fill={index === 1 ? accent : "#6b6b74"} />
          </g>
        ))}

        {[150, 240, 330].map((y, index) => (
          <g key={`hid-${y}`}>
            <circle
              cx="320"
              cy={y}
              r="17"
              fill="#17171b"
              stroke={index === 1 ? "#ff5a3c" : "#4a4a52"}
              strokeWidth="1.5"
            />
            <circle cx="320" cy={y} r="4" fill={index === 1 ? "#ff5a3c" : "#6b6b74"} />
          </g>
        ))}

        {[190, 290].map((y, index) => (
          <g key={`out-${y}`}>
            <circle
              cx="492"
              cy={y}
              r="17"
              fill="#17171b"
              stroke={index === 0 ? "#5b6cff" : accent}
              strokeWidth="1.5"
            />
            <circle cx="492" cy={y} r="4" fill={index === 0 ? "#5b6cff" : accent} />
          </g>
        ))}
      </g>

      <g
        fill="#8f8a81"
        style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: "10px", letterSpacing: "2.5px" }}
      >
        <text x="152" y="430" textAnchor="middle">INPUT</text>
        <text x="320" y="430" textAnchor="middle">HIDDEN</text>
        <text x="492" y="430" textAnchor="middle">OUTPUT</text>
      </g>
    </svg>
  );
}
