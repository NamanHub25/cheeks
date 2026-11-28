import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import useActiveSection from "../hooks/useActiveSection";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Startups", href: "#startups" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection();

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-ivory/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12"
      >
        {/* Brand */}

        <a
          href="#about"
          className="flex items-center gap-1 font-heading text-3xl font-bold tracking-tighter"
        >
          Cheeks
          <span className="text-terracotta">.</span>
        </a>

        {/* Desktop navigation */}

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <motion.a
                key={link.name}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative text-sm font-medium transition-colors ${
                  isActive
                    ? "text-terracotta"
                    : "text-muted-brown hover:text-espresso"
                }`}
              >
                {link.name}

                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-terracotta"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </motion.a>
            );
          })}
        </div>
        {/* Contact button */}

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta lg:flex"
        >
          Let's talk
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full p-2 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile navigation */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-espresso/10 bg-ivory lg:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-heading text-2xl font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
