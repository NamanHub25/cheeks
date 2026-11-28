import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Server,
  Code2,
  Wrench,
  Terminal,
  Cpu,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import SkillTile from "../components/SkillTitle"

import {
  backendSkills,
  frontendSkills,
  developerTools,
  otherLanguages,
  engineeringConcepts,
} from "../data/skills";

function Skills() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 30 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <section
      id="skills"
      className="relative border-t border-espresso/10 bg-[#FFFBF7] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* SECTION HEADER */}

        <motion.div
          {...reveal()}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs text-terracotta">
              01
            </span>

            <span className="h-px w-8 bg-terracotta" />

            <p className="font-mono text-xs tracking-[0.2em] text-terracotta">
              THE TOOLBOX
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <h2 className="font-heading text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl">
              Things I build with
              <span className="text-terracotta">.</span>
            </h2>

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { rotate: [-10, 10, -10] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-terracotta"
              aria-hidden="true"
            >
              <Wrench size={36} strokeWidth={1.5} />
            </motion.div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-brown sm:text-lg">
            A collection of languages, frameworks and tools
            that help me turn ideas into working products.
            Always learning, always experimenting.
          </p>
        </motion.div>

        {/* ENGINEERING WORKBENCH */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">

          {/* BACKEND & SYSTEMS */}

          <motion.div
            {...reveal(0.1)}
            className="relative rounded-3xl border border-espresso/10 bg-[#FBE2D2] p-6 sm:p-9 lg:col-span-12"
          >
            <div className="mb-10 flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-2 text-terracotta">
                  <Server size={18} />

                  <span className="font-mono text-xs tracking-widest">
                    MY PRIMARY FOCUS
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold sm:text-3xl">
                  Backend & Systems
                </h3>

                <p className="mt-2 text-sm text-muted-brown">
                  The engineering that happens behind the screen.
                </p>
              </div>

              <ArrowUpRight
                size={25}
                className="shrink-0 text-terracotta"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {backendSkills.map((skill) => (
                <SkillTile
                  key={skill.name}
                  skill={skill}
                  large
                />
              ))}
            </div>

            <div className="mt-10 flex items-center gap-2 border-t border-espresso/10 pt-5">
              <Sparkles
                size={15}
                className="text-terracotta"
              />

              <p className="font-mono text-[10px] leading-relaxed text-muted-brown sm:text-xs">
                Currently building with Go and exploring Rust.
              </p>
            </div>
          </motion.div>

          {/* FRONTEND */}

          <motion.div
            {...reveal(0.15)}
            className="rounded-3xl border border-espresso/10 bg-[#F4EBE1] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-3 flex items-center gap-2 text-terracotta">
              <Code2 size={18} />

              <span className="font-mono text-xs tracking-widest">
                THE VISIBLE SIDE
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold">
              Frontend
            </h3>

            <p className="mt-2 text-sm text-muted-brown">
              Making engineering feel human.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {frontendSkills.map((skill) => (
                <SkillTile
                  key={skill.name}
                  skill={skill}
                />
              ))}
            </div>
          </motion.div>

          {/* DEVELOPER TOOLS */}

          <motion.div
            {...reveal(0.2)}
            className="rounded-3xl border border-espresso/10 bg-[#FAEDE3] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-2 text-terracotta">
              <Wrench size={18} />

              <span className="font-mono text-xs tracking-widest">
                EVERYDAY ESSENTIALS
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold">
              Developer Tools
            </h3>

            <p className="mt-2 text-sm text-muted-brown">
              Making the development process smoother.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {developerTools.map((skill) => (
                <SkillTile
                  key={skill.name}
                  skill={skill}
                />
              ))}
            </div>
          </motion.div>

          {/* OTHER LANGUAGES */}

          <motion.div
            {...reveal(0.25)}
            className="rounded-3xl border border-espresso/10 bg-[#F2E9DC] p-6 sm:p-8 lg:col-span-4"
          >
            <div className="mb-3 flex items-center gap-2 text-terracotta">
              <Terminal size={18} />

              <span className="font-mono text-xs tracking-widest">
                THE FOUNDATIONS
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold">
              Other Languages
            </h3>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {otherLanguages.map((skill) => (
                <SkillTile
                  key={skill.name}
                  skill={skill}
                />
              ))}
            </div>
          </motion.div>

          {/* ENGINEERING CONCEPTS */}

          <motion.div
            {...reveal(0.3)}
            className="rounded-3xl bg-espresso p-6 text-ivory sm:p-8 lg:col-span-8"
          >
            <div className="mb-3 flex items-center gap-2 text-apricot">
              <Cpu size={18} />

              <span className="font-mono text-xs tracking-widest">
                BEYOND FRAMEWORKS
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold">
              Engineering Concepts
            </h3>

            <p className="mt-2 text-sm text-ivory/65">
              Understanding why things work, not just how.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {engineeringConcepts.map((concept) => (
                <motion.span
                  key={concept}
                  whileHover={
                    reduceMotion ? {} : { y: -3 }
                  }
                  className="rounded-full border border-ivory/15 bg-ivory/5 px-4 py-2 text-xs text-ivory/85 transition-colors hover:border-apricot hover:text-apricot sm:text-sm"
                >
                  {concept}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PERSONAL NOTE */}

        <motion.div
          {...reveal(0.35)}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-terracotta/40" />

          <p className="text-center font-mono text-xs leading-relaxed text-muted-brown">
            Curiosity is my favourite development tool.
          </p>

          <span className="h-px w-8 bg-terracotta/40" />
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;