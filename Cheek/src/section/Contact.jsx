import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Coffee,
  Sparkles,
} from "lucide-react";

import { socials } from "../data/socials";

function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="border-t border-espresso/10 bg-ivory py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs text-terracotta">
              04
            </span>

            <span className="h-px w-8 bg-terracotta" />

            <span className="font-mono text-xs tracking-widest text-terracotta">
              SAY HELLO
            </span>
          </div>

          <h2 className="font-heading text-4xl font-bold tracking-tighter sm:text-5xl lg:text-6xl">
            Let's talk over coffee
            <span className="text-terracotta">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-brown">
            Good things often begin with a conversation.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 rounded-[2rem] border border-espresso/10 bg-[#FBE2D2] p-6 sm:p-10 lg:grid-cols-2 lg:p-14">

          {/* Personal invitation */}

          <div>
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-ivory text-terracotta">
              <Coffee size={32} strokeWidth={1.5} />
            </div>

            <h3 className="font-heading text-3xl font-bold tracking-tight">
              My inbox is always open.
            </h3>

            <p className="mt-5 max-w-md leading-relaxed text-muted-brown">
              Whether it's an internship opportunity,
              an interesting engineering problem, a
              potential collaboration or simply a
              conversation about coffee — I'd love
              to hear from you.
            </p>

            <div className="mt-8 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-600" />

              <span className="font-mono text-xs text-muted-brown">
                Open to opportunities
              </span>
            </div>

            <div className="mt-10 flex items-center gap-3 text-terracotta">
              <Sparkles size={20} />

              <span className="font-serif text-lg italic">
                See you on the other side.
              </span>
            </div>
          </div>

          {/* Social links */}

          <div className="flex flex-col justify-center">
            {socials.map((social) => {
              const Icon = social.icon;

              const content = (
                <>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-espresso/10 bg-ivory text-espresso">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-heading font-bold">
                      {social.name}
                    </h4>

                    <p className="mt-1 text-xs text-muted-brown sm:text-sm">
                      {social.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-terracotta"
                  />
                </>
              );

              const className =
                "flex items-center gap-4 border-b border-espresso/10 px-2 py-5 last:border-0";

              return social.href ? (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={
                    social.name === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  whileHover={
                    reduceMotion ? {} : { x: 5 }
                  }
                  className={className}
                >
                  {content}
                </motion.a>
              ) : (
                <div
                  key={social.name}
                  className={`${className} opacity-50`}
                  aria-label={`${social.name} link coming soon`}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;