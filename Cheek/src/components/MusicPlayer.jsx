import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Radio,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import useAudio from "../hooks/useAudio";

const bars = [
  12, 22, 16, 30, 21, 34, 14, 25,
  32, 18, 28, 35, 12, 24, 16, 30,
  20, 12,
];

function MusicPlayer() {
  const [expanded, setExpanded] = useState(false);

  const reduceMotion = useReducedMotion();

  const {
    isPlaying,
    volume,
    setVolume,
    togglePlay,
    error,
  } = useAudio("/audio/lofi-session.mp3");

  return (
    <div className="fixed bottom-4 right-4 z-[60] w-[calc(100%-2rem)] max-w-[290px] sm:bottom-6 sm:right-6">

      <motion.div
        layout={!reduceMotion}
        className="overflow-hidden rounded-2xl border border-ivory/10 bg-espresso text-ivory shadow-xl"
      >
        {/* Compact player */}

        <div className="flex items-center gap-3 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-apricot text-espresso">
            <Radio size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-bold">
              Cheeks FM
            </p>

            <p className="font-mono text-[9px] text-ivory/60">
              {error
                ? "Audio unavailable"
                : isPlaying
                  ? "ON AIR"
                  : "Code, coffee & chill."}
            </p>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              isPlaying ? "Pause music" : "Play music"
            }
            className="rounded-full bg-ivory/10 p-2 transition-colors hover:bg-ivory/20"
          >
            {isPlaying ? (
              <Pause size={17} />
            ) : (
              <Play size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-label="Expand or collapse music player"
            aria-expanded={expanded}
            aria-controls="cheeks-radio-controls"
            className="p-1 text-ivory/60 hover:text-ivory"
          >
            {expanded ? (
              <ChevronDown size={18} />
            ) : (
              <ChevronUp size={18} />
            )}
          </button>
        </div>

        {/* Expanded radio controls */}

        <AnimatePresence>
          {expanded && (
            <motion.div
              id="cheeks-radio-controls"
              initial={
                reduceMotion
                  ? false
                  : { height: 0, opacity: 0 }
              }
              animate={{ height: "auto", opacity: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { height: 0, opacity: 0 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="overflow-hidden"
            >
              <div className="border-t border-ivory/10 p-4">
                <p className="text-center font-mono text-[10px] tracking-widest text-apricot">
                  LO-FI SESSION 001
                </p>

                {/* Decorative equalizer */}

                <div
                  className="my-5 flex h-12 items-center justify-center gap-1"
                  aria-hidden="true"
                >
                  {bars.map((height, index) => (
                    <motion.div
                      key={index}
                      animate={{
                        height:
                          isPlaying && !reduceMotion
                            ? [5, height, 8]
                            : 4,
                      }}
                      transition={{
                        duration: 0.5 + (index % 4) * 0.15,
                        repeat:
                          isPlaying && !reduceMotion
                            ? Infinity
                            : 0,
                      }}
                      className="w-1 rounded-full bg-apricot"
                    />
                  ))}
                </div>

                {/* Volume controls */}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setVolume(volume > 0 ? 0 : 0.4)
                    }
                    aria-label={
                      volume > 0 ? "Mute" : "Unmute"
                    }
                  >
                    {volume === 0 ? (
                      <VolumeX size={18} />
                    ) : (
                      <Volume2 size={18} />
                    )}
                  </button>

                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(event) =>
                      setVolume(Number(event.target.value))
                    }
                    aria-label="Music volume"
                    className="w-full accent-apricot"
                  />

                  <span className="font-mono text-xs">
                    {Math.round(volume * 100)}%
                  </span>
                </div>

                {error && (
                  <p
                    role="status"
                    className="mt-3 text-center text-xs text-apricot"
                  >
                    {error}
                  </p>
                )}

                <p className="mt-5 text-center font-serif text-xs italic text-ivory/50">
                  A soundtrack for curious minds.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default MusicPlayer;