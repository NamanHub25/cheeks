import { motion, useReducedMotion } from "motion/react";

function DoppioArtwork() {
  const reduceMotion = useReducedMotion();

  const beans = [
    { x: 75, y: 100, rotate: -35 },
    { x: 100, y: 230, rotate: 25 },
    { x: 325, y: 100, rotate: 35 },
    { x: 310, y: 230, rotate: -25 },
  ];

  return (
    <svg
      viewBox="0 0 400 320"
      className="w-full"
      aria-hidden="true"
    >
      {/* Decorative border */}

      <rect
        x="10"
        y="10"
        width="380"
        height="300"
        rx="4"
        fill="none"
        stroke="#8C6045"
        strokeOpacity="0.4"
      />

      <rect
        x="16"
        y="16"
        width="368"
        height="288"
        rx="2"
        fill="none"
        stroke="#8C6045"
        strokeOpacity="0.2"
      />

      <text
        x="200"
        y="48"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="11"
        letterSpacing="3"
        fill="#8C6045"
      >
        THE ART OF BREWING IDEAS
      </text>

      {/* Background circle */}

      <circle
        cx="200"
        cy="160"
        r="100"
        fill="#E7C7A7"
        opacity="0.6"
      />

      {/* Floating coffee beans */}

      {beans.map((bean, index) => (
        <motion.g
          key={index}
          animate={
            reduceMotion ? {} : { y: [0, -8, 0] }
          }
          transition={{
            duration: 4,
            delay: index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <g
            transform={`translate(${bean.x} ${bean.y}) rotate(${bean.rotate})`}
          >
            <ellipse
              rx="11"
              ry="18"
              fill="#795039"
            />

            <path
              d="M0 -15Q-8 -5 0 0Q8 7 0 15"
              fill="none"
              stroke="#E7C7A7"
              strokeWidth="2"
            />
          </g>
        </motion.g>
      ))}

      {/* Saucer */}

      <ellipse
        cx="200"
        cy="238"
        rx="103"
        ry="16"
        fill="#C39C78"
        opacity="0.4"
      />

      <ellipse
        cx="200"
        cy="229"
        rx="103"
        ry="15"
        fill="#FFF8ED"
        stroke="#795039"
        strokeWidth="2"
      />

      {/* Cup handle */}

      <path
        d="M262 142
           Q318 126 311 170
           Q305 199 262 192"
        fill="none"
        stroke="#795039"
        strokeWidth="17"
      />

      <path
        d="M262 142
           Q318 126 311 170
           Q305 199 262 192"
        fill="none"
        stroke="#FFF8ED"
        strokeWidth="12"
      />

      {/* Espresso cup */}

      <path
        d="M133 132
           H267
           V173
           Q265 224 200 226
           Q135 224 133 173Z"
        fill="#FFF8ED"
        stroke="#795039"
        strokeWidth="2.5"
      />

      {/* Coffee surface */}

      <ellipse
        cx="200"
        cy="132"
        rx="67"
        ry="18"
        fill="#795039"
        stroke="#493022"
        strokeWidth="2"
      />

      <ellipse
        cx="200"
        cy="132"
        rx="55"
        ry="12"
        fill="#A9784C"
      />

      <path
        d="M177 131Q200 118 223 131Q200 145 177 131"
        fill="#E8C49B"
      />

      {/* Cup branding */}

      <text
        x="200"
        y="181"
        textAnchor="middle"
        fontSize="25"
        fontWeight="bold"
        fontStyle="italic"
        fontFamily="Georgia, serif"
        fill="#493022"
      >
        doppio.
      </text>

      {/* Rising steam */}

      {[177, 200, 223].map((x, index) => (
        <motion.path
          key={x}
          d={`M${x} 110
              Q${x - 15} 95 ${x} 80
              Q${x + 15} 65 ${x} 53`}
          fill="none"
          stroke="#8C6045"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={
            reduceMotion
              ? {}
              : {
                  y: [8, -8, -18],
                  opacity: [0, 0.7, 0],
                }
          }
          transition={{
            duration: 3,
            delay: index * 0.6,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      <text
        x="200"
        y="280"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="15"
        fill="#795039"
      >
        Good coffee. Better ideas.
      </text>
    </svg>
  );
}

export default DoppioArtwork;