import {
  motion,
  useReducedMotion,
} from "motion/react";

import { Layers } from "lucide-react";

import ProjectShowcase from "../components/ProjectShowcase";
import { projects } from "../data/projects";

function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="border-t border-espresso/10 bg-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* SECTION HEADER */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs text-terracotta">
              02
            </span>

            <span className="h-px w-8 bg-terracotta" />

            <p className="font-mono text-xs tracking-[0.2em] text-terracotta">
              SELECTED WORK
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <h2 className="font-heading text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl">
              Ideas into products
              <span className="text-terracotta">.</span>
            </h2>

            <Layers
              size={36}
              strokeWidth={1.5}
              className="text-terracotta"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-brown sm:text-lg">
            Two products, two different problems, and one
            curiosity — understanding how meaningful
            technology is built from the ground up.
          </p>
        </motion.div>

        {/* PROJECT SHOWCASES */}

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>

        {/* PERSONAL NOTE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0 }
          }
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-terracotta/40" />

          <p className="text-center font-mono text-xs leading-relaxed text-muted-brown">
            Building in public, learning through the process.
          </p>

          <span className="h-px w-8 bg-terracotta/40" />
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;