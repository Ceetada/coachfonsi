"use client";

import { useEffect } from "react";

export function ViewportVideos() {
  useEffect(() => {
    const visible = new Set<HTMLVideoElement>();
    const loaded = new WeakSet<HTMLVideoElement>();
    const videos = [...document.querySelectorAll<HTMLVideoElement>("video[data-loop-video]")];
    const progress = new Map<HTMLVideoElement, { time: number; since: number }>();

    function showLoopImage(video: HTMLVideoElement) {
      const image = video.parentElement?.querySelector<HTMLImageElement>("[data-loop-cover]");
      const url = video.dataset.loopImage;
      if (!image || !url || video.hasAttribute("data-loop-fallback-active")) return;
      progress.delete(video);
      image.src = url;
      image.hidden = false;
      video.setAttribute("data-loop-fallback-active", "");
      video.pause();
    }

    function play(video: HTMLVideoElement) {
      if (video.hasAttribute("data-loop-fallback-active")) return;
      video.defaultMuted = true;
      video.muted = true;
      void video.play().catch((error: DOMException) => {
        if (error.name !== "AbortError") showLoopImage(video);
      });
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (!isIntersecting) {
          visible.delete(video);
          progress.delete(video);
          continue;
        }

        visible.add(video);
        if (!loaded.has(video)) {
          loaded.add(video);
          if (video.dataset.videoPoster) video.poster = video.dataset.videoPoster;
          const sources = video.querySelectorAll<HTMLSourceElement>("[data-video-src]");
          for (const source of sources) {
            const url = source.getAttribute("data-video-src");
            if (url) source.src = url;
          }
          if (sources.length) video.load();
        }
        if (!document.hidden) play(video);
      }
    }, { threshold: .05 });

    function resumeVisible() {
      if (document.hidden) {
        progress.clear();
        return;
      }
      for (const video of visible) {
        if (video.paused) play(video);
      }
    }

    const watchPlayback = window.setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      for (const video of visible) {
        if (!video.dataset.loopImage || video.hasAttribute("data-loop-fallback-active")) continue;
        const previous = progress.get(video);
        if (!previous || Math.abs(previous.time - video.currentTime) > .05) {
          progress.set(video, { time: video.currentTime, since: now });
        } else if (now - previous.since >= 3500) {
          showLoopImage(video);
        }
      }
    }, 1000);

    const cleanup = videos.map((video) => {
      const cover = video.parentElement?.querySelector<HTMLImageElement>("[data-loop-cover]");
      let played = false;
      let lastResume = -Infinity;
      let retryFrame = 0;
      function onPlaying() {
        played = true;
        if (cover && !video.hasAttribute("data-loop-fallback-active")) cover.hidden = true;
      }
      function onError() {
        if (loaded.has(video)) showLoopImage(video);
      }
      function onPause() {
        if (cover) cover.hidden = false;
        if (!played || !video.dataset.loopImage || video.hasAttribute("data-loop-fallback-active")) return;
        cancelAnimationFrame(retryFrame);
        retryFrame = requestAnimationFrame(() => {
          if (document.hidden || !visible.has(video) || !video.paused) return;
          const now = performance.now();
          if (now - lastResume < 1000) {
            showLoopImage(video);
            return;
          }
          lastResume = now;
          if (video.ended) video.currentTime = 0;
          play(video);
        });
      }
      video.addEventListener("playing", onPlaying);
      video.addEventListener("pause", onPause);
      video.addEventListener("ended", onPause);
      video.addEventListener("error", onError);
      if (!video.paused && video.currentTime > 0) onPlaying();
      observer.observe(video);
      return () => {
        cancelAnimationFrame(retryFrame);
        video.removeEventListener("playing", onPlaying);
        video.removeEventListener("pause", onPause);
        video.removeEventListener("ended", onPause);
        video.removeEventListener("error", onError);
      };

    });
    document.addEventListener("visibilitychange", resumeVisible);
    document.addEventListener("click", resumeVisible);
    window.addEventListener("pageshow", resumeVisible);
    return () => {
      observer.disconnect();
      window.clearInterval(watchPlayback);
      for (const removeListeners of cleanup) removeListeners();
      document.removeEventListener("visibilitychange", resumeVisible);
      document.removeEventListener("click", resumeVisible);
      window.removeEventListener("pageshow", resumeVisible);
    };
  }, []);

  return null;
}
