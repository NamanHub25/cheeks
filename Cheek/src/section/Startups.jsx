import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Coffee,
  ArrowUpRight,
  Lightbulb,
  Code2,
  Heart,
} from "lucide-react";

import DoppioArtwork from "../components/artwork/DoppioArtwork";

const principles = [
  {
    icon: Coffee,
    title: "Coffee Culture",
    description:
      "A curiosity for coffee and the experiences surrounding it.",
  },
  {
    icon: Code2,
    title: "Technology",
    description:
      "Exploring how technology can create better everyday experiences.",
  },
  {
    icon: Heart,
    title: "Community",
    description:
      "Bringing people and interesting ideas closer together.",
  },
];

// Add your Doppio Substack URL here.
const doppioLink = "https://substack.com/@namanmehrotra";

function Startups() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 25 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: { once: true, amount: 0.1 },

    transition: {
      duration: 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <section
      id="startups"
      className="border-t border-espresso/10 bg-[#FFFBF7] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Section heading */}

        <motion.div {...reveal()} className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs text-terracotta">
              03
            </span>

            <span className="h-px w-8 bg-terracotta" />

            <p className="font-mono text-xs tracking-[0.2em] text-terracotta">
              BEYOND THE CODE
            </p>
          </div>

          <h2 className="font-heading text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl">
            Brewing something
            <span className="text-terracotta">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-brown">
            Not everything I build starts with a line of code.
            Sometimes, it starts with a cup of coffee.
          </p>
        </motion.div>

        {/* Doppio experience */}

        <motion.article
          {...reveal(0.1)}
          className="relative rounded-[2rem] border border-[#8C6045]/20 bg-[#F3E4D1] p-6 text-[#493022] sm:p-10 lg:p-14"
        >
          {/* Top metadata */}

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#8C6045]/25 pb-5">
            <div className="flex items-center gap-2">
              <Coffee size={17} strokeWidth={1.5} />

              <span className="font-mono text-xs tracking-widest">
                COFFEE × TECHNOLOGY
              </span>
            </div>

            <span className="font-mono text-[10px] tracking-widest text-[#8C6045]">
              AN IDEA IN THE MAKING
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Brand storytelling */}

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C6045]">
                A personal venture
              </p>

              <h3 className="mt-3 font-serif text-7xl font-bold italic leading-none tracking-tighter sm:text-8xl lg:text-9xl">
                Doppio.
              </h3>

              <p className="mt-5 font-serif text-2xl italic text-[#795039]">
                Good coffee. Better ideas.
              </p>

              <div className="my-7 h-px w-20 bg-[#8C6045]/40" />

              <p className="text-base leading-[1.9] text-[#795039]">
                Doppio is my exploration of the intersection
                between coffee, technology and human
                experiences.
              </p>

              <p className="mt-4 text-base leading-[1.9] text-[#795039]">
                It is a space for curiosity, experimentation
                and discovering what happens when the
                creativity of coffee culture meets the
                possibilities of technology.
              </p>

              <div className="mt-7 flex items-start gap-3">
                <Lightbulb
                  size={22}
                  className="mt-1 shrink-0 text-[#8C6045]"
                />

                <p className="font-serif text-lg italic">
                  Every interesting idea deserves a good
                  cup of coffee.
                </p>
              </div>

              {doppioLink ? (
                <motion.a
                  href={doppioLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={
                    reduceMotion ? {} : { y: -3 }
                  }
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#493022] px-6 py-3.5 text-sm text-ivory"
                >
                  Explore Doppio
                  <ArrowUpRight size={17} />
                </motion.a>
              ) : (
                <p className="mt-8 font-mono text-xs text-[#8C6045]">
                  Still brewing...
                </p>
              )}
            </div>

            {/* Animated espresso artwork */}

            <motion.div
              whileHover={
                reduceMotion ? {} : { rotate: -2 }
              }
              transition={{
                type: "spring",
                stiffness: 120,
              }}
            >
              <DoppioArtwork />

              <p className="mt-4 text-center font-mono text-[10px] tracking-widest text-[#8C6045]">
                EST. WITH CURIOSITY
              </p>
            </motion.div>
          </div>

          {/* Brand principles */}

          <div className="mt-12 grid gap-7 border-t border-[#8C6045]/25 pt-8 sm:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div key={principle.title}>
                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="mb-4 text-[#8C6045]"
                  />

                  <h4 className="font-serif text-xl font-bold">
                    {principle.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#795039]">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.article>

        <motion.p
          {...reveal(0.2)}
          className="mt-10 text-center font-mono text-xs text-muted-brown"
        >
          — A little less ordinary, a little more curious. —
        </motion.p>
      </div>
    </section>
  );
}

export default Startups;