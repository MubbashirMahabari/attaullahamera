"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { startTransition, useEffect, useRef, useState } from "react";
import { BACKGROUND_AUDIO } from "@/lib/constants";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  data: number;
  target: YTPlayer;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface MusicControlProps {
  customAudioSrc?: string;
  fallbackAudioSrc?: string;
  youtubeVideoId?: string;
  trackTitle?: string;
}

export function MusicControl({
  customAudioSrc,
  fallbackAudioSrc = BACKGROUND_AUDIO.fallbackSrc,
  youtubeVideoId = BACKGROUND_AUDIO.youtubeVideoId,
  trackTitle = BACKGROUND_AUDIO.trackTitle,
}: MusicControlProps) {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const pendingPlayRef = useRef(false);
  const ytTimeoutRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [useFallbackAudio, setUseFallbackAudio] = useState(Boolean(customAudioSrc));
  const [origin, setOrigin] = useState<string>("");

  const audioFileSrc = customAudioSrc ?? fallbackAudioSrc;
  const shouldUseYouTube = !customAudioSrc && !useFallbackAudio && Boolean(youtubeVideoId);

  useEffect(() => {
    if (typeof window !== "undefined") {
      startTransition(() => {
        setOrigin(window.location.origin);
      });
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
  }, []);

  useEffect(() => {
    if (!shouldUseYouTube || !origin || !ytHostRef.current) return;

    let cancelled = false;
    const host = ytHostRef.current;
    host.innerHTML = "";
    const mountTarget = document.createElement("div");
    host.appendChild(mountTarget);

    function createPlayer() {
      if (cancelled || !window.YT?.Player || ytPlayerRef.current) return;

      ytPlayerRef.current = new window.YT.Player(mountTarget, {
        height: 200,
        width: 200,
        videoId: youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: youtubeVideoId,
          playsinline: 1,
          rel: 0,
          origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            event.target.setVolume(70);
            setYtReady(true);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              event.target.unMute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            // YT.PlayerState: 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) {
              setIsPlaying(true);
            } else if (event.data === 2 || event.data === 0) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (cancelled) return;
            setUseFallbackAudio(true);
            setYtReady(false);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              audioRef.current?.play().then(
                () => setIsPlaying(true),
                () => setIsPlaying(false)
              );
            }
          },
        },
      });
    }

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingPrev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        existingPrev?.();
        createPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => {
          if (!cancelled) {
            setUseFallbackAudio(true);
          }
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (ytTimeoutRef.current !== null) {
        window.clearTimeout(ytTimeoutRef.current);
        ytTimeoutRef.current = null;
      }
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
      host.innerHTML = "";
    };
  }, [shouldUseYouTube, origin, youtubeVideoId]);

  async function toggleAudio() {
    if (shouldUseYouTube) {
      if (isPlaying) {
        pendingPlayRef.current = false;
        if (ytTimeoutRef.current !== null) {
          window.clearTimeout(ytTimeoutRef.current);
          ytTimeoutRef.current = null;
        }
        ytPlayerRef.current?.pauseVideo();
        setIsPlaying(false);
        return;
      }

      if (ytPlayerRef.current && ytReady) {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(70);
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
        return;
      }

      // Queue playback until YouTube finishes initializing; fall back cleanly if offline/blocked
      pendingPlayRef.current = true;
      setIsPlaying(true);
      if (ytTimeoutRef.current !== null) {
        window.clearTimeout(ytTimeoutRef.current);
      }
      ytTimeoutRef.current = window.setTimeout(() => {
        if (pendingPlayRef.current) {
          pendingPlayRef.current = false;
          setUseFallbackAudio(true);
          audioRef.current?.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false)
          );
        }
      }, 3500);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }

  return (
    <div className="print-hidden fixed bottom-4 left-3.5 z-40 sm:bottom-6 sm:left-6">
      <audio
        ref={audioRef}
        src={audioFileSrc}
        loop
        preload="metadata"
      />

      {shouldUseYouTube ? (
        <div
          ref={ytHostRef}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 -z-50 h-[200px] w-[200px] overflow-hidden opacity-0"
        />
      ) : null}

      <button
        type="button"
        onClick={toggleAudio}
        title={trackTitle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Pause ${trackTitle}`
            : `Play background music: ${trackTitle}`
        }
        className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 shadow-lg transition-colors sm:px-4 ${
          isPlaying
            ? "border-gold bg-burgundy text-ivory hover:bg-wine"
            : "border-gold/80 bg-ivory/95 text-burgundy backdrop-blur-md hover:border-burgundy hover:bg-cream"
        }`}
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 shrink-0 text-gold-muted" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
        )}

        <span className="font-display text-[11px] font-semibold tracking-[0.14em] uppercase">
          {isPlaying ? "Pause" : "Nasheed"}
        </span>

        {!isPlaying ? (
          <span className="hidden font-serif text-xs italic text-ink-muted sm:inline">
            · Al Muqit
          </span>
        ) : null}

        {isPlaying && !prefersReducedMotion ? (
          <span aria-hidden="true" className="flex h-3 items-end gap-0.5">
            <motion.span
              animate={{ height: ["35%", "100%", "45%"] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 bg-gold-muted"
            />
            <motion.span
              animate={{ height: ["85%", "30%", "95%"] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 bg-gold-muted"
            />
            <motion.span
              animate={{ height: ["45%", "90%", "35%"] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 bg-gold-muted"
            />
          </span>
        ) : null}
      </button>
    </div>
  );
}
