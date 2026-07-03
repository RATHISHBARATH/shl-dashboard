import { useState, useCallback, useEffect, useRef } from "react";

const DEFAULT_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

export const useNatureBackground = () => {
  const [bgUrl, setBgUrl] = useState<string>(() => {
    const custom = localStorage.getItem("shl_custom_bg");
    if (custom) return custom;
    const savedSeed = localStorage.getItem("shl_background_seed");
    const seed = savedSeed
      ? parseInt(savedSeed, 10)
      : Math.floor(Date.now() / (1000 * 60 * 60 * 24 * 2));
    // ✅ Cache‑busting on initial load
    return `https://picsum.photos/seed/${seed}/1920/1080?t=${Date.now()}`;
  });

  const [mode, setMode] = useState<"manual" | "random">(() => {
    const savedMode = localStorage.getItem("shl_bg_mode");
    return savedMode === "random" ? "random" : "manual";
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastSeedRef = useRef<number | null>(null);

  const refresh = useCallback(() => {
    console.log("🔄 refresh() called");
    let newSeed: number;
    do {
      newSeed = Math.floor(Math.random() * 10000);
    } while (newSeed === lastSeedRef.current && lastSeedRef.current !== null);
    lastSeedRef.current = newSeed;
    // ✅ Append cache‑busting timestamp
    const newUrl = `https://picsum.photos/seed/${newSeed}/1920/1080?t=${Date.now()}`;
    console.log("📸 New wallpaper URL:", newUrl);
    setBgUrl(newUrl);
    localStorage.setItem("shl_background_seed", newSeed.toString());
    if (mode === "random") {
      localStorage.removeItem("shl_custom_bg");
    }
  }, [mode]);

  const enableRandomize = useCallback(() => {
    console.log("🎲 enableRandomize() called");
    setMode("random");
    localStorage.setItem("shl_bg_mode", "random");
    localStorage.removeItem("shl_custom_bg");
    refresh();
  }, [refresh]);

  const disableRandomize = useCallback(() => {
    console.log("⛔ disableRandomize() called");
    setMode("manual");
    localStorage.setItem("shl_bg_mode", "manual");
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const setCustomBg = useCallback(
    (url: string) => {
      console.log("🎨 setCustomBg() called with:", url);
      disableRandomize();
      // ✅ Ensure cache‑busting for manual selections as well
      const finalUrl = url.includes('?') ? `${url}&t=${Date.now()}` : `${url}?t=${Date.now()}`;
      setBgUrl(finalUrl);
      localStorage.setItem("shl_custom_bg", finalUrl);
      localStorage.removeItem("shl_background_seed");
    },
    [disableRandomize]
  );

  // Timer management
  useEffect(() => {
    if (mode === "random") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      timerRef.current = setInterval(() => {
        console.log("⏰ Auto‑rotation timer tick");
        refresh();
      }, DEFAULT_INTERVAL_MS);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [mode, refresh]);

  // Restore random mode on mount
  useEffect(() => {
    if (mode === "random") {
      const savedSeed = localStorage.getItem("shl_background_seed");
      if (!savedSeed) {
        refresh();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    bgUrl,
    refresh,
    setCustomBg,
    enableRandomize,
    disableRandomize,
    mode,
  };
};