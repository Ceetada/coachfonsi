"use client";

import { useEffect } from "react";

export function ViewportVideos() {
  useEffect(() => {
    const visible = new Set<HTMLVideoElement>();
    const loaded = new WeakSet<HTMLVideoElement>();

    function play(video: HTMLVideoElement) {
      video.defaultMuted = true;
      video.muted = true;
      // Some browsers can block playback until the visitor interacts with the page.
      void video.play().catch(() => {});
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (!isIntersecting) {
          visible.delete(video);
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

    for (const video of document.querySelectorAll("video[data-loop-video]")) observer.observe(video);
    document.addEventListener("visibilitychange", resumeVisible);
    document.addEventListener("click", resumeVisible);
    window.addEventListener("pageshow", resumeVisible);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", resumeVisible);
      document.removeEventListener("click", resumeVisible);
      window.removeEventListener("pageshow", resumeVisible);
    };
  }, []);

  return null;
}
