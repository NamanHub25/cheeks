import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "motion/react";

import { Sparkles, Coffee, Code2 } from "lucide-react";

function Mascot() {
  const [isHovered, setIsHovered] = useState(false);

  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 120,
    damping: 18,
  });

  const springY = useSpring(y, {
    stiffness: 120,
    damping: 18,
  });

  function handleMouseMove(event) {
    if (reduceMotion) return;

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const mouseX =
      event.clientX - bounds.left - bounds.width / 2;

    const mouseY =
      event.clientY - bounds.top - bounds.height / 2;

    x.set((mouseX / bounds.width) * 30);
    y.set((mouseY / bounds.height) * 30);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, x: 80, scale: 0.9 }
      }
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 18,
        delay: reduceMotion ? 0 : 0.3,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative isolate mx-auto flex w-full max-w-[440px] items-end justify-center"
    >
      {/* Peach background circle */}

      <motion.div
        initial={
          reduceMotion ? false : { scale: 0 }
        }
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 15,
        }}
        className="absolute inset-x-[2%] bottom-[4%] aspect-square -z-10 rounded-full bg-peach"
      />

      {/* Floating decorative elements */}

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                y: [0, -10, 0],
                rotate: [0, 10, 0],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-[22%] text-terracotta"
        aria-hidden="true"
      >
        <Sparkles size={34} strokeWidth={1.5} />
      </motion.div>

      <motion.div
        animate={
          reduceMotion
            ? {}
            : { y: [0, 10, 0] }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-2 top-[42%] text-muted-brown"
        aria-hidden="true"
      >
        <Coffee size={30} strokeWidth={1.5} />
      </motion.div>

      <motion.div
        animate={
          reduceMotion
            ? {}
            : { rotate: [-8, 8, -8] }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-2 bottom-[18%] text-terracotta"
        aria-hidden="true"
      >
        <Code2 size={30} strokeWidth={1.5} />
      </motion.div>

      {/* Mascot cursor movement */}

      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="relative w-full"
      >
        {/* Mascot idle animation */}

        <motion.img
          src="/images/cheeks-mascot.png"
          alt="Cheeks, my illustrated personal mascot"
          draggable={false}
          animate={
            reduceMotion
              ? {}
              : { y: [0, -8, 0] }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto block w-full max-h-[500px] select-none object-contain object-bottom"
        />
      </motion.div>

      {/* Speech bubble */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, scale: 0.5, rotate: -10 }
        }
        animate={{
          opacity: 1,
          scale: 1,
          rotate: -5,
        }}
        transition={{
          type: "spring",
          delay: reduceMotion ? 0 : 1.6,
        }}
        className="absolute -left-3 top-[5%] rounded-2xl border border-espresso/15 bg-ivory px-4 py-3 shadow-sm sm:-left-8"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={isHovered ? "hover" : "idle"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="font-mono text-xs text-muted-brown"
          >
            {isHovered
              ? "Coffee, anyone? ☕"
              : "Psst... I'm Cheeks!"}
          </motion.p>
        </AnimatePresence>

        <span className="absolute -bottom-[6px] left-5 h-3 w-3 rotate-45 border-b border-r border-espresso/15 bg-ivory" />
      </motion.div>
    </motion.div>
  );
}

export default Mascot;