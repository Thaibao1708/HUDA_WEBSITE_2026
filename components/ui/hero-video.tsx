"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero-video.module.css";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const media = video.current;
    if (!media) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!reducedMotion.matches) media.play().catch(() => setPlaying(false));

    const parallax = () => {
      media.style.transform = reducedMotion.matches
        ? ""
        : `translateY(${Math.min(scrollY * 0.04, 28)}px) scale(1.04)`;
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) media.pause();
      parallax();
    };
    reducedMotion.addEventListener("change", onMotionChange);
    addEventListener("scroll", parallax, { passive: true });
    return () => {
      removeEventListener("scroll", parallax);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  const togglePlaying = async () => {
    if (!video.current) return;
    if (video.current.paused) {
      try {
        await video.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      video.current.pause();
      setPlaying(false);
    }
  };

  const toggleMuted = () => {
    if (!video.current) return;
    video.current.muted = !video.current.muted;
    setMuted(video.current.muted);
  };

  return (
    <>
      <video
        ref={video}
        data-testid="hero-video"
        className={styles.video}
        src="/video/home-hero-update.mp4"
        muted
        loop
        playsInline
        poster="/images/home-hero-mobile.webp"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setUnavailable(true);
        }}
      />
      <div className={styles.controls} aria-label="Điều khiển video">
        {unavailable ? (
          <span role="status">Không thể phát video</span>
        ) : (
          <>
            <button
              type="button"
              aria-label={playing ? "Tạm dừng video" : "Phát video"}
              onClick={togglePlaying}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
            <button
              type="button"
              aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
              onClick={toggleMuted}
            >
              {muted ? "🔇" : "🔊"}
            </button>
          </>
        )}
      </div>
    </>
  );
}
