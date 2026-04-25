import { useCallback, useEffect, useRef } from "react";

const useSound = (url, options) => {
  const soundRef = useRef(null);
  const timeoutRef = useRef(null);
  const { volume, timeout } = options;

  useEffect(() => {
    const audio = new Audio(url);
    audio.load();
    audio.volume = volume;
    soundRef.current = audio;

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      audio.pause();
      soundRef.current = null;
    };
  }, [url, volume]);

  return useCallback(() => {
    const sound = soundRef.current;
    if (!sound) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    sound.play().catch(() => {});

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      sound.pause();
      sound.currentTime = 0;
    }, timeout);
  }, [timeout]);
};

export default useSound;
