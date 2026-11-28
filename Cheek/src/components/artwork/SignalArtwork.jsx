import { motion, useReducedMotion } from "motion/react";

function SignalArtwork() {
  const reduceMotion = useReducedMotion();

  const points = [
    { x: 115, y: 75 },
    { x: 270, y: 95 },
    { x: 155, y: 190 },
    { x: 290, y: 175 },
    { x: 200, y: 45 },
    { x: 95, y: 155 },
  ];

  return (
    <svg
      viewBox="0 0 400 260"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="signal-grid"
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0H0V25"
            fill="none"
            stroke="#3B5145"
            strokeWidth="0.5"
          />
        </pattern>

        <radialGradient id="signal-glow">
          <stop
            offset="0%"
            stopColor="#A2E8B6"
            stopOpacity="0.2"
          />
          <stop
            offset="100%"
            stopColor="#A2E8B6"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>

      {/* Background */}

      <rect
        width="400"
        height="260"
        rx="12"
        fill="#111815"
      />

      <rect
        width="400"
        height="260"
        fill="url(#signal-grid)"
      />

      <circle
        cx="200"
        cy="130"
        r="115"
        fill="url(#signal-glow)"
      />

      {/* Radar rings */}

      {[30, 55, 80, 105].map((radius) => (
        <circle
          key={radius}
          cx="200"
          cy="130"
          r={radius}
          fill="none"
          stroke="#6E9D80"
          strokeWidth="1"
          opacity="0.35"
        />
      ))}

      {/* Radar axes */}

      <path
        d="M200 20V240M90 130H310"
        stroke="#6E9D80"
        strokeDasharray="4 6"
        opacity="0.4"
      />

      {/* Rotating scanner */}

      <motion.g
        animate={
          reduceMotion ? {} : { rotate: 360 }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          transformOrigin: "200px 130px",
        }}
      >
        <path
          d="M200 130L200 25A105 105 0 0 1 274 56Z"
          fill="#A2E8B6"
          opacity="0.12"
        />

        <line
          x1="200"
          y1="130"
          x2="200"
          y2="25"
          stroke="#A2E8B6"
          strokeWidth="1.5"
        />
      </motion.g>

      {/* Expanding pulse */}

      <motion.circle
        cx="200"
        cy="130"
        r="15"
        fill="none"
        stroke="#A2E8B6"
        animate={
          reduceMotion
            ? {}
            : {
                r: [15, 105],
                opacity: [0.9, 0],
              }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />

      {/* Discovered data points */}

      {points.map((point, index) => (
        <motion.circle
          key={index}
          cx={point.x}
          cy={point.y}
          r="3.5"
          fill="#A2E8B6"
          animate={
            reduceMotion
              ? {}
              : { opacity: [0.3, 1, 0.3] }
          }
          transition={{
            duration: 2,
            delay: index * 0.3,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Central signal */}

      <path
        d="M95 130H150L163 115L175 150L200 85L225 150L238 115L250 130H305"
        fill="none"
        stroke="#A2E8B6"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <circle
        cx="200"
        cy="130"
        r="5"
        fill="#D7FBE1"
      />

      {/* Technical labels */}

      <text
        x="15"
        y="22"
        fill="#A5C9AE"
        fontSize="9"
        fontFamily="monospace"
      >
        SIGNAL / SYSTEM_001
      </text>

      <text
        x="15"
        y="245"
        fill="#A5C9AE"
        fontSize="8"
        fontFamily="monospace"
      >
        DISCOVER · EXTRACT · UNDERSTAND
      </text>
    </svg>
  );
}

export default SignalArtwork;