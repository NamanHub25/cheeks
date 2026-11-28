import { motion, useReducedMotion } from "motion/react";

const words = ["NAMAN", "MEHROTRA"];

const totalLetters = words.join("").length;

function AnimatedName() {
  const reduceMotion = useReducedMotion();

  return (
    <h1
      aria-label="Naman Mehrotra"
      className="font-heading text-[clamp(2.8rem,6.5vw,6.5rem)] font-bold leading-[0.95] tracking-tighter"
    >
      {words.map((word, wordIndex) => {
        const offset = words
          .slice(0, wordIndex)
          .join("").length;

        return (
          <span
            key={wordIndex}
            aria-hidden="true"
            className="block whitespace-nowrap"
          >
            {word.split("").map((letter, letterIndex) => {
              const index = offset + letterIndex;

              const delay =
                (totalLetters - index - 1) * 0.1;

              return (
                <motion.span
                  key={`${wordIndex}-${letterIndex}`}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: -160,
                          x: 25,
                          rotate: 35,
                          scale: 0.7,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    x: 0,
                    rotate: 0,
                    scale: 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 12,
                    mass: 0.8,
                    delay: reduceMotion ? 0 : delay,
                  }}
                  className="inline-block origin-bottom"
                >
                  {letter}
                </motion.span>
              );
            })}

            {wordIndex === words.length - 1 && (
              <motion.span
                initial={
                  reduceMotion
                    ? false
                    : { scale: 0, opacity: 0 }
                }
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 12,
                  delay: reduceMotion ? 0 : 2,
                }}
                className="inline-block text-terracotta"
              >
                .
              </motion.span>
            )}
          </span>
        );
      })}
    </h1>
  );
}

export default AnimatedName;