"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HeroVideoFrameProps {
  videoSrc?: string;
  posterSrc: string;
  businessName: string;
}

export function HeroVideoFrame({ videoSrc, posterSrc, businessName }: HeroVideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSrc) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.pause();
      setPlaying(false);
      return;
    }
    void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [videoSrc]);

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  }

  if (!videoSrc) {
    return (
      <div
        className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-xl border"
        style={{
          backgroundColor: "var(--color-dark-surface)",
          borderColor: "color-mix(in srgb, var(--color-highlight) 42%, transparent)",
        }}
      >
        <Image
          src={posterSrc}
          alt={`${businessName} boutique preview`}
          fill
          priority
          className="object-cover object-top opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(30,27,28,0.42) 0%, rgba(30,27,28,0.78) 100%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center px-6 text-center text-white">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full border"
            style={{
              borderColor: "color-mix(in srgb, var(--color-highlight) 85%, transparent)",
              backgroundColor: "rgba(30, 27, 28, 0.55)",
            }}
          >
            <Play
              className="ml-1 h-7 w-7"
              style={{ color: "var(--color-highlight)" }}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </div>
          <p
            className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "var(--color-highlight)" }}
          >
            Inside the Boutique
          </p>
          <p className="mt-1.5 font-heading text-2xl font-normal tracking-tight text-white sm:text-3xl">
            Shop Tour Video
          </p>
          <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-white/80">
            Step inside {businessName} — coming soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border"
      style={{
        backgroundColor: "var(--color-dark-surface)",
        borderColor: "color-mix(in srgb, var(--color-highlight) 35%, transparent)",
      }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={`${businessName} shop tour video`}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
      <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause shop video" : "Play shop video"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute shop video" : "Mute shop video"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
        >
          {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
