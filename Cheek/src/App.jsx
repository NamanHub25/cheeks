import { useEffect, useState } from "react";

import {
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import Preloader from "./components/Preloader";

import Hero from "./section/Hero";
import Skills from "./section/Skills";
import Projects from "./section/Projects";
import Startups from "./section/Startups";
import Contact from "./section/Contact";

function hasVisited() {
  try {
    return sessionStorage.getItem("cheeks-visited") === "true";
  } catch {
    return false;
  }
}

function App() {
  const reduceMotion = useReducedMotion();

  const [loading, setLoading] = useState(
    () => !hasVisited() && !window.location.hash
  );

  const [ready, setReady] = useState(
    () => hasVisited() || Boolean(window.location.hash)
  );

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);

      try {
        sessionStorage.setItem("cheeks-visited", "true");
      } catch {
        // Storage may be unavailable.
      }
    }, reduceMotion ? 0 : 1500);

    return () => clearTimeout(timer);
  }, [loading, reduceMotion]);

  return (
    <>
      <AnimatePresence
        onExitComplete={() => setReady(true)}
      >
        {loading && !reduceMotion && (
          <Preloader key="welcome" />
        )}
      </AnimatePresence>

      {(ready || reduceMotion) && (
        <>
          <Navbar />

          <main>
            <Hero />
            <Skills />
            <Projects />
            <Startups />
            <Contact />
          </main>

          <Footer />
          <MusicPlayer />
        </>
      )}
    </>
  );
}

export default App;