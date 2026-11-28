import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowDown,
  FileText,
} from "lucide-react";

import AnimatedName from "../components/AnimatedName";
import Mascot from "../components/Mascot";

function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 20 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <section
      id="about"
      className="relative overflow-hidden"
    >
      <div className="mx-auto grid min-h-[calc(100svh-80px)] max-w-7xl items-center gap-16 px-6 pb-24 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-12 lg:py-16">

        {/* LEFT SIDE */}

        <div className="relative z-10 min-w-0">

          {/* Greeting */}

          <motion.div
            {...reveal(0)}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-terracotta" />

            <p className="font-mono text-xs tracking-[0.2em] text-terracotta sm:text-sm">
              HEY, INTERNET!
            </p>
          </motion.div>

          {/* Animated name */}

          <AnimatedName />

          {/* Designation */}

          <motion.h2
            {...reveal(2.1)}
            className="mt-6 font-heading text-xl font-medium text-terracotta sm:text-2xl"
          >
            Aspiring Product Engineer
          </motion.h2>

          {/* About me */}

          <motion.p
            {...reveal(2.3)}
            className="mt-5 max-w-xl text-base leading-[1.8] text-muted-brown sm:text-lg"
          >
            Hey, I'm Naman — but you can call me Cheeks.
            I'm an engineer fascinated by backend systems,
            distributed systems and the art of building
            meaningful products.
          </motion.p>

          <motion.p
            {...reveal(2.5)}
            className="mt-3 max-w-lg text-base leading-relaxed text-muted-brown"
          >
            Currently writing Go, exploring Rust and
            brewing ideas, one cup of coffee at a time.
          </motion.p>

          {/* CTA Buttons */}

          <motion.div
            {...reveal(2.7)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.96 }
              }
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-terracotta"
            >
              Explore my work
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.96 }
              }
              className="inline-flex items-center gap-2 rounded-full border border-espresso/25 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-peach"
            >
              <FileText size={17} />
              My résumé
            </motion.a>
          </motion.div>

          {/* Availability */}

          <motion.div
            {...reveal(2.9)}
            className="mt-8 flex items-center gap-2"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50 motion-reduce:animate-none" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>

            <p className="font-mono text-xs text-muted-brown">
              Open to internship opportunities
            </p>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}

        <div className="relative px-4 sm:px-8">
          <Mascot />

          <motion.p
            {...reveal(2.5)}
            className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-brown"
          >
            Fig. 01 — Human behind the code
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}

      <motion.a
        href="#skills"
        {...reveal(3)}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-brown lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll to explore
        </span>

        <motion.div
          animate={
            reduceMotion
              ? {}
              : { y: [0, 5, 0] }
          }
          transition={{
            duration: 1.6,
            repeat: Infinity,
          }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}

export default Hero;