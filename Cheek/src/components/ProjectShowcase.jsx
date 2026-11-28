import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Globe,
  ArrowRight,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import SignalArtwork from "./artwork/SignalArtwork";
import CampusArtwork from "./artwork/CampusArtwork";

const artworks = {
  signal: SignalArtwork,
  campus: CampusArtwork,
};

function ProjectShowcase({ project, reverse = false }) {
  const reduceMotion = useReducedMotion();

  const Artwork = artworks[project.id];

  const theme = project.theme;

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 35 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.65,
        ease: "easeOut",
      }}
      style={{
        backgroundColor: theme.background,
        color: theme.foreground,
        borderColor: theme.border,
      }}
      className="overflow-hidden rounded-[2rem] border p-6 sm:p-10"
    >
      {/* Project metadata */}

      <div
        className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-5"
        style={{ borderColor: theme.border }}
      >
        <span
          className="font-mono text-[10px] uppercase tracking-widest sm:text-xs"
          style={{ color: theme.muted }}
        >
          {project.number} / {project.category}
        </span>

        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 animate-pulse rounded-full motion-reduce:animate-none"
            style={{
              backgroundColor: theme.accent,
            }}
          />

          <span
            className="font-mono text-[10px] uppercase sm:text-xs"
            style={{ color: theme.muted }}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Main project content */}

      <div className="grid items-center gap-10 lg:grid-cols-2">

        {/* Text content */}

        <div
          className={
            reverse ? "lg:order-2" : ""
          }
        >
          <h3 className="font-heading text-5xl font-bold tracking-tighter sm:text-7xl">
            {project.name.toLowerCase()}

            <span style={{ color: theme.accent }}>
              .
            </span>
          </h3>

          <p
            className="mt-4 font-heading text-xl font-medium sm:text-2xl"
            style={{ color: theme.accent }}
          >
            {project.tagline}
          </p>

          <p
            className="mt-5 text-base leading-relaxed"
            style={{ color: theme.muted }}
          >
            {project.description}
          </p>

          {/* Planned core capabilities */}

          <div className="mt-7">
            <p
              className="mb-4 font-mono text-xs uppercase tracking-widest"
              style={{ color: theme.accent }}
            >
              Product Vision
            </p>

            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-sm"
                >
                  <ArrowRight
                    size={15}
                    style={{ color: theme.accent }}
                    className="shrink-0"
                  />

                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}

          <div className="mt-8 flex flex-wrap gap-3">

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition-opacity hover:opacity-75"
                style={{
                  borderColor: theme.border,
                }}
              >
                <SiGithub size={17} />
                Source Code
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.background,
                }}
              >
                <Globe size={17} />
                Visit Product
                <ArrowUpRight size={15} />
              </a>
            )}

            {!project.live && (
              <span
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-xs"
                style={{
                  borderColor: theme.border,
                  color: theme.muted,
                }}
              >
                Currently building
              </span>
            )}
          </div>
        </div>

        {/* Custom animated product artwork */}

        <div
          className={
            reverse ? "lg:order-1" : ""
          }
        >
          <motion.div
            whileHover={
              reduceMotion
                ? {}
                : { scale: 1.025 }
            }
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            className="overflow-hidden rounded-2xl border"
            style={{ borderColor: theme.border }}
          >
            {Artwork && <Artwork />}
          </motion.div>

          <p
            className="mt-4 text-center font-mono text-[10px] uppercase tracking-widest"
            style={{ color: theme.muted }}
          >
            {project.name} — Product Concept
          </p>
        </div>
      </div>

      {/* Technology stack & engineering focus */}

      <div
        className="mt-10 grid gap-6 border-t pt-6 lg:grid-cols-2"
        style={{ borderColor: theme.border }}
      >
        <div>
          <p
            className="mb-3 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: theme.muted }}
          >
            Planned Technology Stack
          </p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border px-3 py-1.5 text-xs"
                style={{
                  borderColor: theme.border,
                }}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p
            className="mb-3 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: theme.muted }}
          >
            Engineering Focus
          </p>

          <div className="flex flex-wrap gap-2">
            {project.focus.map((concept) => (
              <span
                key={concept}
                className="rounded-full border px-3 py-1.5 text-xs"
                style={{
                  borderColor: theme.border,
                  color: theme.accent,
                }}
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectShowcase;