import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

function SkillTile({ skill, large = false }) {
  const [isActive, setIsActive] = useState(false);

  const reduceMotion = useReducedMotion();

  const Icon = skill.icon;

  return (
    <motion.button
      type="button"
      onHoverStart={() => setIsActive(true)}
      onHoverEnd={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      onClick={() => setIsActive((value) => !value)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsActive(false);
        }
      }}
      whileHover={
        reduceMotion ? {} : { y: -6 }
      }
      whileTap={
        reduceMotion ? {} : { scale: 0.95 }
      }
      aria-label={`${skill.name}: ${skill.description}`}
      className="relative flex min-w-0 flex-col items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
    >
      {/* Technology icon */}

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                rotate: isActive ? -8 : 0,
                scale: isActive ? 1.1 : 1,
              }
        }
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 15,
        }}
        className={`flex items-center justify-center rounded-2xl border border-espresso/10 bg-ivory transition-shadow ${
          large
            ? "h-20 w-20 sm:h-24 sm:w-24"
            : "h-14 w-14 sm:h-16 sm:w-16"
        }`}
        style={{
          boxShadow: isActive
            ? `0 6px 20px ${skill.color}25`
            : "none",
        }}
      >
        <Icon
          size={large ? 40 : 28}
          color={skill.color}
          aria-hidden="true"
        />
      </motion.div>

      {/* Technology name */}

      <span className="text-center text-xs font-medium text-espresso sm:text-sm">
        {skill.name}
      </span>

      {/* Floating tooltip */}

      <AnimatePresence>
        {isActive && (
          <motion.span
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 8, scale: 0.95 }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-4 w-40 -translate-x-1/2 rounded-xl bg-espresso p-3 text-center text-xs leading-relaxed text-ivory shadow-lg"
          >
            {skill.description}

            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-espresso" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default SkillTile;