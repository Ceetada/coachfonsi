"use client";

import { useEffect } from "react";

export function ViewportVideos() {
  useEffect(() => {
    const visible = new Set<HTMLVideoElement>();
    const loaded = new WeakSet<HTMLVideoElement>();

    function play(video: HTMLVideoElement) {
      const fallback = video.parentElement?.querySelector<HTMLButtonElement>(".video-play-fallback");
      video.defaultMuted = true;
      video.muted = true;
      video.play().then(() => {
        if (fallback) fallback.hidden = true;
      }).catch((error: DOMException) => {
        if (fallback && visible.has(video) && error.name === "NotAllowedError") fallback.hidden = false;
      });
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (!isIntersecting) {
          visible.delete(video);
          if (loaded.has(video)) video.pause();
          continue;
        }

        visible.add(video);
        if (!loaded.has(video)) {
          loaded.add(video);
          if (video.dataset.videoPoster) video.poster = video.dataset.videoPoster;
          for (const source of video.querySelectorAll<HTMLSourceElement>("[data-video-src]")) {
            const url = source.getAttribute("data-video-src");
            if (url) source.src = url;
          }
          video.load();
        }
        if (!document.hidden) play(video);
      }
    }, { threshold: .05 });

    function resumeVisible() {
      if (document.hidden) return;
      for (const video of visible) {
        if (video.paused) play(video);
      }
    }

    const cleanup = [...document.querySelectorAll<HTMLVideoElement>("video[data-loop-video]")].map((video) => {
      const fallback = video.parentElement?.querySelector<HTMLButtonElement>(".video-play-fallback");
      const start = () => play(video);
      fallback?.addEventListener("click", start);
      observer.observe(video);
      return () => fallback?.removeEventListener("click", start);
    });
    document.addEventListener("visibilitychange", resumeVisible);
    window.addEventListener("pageshow", resumeVisible);
    return () => {
      observer.disconnect();
      for (const remove of cleanup) remove();
      document.removeEventListener("visibilitychange", resumeVisible);
      window.removeEventListener("pageshow", resumeVisible);
    };
  }, []);

  return null;
}
