import {
  motion,
  useReducedMotion,
} from "motion/react";

function Preloader() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-label="Welcome to Cheeks"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-peach"
    >
      {/* Brand */}

      <motion.h2
        initial={{ opacity: 0, scale: 0.7, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 13,
        }}
        className="font-heading text-7xl font-bold tracking-tighter sm:text-9xl"
      >
        Cheeks
        <span className="text-terracotta">.</span>
      </motion.h2>

      {/* Tagline */}

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-5 font-mono text-[10px] tracking-[0.3em] text-muted-brown sm:text-xs"
      >
        CODE. COFFEE. CURIOSITY.
      </motion.p>

      {/* Progress line */}

      <div className="mt-9 h-0.5 w-28 overflow-hidden bg-espresso/10">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 1.2,
            ease: "easeInOut",
          }}
          className="h-full bg-terracotta"
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-10 font-serif text-sm italic text-muted-brown"
      >
        Brewing something good...
      </motion.p>
    </motion.div>
  );
}

export default Preloader;