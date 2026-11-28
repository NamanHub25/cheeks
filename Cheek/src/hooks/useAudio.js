import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";

function getSavedVolume() {
  try {
    const saved = localStorage.getItem("cheeks-volume");

    if (saved === null) return 0.4;

    const value = Number(saved);

    return Number.isFinite(value)
      ? Math.min(1, Math.max(0, value))
      : 0.4;
  } catch {
    return 0.4;
  }
}

function useAudio(src) {
  const soundRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(getSavedVolume);
  const [error, setError] = useState("");

  useEffect(() => {
    const sound = new Howl({
      src: [src],
      html5: true,
      loop: true,
      preload: false,
      volume: getSavedVolume(),

      onplay: () => {
        setIsPlaying(true);
        setError("");
      },

      onpause: () => setIsPlaying(false),

      onstop: () => setIsPlaying(false),

      onloaderror: () => {
        setIsPlaying(false);
        setError("Audio track unavailable.");
      },

      onplayerror: () => {
        setIsPlaying(false);
        setError("Unable to play audio. Please try again.");
      },
    });

    soundRef.current = sound;

    return () => {
      sound.unload();
      soundRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    soundRef.current?.volume(volume);

    try {
      localStorage.setItem(
        "cheeks-volume",
        String(volume)
      );
    } catch {
      // Playback still works without local storage.
    }
  }, [volume, src]);

  function togglePlay() {
    const sound = soundRef.current;

    if (!sound) return;

    if (sound.playing()) {
      sound.pause();
    } else {
      setError("");
      sound.play();
    }
  }

  return {
    isPlaying,
    volume,
    setVolume,
    togglePlay,
    error,
  };
}

export default useAudio;