import { motion, useReducedMotion } from "motion/react";

const nodes = [
  { x: 85, y: 65 },
  { x: 65, y: 170 },
  { x: 200, y: 220 },
  { x: 315, y: 65 },
  { x: 335, y: 170 },
];

function CampusArtwork() {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 260"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect
        width="400"
        height="260"
        rx="12"
        fill="#DADFF1"
      />

      {/* Connection lines */}

      {nodes.map((node, index) => (
        <g key={index}>
          <line
            x1="200"
            y1="125"
            x2={node.x}
            y2={node.y}
            stroke="#8189B5"
            strokeWidth="1.5"
            strokeDasharray="5 6"
          />

          {/* Knowledge travelling between nodes */}

          <motion.circle
            r="4"
            fill="#626EA4"
            initial={{
              cx: 200,
              cy: 125,
            }}
            animate={
              reduceMotion
                ? {}
                : {
                    cx: [200, node.x],
                    cy: [125, node.y],
                    opacity: [0, 1, 1, 0],
                  }
            }
            transition={{
              duration: 2.5,
              delay: index * 0.4,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </g>
      ))}

      {/* Community members */}

      {nodes.map((node, index) => (
        <motion.g
          key={index}
          animate={
            reduceMotion
              ? {}
              : { y: [0, -5, 0] }
          }
          transition={{
            duration: 4,
            delay: index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <circle
            cx={node.x}
            cy={node.y}
            r="26"
            fill="#F8F7FF"
            stroke="#B0B8D8"
          />

          <circle
            cx={node.x}
            cy={node.y - 7}
            r="7"
            fill="#8189B5"
          />

          <path
            d={`
              M${node.x - 13} ${node.y + 13}
              Q${node.x - 13} ${node.y + 1}
              ${node.x} ${node.y + 1}
              Q${node.x + 13} ${node.y + 1}
              ${node.x + 13} ${node.y + 13}
              Z
            `}
            fill="#8189B5"
          />
        </motion.g>
      ))}

      {/* Central knowledge hub */}

      <motion.circle
        cx="200"
        cy="125"
        r="49"
        fill="none"
        stroke="#626EA4"
        animate={
          reduceMotion
            ? {}
            : {
                r: [46, 55, 46],
                opacity: [0.5, 0.1, 0.5],
              }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      <circle
        cx="200"
        cy="125"
        r="40"
        fill="#626EA4"
      />

      {/* Open book icon */}

      <path
        d="M177 108Q189 103 200 113Q211 103 223 108V141Q211 136 200 146Q189 136 177 141ZM200 113V146"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Labels */}

      <text
        x="15"
        y="22"
        fill="#5C6395"
        fontSize="9"
        fontFamily="monospace"
      >
        CAMPUS / COMMUNITY_001
      </text>

      <text
        x="15"
        y="245"
        fill="#5C6395"
        fontSize="8"
        fontFamily="monospace"
      >
        LEARN · SHARE · CONNECT
      </text>
    </svg>
  );
}

export default CampusArtwork;